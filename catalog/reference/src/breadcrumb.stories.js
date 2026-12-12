export default { title: 'Components/Breadcrumb', parameters: { layout: 'fullscreen' } };

/**
 * The markup contract: .gr-breadcrumb on a named <nav>, an ordered list of items, the last link marked
 * aria-current="page". The separator is drawn by CSS.
 */
const trail = (...steps) => `
  <nav class="gr-breadcrumb" aria-label="Breadcrumb">
    <ol class="gr-breadcrumb__list">
      ${steps
        .map(
          ([label, href], i) =>
            `<li class="gr-breadcrumb__item"><a class="gr-breadcrumb__link" href="${href}"${i === steps.length - 1 ? ' aria-current="page"' : ''}>${label}</a></li>`,
        )
        .join('')}
    </ol>
  </nav>`;

const page = (content) => `<div class="catalog-page">${content}</div>`;

export const Basic = {
  render: () => page(trail(['Home', '#home'], ['Docs', '#docs'], ['Tokens', '#tokens'])),
};

export const Wrapping = {
  render: () =>
    page(
      `<div style="max-inline-size: 14rem">${trail(
        ['Home', '#home'],
        ['Components', '#components'],
        ['Forms', '#forms'],
        ['Text field', '#text-field'],
      )}</div>`,
    ),
};
