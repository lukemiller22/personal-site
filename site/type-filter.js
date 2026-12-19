// The type filter on the Notes and References pages. The list carries data-filter-entries,
// with the noun and order its status line reads out, and each entry carries data-type.
const filterList = document.querySelector('[data-filter-entries]');
const filterButtons = [...document.querySelectorAll('.type-toolbar [data-filter]')];
const filterStatus = document.querySelector('#filter-status');
let activeFilter = 'all';

function renderFilter() {
  let count = 0;
  [...filterList.children].forEach(entry => {
    entry.hidden = activeFilter !== 'all' && entry.dataset.type !== activeFilter;
    if (!entry.hidden) count += 1;
  });
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)));
  let order = filterList.dataset.order;
  if (activeFilter === 'scripture-chapters') order = 'in canonical order';
  if (activeFilter === 'all' && filterList.querySelector('[data-type="scripture-chapters"]')) {
    order = 'books by date followed by Scripture chapters in canonical order';
  }
  filterStatus.textContent = `${count} ${filterList.dataset.noun}${count === 1 ? '' : 's'}, ${order}.`;
}

function rememberFilter() {
  const url = new URL(window.location.href);
  activeFilter === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', activeFilter);
  try { window.history.replaceState(window.history.state, '', url); } catch (_) {}
}

function restoreFilter() {
  const requested = new URLSearchParams(window.location.search).get('type');
  activeFilter = filterButtons.some(button => button.dataset.filter === requested) ? requested : 'all';
  renderFilter();
}

filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  renderFilter();
  rememberFilter();
}));

window.addEventListener('popstate', restoreFilter);
restoreFilter();
document.querySelector('.type-toolbar').hidden = false;
