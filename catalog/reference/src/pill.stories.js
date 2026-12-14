export default { title: 'Components/Pill', parameters: { layout: 'fullscreen' } };

const X = `<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const LABELS = ['Design', 'Research', 'Engineering'];

/**
 * The markup contract: .gr-pill on a <span> with a .gr-pill__label and, when removable, a
 * .gr-pill__remove <button> named for what it removes. Removing is the implementations' job.
 */
export const Basic = {
  render: () => `
    <div class="catalog-page gr-cluster">
      ${LABELS.map(
        (label) =>
          `<span class="gr-pill"><span class="gr-pill__label">${label}</span><button class="gr-pill__remove" type="button" aria-label="Remove ${label}">${X}</button></span>`,
      ).join('')}
      <span class="gr-pill"><span class="gr-pill__label">Read only</span></span>
    </div>`,
};
