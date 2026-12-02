(() => {
  const controls = document.querySelector('.glossary-controls');
  const form = controls.querySelector('form');
  const input = form.querySelector('input');
  const clear = form.querySelector('.quote-search__clear');
  const letters = controls.querySelector('.glossary-letters');
  const status = controls.querySelector('[role="status"]');
  const fold = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-');
  const sections = Array.from(document.querySelectorAll('.glossary-letter'), section => ({
    section,
    letter: section.querySelector('h2').textContent.trim(),
    entries: Array.from(section.querySelectorAll('.glossary-entry'), element => ({
      element,
      text: fold(element.innerText)
    }))
  }));

  function filter(letter = 'All') {
    const words = fold(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of sections) {
      let visible = 0;
      for (const {element, text} of group.entries) {
        element.hidden = (letter !== 'All' && group.letter !== letter) || !words.every(word => text.includes(word));
        if (!element.hidden) visible++;
      }
      group.section.hidden = visible === 0;
      count += visible;
    }
    for (const button of letters.children) {
      button.setAttribute('aria-pressed', String(button.textContent === letter));
    }
    clear.hidden = !input.value;
    status.classList.toggle('visually-hidden', count > 0);
    status.textContent = count ? count + (count === 1 ? ' term' : ' terms') : 'No glossary terms match your search.';
  }

  for (const letter of ['All', ...sections.map(group => group.letter)]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = letter;
    button.addEventListener('click', () => {
      input.value = '';
      filter(letter);
    });
    letters.append(button);
  }

  function clearSearch() {
    input.value = '';
    filter();
    input.focus();
  }
  form.addEventListener('submit', event => event.preventDefault());
  input.addEventListener('input', () => filter());
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      clearSearch();
    }
  });
  clear.addEventListener('click', clearSearch);

  // A glossary cross-reference can lead outside the current search or letter.
  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest('.glossary-page [hidden]')) {
      input.value = '';
      filter();
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealTarget);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link && link.hash && link.hash === location.hash && link.pathname === location.pathname) revealTarget();
  });
  filter();
  controls.hidden = false;
  revealTarget();
})();
