const viewButtons = [...document.querySelectorAll('.lists-toolbar [data-view]')];
const cardView = document.querySelector('#list-cards');
const listView = document.querySelector('#list-index');

function showView(view) {
  const showCards = view !== 'list';
  cardView.hidden = !showCards;
  listView.hidden = showCards;
  viewButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.view === (showCards ? 'cards' : 'list')));
  });
}

function restoreView() {
  const params = new URLSearchParams(window.location.search);
  showView(params.get('view') === 'list' ? 'list' : 'cards');
}

viewButtons.forEach(button => button.addEventListener('click', () => {
  const view = button.dataset.view;
  showView(view);
  const url = new URL(window.location.href);
  view === 'list' ? url.searchParams.set('view', 'list') : url.searchParams.delete('view');
  try { window.history.replaceState(window.history.state, '', url); } catch (_) {}
}));

window.addEventListener('popstate', restoreView);
restoreView();
document.querySelector('.lists-toolbar').hidden = false;
