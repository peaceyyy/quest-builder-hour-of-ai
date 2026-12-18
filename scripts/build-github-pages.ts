import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const projectRoot = join(import.meta.dir, '..');
const deckIds = ['quest-builder-hour-of-ai', 'quest-builder-hour-of-ai-reference'];
const repositoryName = process.argv[2] ?? 'quest-builder-hour-of-ai';
const configuredBasePath = process.env.PAGES_BASE_PATH ?? `/${repositoryName}`;
const base = `${configuredBasePath.replace(/\/$/, '')}/`;

if (!/^\/(?:[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/)?$/.test(base)) {
  throw new Error('Provide a Pages base path such as /quest-builder-hour-of-ai/ or /.');
}

const buildsDir = join(projectRoot, '.pages-build');
mkdirSync(buildsDir, { recursive: true });
const buildWorkspace = mkdtempSync(join(buildsDir, 'export-'));
const siteSource = join(projectRoot, 'site');
cpSync(join(siteSource, 'private-presenter-notes.js'), join(buildWorkspace, 'private-presenter-notes.js'));

// Both decks declare their notes immediately before the default page export.
const notesBlock = /^export const notes\b[^\r\n]*\[\r?\n[\s\S]*?^\];(?=\s*export default \[)/m;
for (const deckId of deckIds) {
  const deck = join(projectRoot, 'slides', deckId);
  const source = readFileSync(join(deck, 'index.tsx'), 'utf8');
  const publicSource = source.replace(notesBlock, '');
  if (publicSource === source || /^export const notes\b/m.test(publicSource)) {
    throw new Error(`Could not remove presenter notes from ${deckId}. No site was built.`);
  }

  // Keep the slide IDs needed to match locally loaded notes after a reorder.
  const pageExport = publicSource.match(/^export default \[((?:\s*[a-zA-Z_$][\w$]*,)+)\s*\] satisfies Page\[\];/m);
  if (!pageExport) throw new Error(`Could not read the page IDs in ${deckId}.`);
  const pageIds = pageExport[1].split(',').map((id) => id.trim()).filter(Boolean);
  if (new Set(pageIds).size !== pageIds.length) throw new Error(`Page IDs must be unique in ${deckId}.`);
  const notesReader = `export const notes = readPrivatePresenterNotes(${JSON.stringify(deckId)}, ${JSON.stringify(pageIds)});`;
  const stagedSource = `import { readPrivatePresenterNotes } from '../../private-presenter-notes.js';\n`
    + publicSource.replace(/^export default /m, `${notesReader}\n\nexport default `);

  const publicDeck = join(buildWorkspace, 'slides', deckId);
  mkdirSync(publicDeck, { recursive: true });
  cpSync(join(deck, 'assets'), join(publicDeck, 'assets'), { recursive: true });
  writeFileSync(join(publicDeck, 'index.tsx'), stagedSource);
}
cpSync(join(projectRoot, 'tsconfig.json'), join(buildWorkspace, 'tsconfig.json'));

const config = {
  base,
  build: { showSlideBrowser: false, showSlideUi: true, allowHtmlDownload: false },
};
writeFileSync(join(buildWorkspace, 'open-slide.config.ts'), `export default ${JSON.stringify(config)};\n`);

const cli = join(projectRoot, 'node_modules', '@open-slide', 'core', 'bin.js');
const build = spawnSync('node', [cli, 'build'], { cwd: buildWorkspace, stdio: 'inherit' });
if (build.error) throw build.error;
if (build.status !== 0) throw new Error(`OpenSlide build failed (${build.status ?? build.signal}).`);

const siteDir = join(buildWorkspace, 'dist');
const entryPath = join(siteDir, 'index.html');
const app = readFileSync(entryPath, 'utf8');
if (!app.includes(`"${base}assets/`)) {
  throw new Error(`OpenSlide did not use ${base} for the public asset URLs. Do not upload this build.`);
}

for (const filename of ['private-presenter-notes.js', 'private-presenter-notes.css']) {
  cpSync(join(siteSource, filename), join(siteDir, 'assets', filename));
}
const presenterApp = app.replace('</head>',
  `  <link rel="stylesheet" href="${base}assets/private-presenter-notes.css">\n`
  + `  <script type="module">\n`
  + `    import { mountPrivatePresenterNotes } from '${base}assets/private-presenter-notes.js';\n`
  + `    mountPrivatePresenterNotes();\n`
  + `  </script>\n</head>`,
);
if (presenterApp === app) throw new Error('Could not add the private notes controls to Presenter View.');

// GitHub Pages needs a static entry for each OpenSlide browser route.
for (const deckId of deckIds) {
  for (const view of ['', 'presenter', 'embed']) {
    const routeDir = join(siteDir, 's', deckId, view);
    mkdirSync(routeDir, { recursive: true });
    writeFileSync(join(routeDir, 'index.html'), view === 'presenter' ? presenterApp : app);
  }
}
cpSync(join(siteSource, 'index.html'), entryPath);
writeFileSync(join(siteDir, '.nojekyll'), '');

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `site_dir=${siteDir}\n`);
}

console.log(`\nWorkshop site built at ${siteDir}`);
console.log(`Homepage URL path: ${base}`);
