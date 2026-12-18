const storageKey = 'quest-builder-hour-of-ai:presenter-notes:v1';
const presenterRoute = /\/s\/([^/]+)\/presenter\/?$/;
const supportedDecks = new Set(['quest-builder-hour-of-ai', 'quest-builder-hour-of-ai-reference']);

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function readStoredNotes() {
  try {
    const payload = JSON.parse(window.sessionStorage.getItem(storageKey) ?? 'null');
    return payload?.version === 1 && isRecord(payload.decks) ? payload.decks : null;
  } catch {
    return null;
  }
}

export function readPrivatePresenterNotes(deckId, pageIds) {
  if (typeof window === 'undefined' || !presenterRoute.test(window.location.pathname)) return [];
  const notes = readStoredNotes()?.[deckId];
  if (!isRecord(notes)) return [];
  return pageIds.map((pageId) => Object.hasOwn(notes, pageId) && typeof notes[pageId] === 'string' ? notes[pageId] : undefined);
}

export function mountPrivatePresenterNotes() {
  const currentDeckId = () => window.location.pathname.match(presenterRoute)?.[1];
  if (!supportedDecks.has(currentDeckId())) return;

  const toolbar = document.createElement('aside');
  toolbar.id = 'private-presenter-notes';
  toolbar.setAttribute('aria-label', 'Private presenter notes');
  toolbar.innerHTML = `
    <button type="button" data-load>Load private notes</button>
    <button type="button" data-remove hidden>Remove notes</button>
    <input type="file" accept=".json,application/json" hidden>
    <span role="status"></span>
  `;
  const loadButton = toolbar.querySelector('[data-load]');
  const removeButton = toolbar.querySelector('[data-remove]');
  const picker = toolbar.querySelector('input');
  const status = toolbar.querySelector('[role="status"]');
  const storedNotes = readStoredNotes();
  removeButton.hidden = !storedNotes;
  status.textContent = storedNotes ? 'Notes loaded in this presenter tab.' : 'Your file stays in this browser.';
  document.getElementById('root').before(toolbar);
  document.body.classList.add('has-private-presenter-notes');

  loadButton.addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    if (file.size > 1_048_576) {
      status.textContent = 'The notes file is larger than 1 MB.';
      return;
    }

    let payload;
    try {
      payload = JSON.parse(await file.text());
    } catch {
      status.textContent = 'Choose the JSON file exported from the Quest Builder workspace.';
      return;
    }

    const entries = payload?.version === 1 && isRecord(payload.decks) ? Object.entries(payload.decks) : [];
    if (!entries.some(([name]) => name === currentDeckId()) || !entries.every(([name, notes]) =>
      supportedDecks.has(name) && isRecord(notes) && Object.values(notes).every((note) => typeof note === 'string'),
    )) {
      status.textContent = 'This file does not contain valid notes for this Quest Builder deck.';
      return;
    }

    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      status.textContent = 'This browser could not store notes in this tab.';
      return;
    }
    window.location.reload();
  });

  removeButton.addEventListener('click', () => {
    try {
      window.sessionStorage.removeItem(storageKey);
      window.location.reload();
    } catch {
      status.textContent = 'This browser could not clear the notes.';
    }
  });
}
