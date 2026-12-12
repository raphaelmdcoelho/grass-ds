export default { title: 'Components/Pagination', parameters: { layout: 'fullscreen' } };

/**
 * The markup contract: .gr-pagination on a named <nav>, a list of links, the current one marked
 * aria-current="page", an unavailable Previous aria-disabled="true" (no href), skipped pages as an
 * aria-hidden ellipsis.
 */
const item = (inner) => `<li class="gr-pagination__item">${inner}</li>`;
const link = (label, page) =>
  item(`<a class="gr-pagination__link" href="#page-${page}">${label}</a>`);

export const Basic = {
  render: () => `
    <div class="catalog-page">
      <nav class="gr-pagination" aria-label="Pagination">
        <ul class="gr-pagination__list">
          ${item('<a class="gr-pagination__link" aria-disabled="true">Previous</a>')}
          ${item('<a class="gr-pagination__link" href="#page-1" aria-current="page">1</a>')}
          ${link('2', 2)}
          ${link('3', 3)}
          ${item('<span class="gr-pagination__ellipsis" aria-hidden="true">…</span>')}
          ${link('10', 10)}
          ${link('Next', 2)}
        </ul>
      </nav>
    </div>`,
};
