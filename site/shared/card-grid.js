// Each natural-height card spans its measured height plus the grid's gap in 1px rows.
// Measuring again as cards resize keeps the columns packed when fonts arrive or text wraps.
if ('ResizeObserver' in window) {
  document.querySelectorAll('[data-card-grid]').forEach(grid => {
    const observer = new ResizeObserver(entries => {
      const gap = parseFloat(getComputedStyle(grid).columnGap);
      entries.forEach(({target}) => {
        const cell = target.closest('[data-card-grid] > li');
        const height = Math.ceil(target.getBoundingClientRect().height);
        if (cell && height) cell.style.gridRowEnd = `span ${height + gap}`;
      });
    });

    const observeCards = () => {
      observer.disconnect();
      grid.querySelectorAll('.card-surface').forEach(card => observer.observe(card));
    };

    grid.classList.add('is-masonry');
    observeCards();
    new MutationObserver(observeCards).observe(grid, {childList: true});
  });
}
