export default { title: 'Components/Badge', parameters: { layout: 'fullscreen' } };

const VARIANTS = ['neutral', 'success', 'warning', 'danger', 'info'];

/** The markup contract: .gr-badge on a <span> with a text label; data-variant picks the variant. */
export const Variants = {
  render: () => `
    <div class="catalog-page gr-cluster">
      ${VARIANTS.map((variant) => `<span class="gr-badge" data-variant="${variant}">${variant[0].toUpperCase() + variant.slice(1)}</span>`).join('')}
    </div>`,
};
