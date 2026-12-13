export default { title: 'Components/Toolbar', parameters: { layout: 'fullscreen' } };

const icon = (d) =>
  `<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const BOLD = icon('M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z');
const ITALIC = icon('M19 4h-9M14 20H5M15 4 9 20');
const COLOR = icon(
  'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3 9 9 0 0 0-8-11z',
);
const SWATCHES = [
  ['Grass', 'var(--gr-palette-grass-500)'],
  ['Fern', 'var(--gr-palette-fern-500)'],
  ['Clay', 'var(--gr-palette-clay-500)'],
  ['Black', 'var(--gr-palette-black)'],
];

/**
 * The markup contract: .gr-toolbar around a role="toolbar" bar of square icon buttons. A button
 * with aria-controls opens the secondary bar with that id below the main bar (the story shows the
 * first paint, closed). What a button does and opening the bar are the implementations' job.
 */
export const Basic = {
  render: () => `
    <div class="catalog-page">
      <div class="gr-toolbar">
        <div class="gr-toolbar__bar" role="toolbar" aria-label="Format">
          <button class="gr-toolbar__button" type="button" aria-label="Bold">${BOLD}</button>
          <button class="gr-toolbar__button" type="button" aria-label="Italic">${ITALIC}</button>
          <button class="gr-toolbar__button" type="button" aria-label="Color" aria-controls="tb-basic-color" aria-expanded="false">${COLOR}</button>
          <button class="gr-toolbar__button" type="button" aria-label="Disabled" disabled>${BOLD}</button>
        </div>
        <div class="gr-toolbar__bar" role="toolbar" aria-label="Color" id="tb-basic-color" hidden></div>
      </div>
    </div>`,
};

/** The Color button is pressed: its secondary bar, a palette of swatches, sits below the main bar. */
export const ColorPalette = {
  render: () => `
    <div class="catalog-page">
      <div class="gr-toolbar">
        <div class="gr-toolbar__bar" role="toolbar" aria-label="Format">
          <button class="gr-toolbar__button" type="button" aria-label="Bold">${BOLD}</button>
          <button class="gr-toolbar__button" type="button" aria-label="Color" aria-controls="tb-palette-color" aria-expanded="true">${COLOR}</button>
        </div>
        <div class="gr-toolbar__bar" role="toolbar" aria-label="Color" id="tb-palette-color">
          ${SWATCHES.map(([name, color]) => `<button class="gr-toolbar__button" type="button" aria-label="${name}"><span class="gr-toolbar__swatch" style="--gr-toolbar-swatch: ${color}"></span></button>`).join('')}
        </div>
      </div>
    </div>`,
};
