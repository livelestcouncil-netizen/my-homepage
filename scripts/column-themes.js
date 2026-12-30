(() => {
  const finder = document.getElementById('column-finder');
  const field = document.getElementById('column-keyword');
  const reset = document.getElementById('clear-filters');
  const title = document.getElementById('column-list-title');
  const status = document.getElementById('column-theme-status');
  const empty = document.querySelector('.column-empty');

  function normalize(value) {
    return value.normalize('NFKC').toLowerCase().trim();
  }

  const cards = Array.from(document.querySelectorAll('#column-results .column-link'), node => ({
    node,
    themes: node.dataset.columnThemes.split(/\s+/),
    text: normalize([node.dataset.search || '', ...Array.from(node.querySelectorAll('span'), span => span.textContent)].join(' '))
  }));
  const filters = Array.from(finder.querySelectorAll('[data-column-theme]'), link => {
    const count = document.createElement('span');
    const label = link.textContent;
    link.append(count);
    return { link, label, count, key: link.dataset.columnTheme };
  });

  function update() {
    const current = filters.find(item => item.link.hash === location.hash) || filters[0];
    const terms = normalize(field.value).split(/\s+/).filter(Boolean);
    const matches = cards.filter(card => terms.every(term => card.text.includes(term)));
    const visible = matches.filter(card => current.key === 'all' || card.themes.includes(current.key));

    for (const card of cards) card.node.hidden = !visible.includes(card);
    for (const filter of filters) {
      filter.count.textContent = filter.key === 'all'
        ? matches.length
        : matches.filter(card => card.themes.includes(filter.key)).length;
      if (current === filter) filter.link.setAttribute('aria-current', 'true');
      else filter.link.removeAttribute('aria-current');
    }

    title.textContent = current.key === 'all'
      ? (terms.length ? '検索結果' : 'すべてのコラム')
      : current.label + 'のコラム';
    reset.hidden = current.key === 'all' && !terms.length;
    empty.hidden = visible.length > 0;
    if (visible.length) {
      status.textContent = visible.length + '記事を新しい順に表示しています。';
    } else if (matches.length) {
      status.textContent = 'このテーマに該当する記事はありません。他のテーマに' + matches.length + '記事あります。';
    } else {
      status.textContent = '該当する記事がありません。';
    }
  }

  function selectTheme(hash) {
    if (hash !== location.hash) {
      history.pushState(null, '', location.pathname + location.search + hash);
    }
    update();
  }

  for (const { link } of filters) {
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectTheme(link.hash);
    });
  }
  field.addEventListener('input', event => {
    if (!event.isComposing) update();
  });
  field.addEventListener('compositionend', update);
  field.form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: 'start' });
  });
  reset.addEventListener('click', () => {
    field.value = '';
    selectTheme('');
    field.focus();
  });

  window.addEventListener('hashchange', update);
  window.addEventListener('pageshow', update);
  update();
  finder.hidden = false;
  if (location.hash.startsWith('#theme-')) {
    requestAnimationFrame(() => finder.scrollIntoView({ block: 'start' }));
  }
})();
