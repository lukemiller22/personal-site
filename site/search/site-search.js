(() => {
  const page = document.querySelector('.search-page');
  const form = page.querySelector('form');
  const input = form.querySelector('input');
  const clear = form.querySelector('button');
  const status = page.querySelector('.search-status');
  const cards = page.querySelector('.search-results');
  const asset = window.SITE_SEARCH;

  const fold = value => value.normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').toLowerCase();

  const entries = (asset || []).map(entry => {
    const title = fold(entry.title);
    const kind = fold(entry.kind);
    const passages = entry.passages.map(([text, anchor]) => ({text, anchor, folded: fold(text)}));
    return {...entry, titleFolded: title, kindFolded: kind, passages};
  });

  function phrasePattern(query, prefix) {
    const phrase = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const start = /^[\p{L}\p{N}]/u.test(query) ? '(?<![\\p{L}\\p{N}])' : '';
    const end = /[\p{L}\p{N}]$/u.test(query) ? '(?![\\p{L}\\p{N}])' : '';
    const typing = prefix && /\p{L}$/u.test(query) ? '\\p{L}*' : '';
    return new RegExp(start + phrase + typing + end, 'u');
  }

  function searchMatch(entry, query, exact, typing) {
    const {titleFolded: title, passages} = entry;
    const intro = passages.find(passage => passage.text.length >= 45) || passages[0];
    const titleMatch = exact.exec(title);
    if (title === query) return {entry, score: 6, passage: intro};
    if (titleMatch?.index === 0) return {entry, score: 5, passage: intro};
    if (titleMatch) return {entry, score: 4, passage: intro};

    const passage = passages.find(passage => exact.test(passage.folded));
    if (passage) return {entry, score: 3, passage, anchor: passage.anchor};
    if (typing.test(title)) return {entry, score: 2, passage: intro};
    const partial = passages.find(passage => typing.test(passage.folded));
    if (partial) return {entry, score: 1, passage: partial, anchor: partial.anchor};
    if (typing.test(entry.kindFolded)) return {entry, score: 0, passage: intro};
    return null;
  }

  function excerpt(passage, exact, typing) {
    const {text, folded} = passage;
    const limit = 180;
    if (text.length <= limit) return text;
    const match = exact.exec(folded) || typing.exec(folded);
    const first = match?.index || 0;
    const start = first > 55 ? text.lastIndexOf(' ', first - 40) + 1 : 0;
    const end = start + limit < text.length ? text.lastIndexOf(' ', start + limit) : text.length;
    const stop = end > start ? end : start + limit;
    return `${start ? '…' : ''}${text.slice(start, stop)}${stop < text.length ? '…' : ''}`;
  }

  function highlight(node, text, pattern) {
    const folded = fold(text);
    if (folded.length !== text.length) {
      node.textContent = text;
      return;
    }
    let offset = 0;
    for (const match of folded.matchAll(new RegExp(pattern.source, 'gu'))) {
      node.append(text.slice(offset, match.index));
      const mark = document.createElement('mark');
      offset = match.index + match[0].length;
      mark.textContent = text.slice(match.index, offset);
      node.append(mark);
    }
    node.append(text.slice(offset));
  }

  function linkTo(href, anchor = '') {
    const url = new URL(href, document.baseURI);
    if (anchor) url.hash = anchor;
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) url.pathname += 'index.html';
    return url.href;
  }

  function resultCard({entry, passage, anchor}, exact, typing) {
    const item = document.createElement('li');
    item.className = 'reference-card card-surface';
    if (entry.cover) {
      item.classList.add('search-result--covered');
      const cover = document.createElement('img');
      cover.className = 'search-result-cover';
      cover.src = entry.cover;
      cover.alt = '';
      cover.loading = 'lazy';
      cover.decoding = 'async';
      item.append(cover);
    }
    const copy = document.createElement('div');
    copy.className = 'search-result-copy';
    const kind = document.createElement('span');
    kind.className = 'search-result-kind';
    kind.textContent = entry.kind;
    const title = document.createElement('h3');
    const link = document.createElement('a');
    link.href = linkTo(entry.href, anchor);
    highlight(link, entry.title, typing);
    title.append(link);
    copy.append(kind, title);
    if (passage?.text) {
      const summary = document.createElement('p');
      highlight(summary, excerpt(passage, exact, typing), typing);
      copy.append(summary);
    }
    item.append(copy);
    return item;
  }

  function render() {
    const value = input.value.trim();
    const query = fold(value).trim().replace(/\s+/g, ' ');
    if (!query) {
      cards.replaceChildren();
      status.textContent = '';
      return;
    }
    if (!asset) {
      status.textContent = 'Search couldn’t load.';
      return;
    }
    const exact = phrasePattern(query, false);
    const typing = /\s$/.test(input.value) ? exact : phrasePattern(query, true);
    const matches = entries.map(entry => searchMatch(entry, query, exact, typing))
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

    const fragment = document.createDocumentFragment();
    for (const match of matches) {
      const {entry} = match;
      if (entry.card) {
        // Quotation cards are fully rendered by the site build from the curated Commonplace notes.
        const template = document.createElement('template');
        template.innerHTML = entry.card.trim();
        const card = template.content.firstElementChild;
        const link = card.querySelector('a');
        if (link) link.href = linkTo(link.getAttribute('href'));
        fragment.append(card);
      } else {
        fragment.append(resultCard(match, exact, typing));
      }
    }
    cards.replaceChildren(fragment);
    status.textContent = matches.length ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}` : `No results for “${value}”.`;
  }

  let pending;
  function update() {
    clear.hidden = !input.value;
    const url = new URL(location.href);
    if (input.value.trim()) url.searchParams.set('q', input.value);
    else url.searchParams.delete('q');
    try { history.replaceState(history.state, '', url); } catch (_) {}
    clearTimeout(pending);
    if (input.value.trim()) pending = setTimeout(render, 110);
    else render();
  }

  function clearSearch() {
    input.value = '';
    update();
    input.focus();
  }

  input.addEventListener('input', event => { if (!event.isComposing) update(); });
  input.addEventListener('compositionend', update);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && input.value && !event.isComposing) {
      event.preventDefault();
      clearSearch();
    }
  });
  clear.addEventListener('click', clearSearch);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearTimeout(pending);
    render();
    input.blur();
  });

  input.value = new URL(location.href).searchParams.get('q') || '';
  clear.hidden = !input.value;
  render();
})();
