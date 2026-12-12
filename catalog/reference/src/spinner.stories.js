export default { title: 'Components/Spinner', parameters: { layout: 'fullscreen' } };

/** The markup contract: .gr-spinner on an empty <span> with role="status" and an accessible name. */
export const Basic = {
  render: () =>
    `<div class="catalog-page"><span class="gr-spinner" role="status" aria-label="Loading"></span></div>`,
};
