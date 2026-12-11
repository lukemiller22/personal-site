const noteFilterButtons = [...document.querySelectorAll('.notes-toolbar [data-filter]')];
const noteEntries = [...document.querySelectorAll('.note-entries > li')];
const noteStatus = document.querySelector('#notes-status');
let noteFilter = 'all';

function renderNotes() {
  let count = 0;
  noteEntries.forEach(entry => {
    entry.hidden = noteFilter !== 'all' && entry.dataset.type !== noteFilter;
    if (!entry.hidden) count += 1;
  });
  noteFilterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === noteFilter)));
  noteStatus.textContent = `${count} ${count === 1 ? 'note' : 'notes'}, most recently updated first.`;
}

function rememberNotes() {
  const url = new URL(window.location.href);
  noteFilter === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', noteFilter);
  try { window.history.replaceState(window.history.state, '', url); } catch (_) {}
}

function restoreNotes() {
  const requested = new URLSearchParams(window.location.search).get('type');
  noteFilter = noteFilterButtons.some(button => button.dataset.filter === requested) ? requested : 'all';
  renderNotes();
}

noteFilterButtons.forEach(button => button.addEventListener('click', () => {
  noteFilter = button.dataset.filter;
  renderNotes();
  rememberNotes();
}));

window.addEventListener('popstate', restoreNotes);
restoreNotes();
document.querySelector('.notes-toolbar').hidden = false;
