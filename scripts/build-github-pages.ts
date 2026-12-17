import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const projectRoot = join(import.meta.dir, '..');
const deckId = 'quest-builder-hour-of-ai';
const repositoryName = process.argv[2] ?? deckId;
const configuredBasePath = process.env.PAGES_BASE_PATH ?? `/${repositoryName}`;
const base = `${configuredBasePath.replace(/\/$/, '')}/`;

if (!/^\/(?:[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/)?$/.test(base)) {
  throw new Error('Provide a Pages base path such as /quest-builder-hour-of-ai/ or /.');
}

const learnerDeck = join(projectRoot, 'slides', deckId);
const source = readFileSync(join(learnerDeck, 'index.tsx'), 'utf8');

// The notes array sits immediately before the default page export in this deck.
const notesBlock = /^export const notes\b[^\r\n]*\[\r?\n[\s\S]*?^\];(?=\s*export default \[)/m;
const publicSource = source.replace(notesBlock, '');
if (publicSource === source || /^export const notes\b/m.test(publicSource)) {
  throw new Error('Could not remove the presenter notes from the learner deck. No site was built.');
}

const buildsDir = join(projectRoot, '.pages-build');
mkdirSync(buildsDir, { recursive: true });
const buildWorkspace = mkdtempSync(join(buildsDir, 'export-'));
const publicDeck = join(buildWorkspace, 'slides', deckId);
mkdirSync(publicDeck, { recursive: true });
cpSync(join(learnerDeck, 'assets'), join(publicDeck, 'assets'), { recursive: true });
writeFileSync(join(publicDeck, 'index.tsx'), publicSource);
cpSync(join(projectRoot, 'tsconfig.json'), join(buildWorkspace, 'tsconfig.json'));

const config = {
  base,
  build: { showSlideBrowser: false, showSlideUi: false, allowHtmlDownload: false },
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

// GitHub Pages can then serve or refresh the deck URL without an SPA rewrite.
const route = `s/${deckId}/`;
const deckRoute = join(siteDir, 's', deckId);
mkdirSync(deckRoute, { recursive: true });
writeFileSync(join(deckRoute, 'index.html'), app);
writeFileSync(entryPath, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=./${route}">
<title>Hour of AI | Quest Builder Workshop</title>
<a href="./${route}">Open the Quest Builder workshop</a>
</html>
`);
writeFileSync(join(siteDir, '.nojekyll'), '');

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `site_dir=${siteDir}\n`);
}

console.log(`\nLearner site built at ${siteDir}`);
console.log(`Deck URL path: ${base}${route}`);
