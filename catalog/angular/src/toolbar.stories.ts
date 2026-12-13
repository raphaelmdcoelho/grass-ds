import type { Meta, StoryObj } from '@storybook/angular';
import { GR_TOOLBAR } from '@grass-ds/angular';

// Mirrors catalog/reference/src/toolbar.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Toolbar',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const BOLD =
  '<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/></svg>';
const ITALIC =
  '<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 4h-9M14 20H5M15 4 9 20"/></svg>';
const COLOR =
  '<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3 9 9 0 0 0-8-11z"/></svg>';

export const Basic: Story = {
  render: () => ({
    moduleMetadata: { imports: [GR_TOOLBAR] },
    template: `
      <div class="catalog-page">
        <div grToolbar>
          <div grToolbarBar aria-label="Format">
            <button grToolbarButton aria-label="Bold">${BOLD}</button>
            <button grToolbarButton aria-label="Italic">${ITALIC}</button>
            <button grToolbarButton="color" aria-label="Color">${COLOR}</button>
            <button grToolbarButton aria-label="Disabled" disabled>${BOLD}</button>
          </div>
          <div grToolbarBar="color" aria-label="Color"></div>
        </div>
      </div>`,
  }),
};

export const ColorPalette: Story = {
  render: () => ({
    moduleMetadata: { imports: [GR_TOOLBAR] },
    template: `
      <div class="catalog-page">
        <div grToolbar>
          <div grToolbarBar aria-label="Format">
            <button grToolbarButton aria-label="Bold">${BOLD}</button>
            <button grToolbarButton="color" aria-label="Color">${COLOR}</button>
          </div>
          <div grToolbarBar="color" aria-label="Color">
            @for (swatch of swatches; track swatch.name) {
              <button grToolbarButton [attr.aria-label]="swatch.name">
                <span class="gr-toolbar__swatch" [style.--gr-toolbar-swatch]="swatch.color"></span>
              </button>
            }
          </div>
        </div>
      </div>`,
    props: {
      swatches: [
        { name: 'Grass', color: 'var(--gr-palette-grass-500)' },
        { name: 'Fern', color: 'var(--gr-palette-fern-500)' },
        { name: 'Clay', color: 'var(--gr-palette-clay-500)' },
        { name: 'Black', color: 'var(--gr-palette-black)' },
      ],
    },
  }), // The Reference paints the palette already open; here the user's click opens it.
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-label=Color]')!.click();
  },
};
