import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@grass-ds/react';

// Mirrors catalog/reference/src/toolbar.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Toolbar',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);
const BOLD = 'M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z';
const ITALIC = 'M19 4h-9M14 20H5M15 4 9 20';
const COLOR = 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3 9 9 0 0 0-8-11z';
const SWATCHES = [
  ['Grass', 'var(--gr-palette-grass-500)'],
  ['Fern', 'var(--gr-palette-fern-500)'],
  ['Clay', 'var(--gr-palette-clay-500)'],
  ['Black', 'var(--gr-palette-black)'],
] as const;

export const Basic: Story = {
  render: () => (
    <div className="catalog-page">
      <Toolbar>
        <Toolbar.Bar aria-label="Format">
          <Toolbar.Button aria-label="Bold">
            <Icon d={BOLD} />
          </Toolbar.Button>
          <Toolbar.Button aria-label="Italic">
            <Icon d={ITALIC} />
          </Toolbar.Button>
          <Toolbar.Button panel="color" aria-label="Color">
            <Icon d={COLOR} />
          </Toolbar.Button>
          <Toolbar.Button aria-label="Disabled" disabled>
            <Icon d={BOLD} />
          </Toolbar.Button>
        </Toolbar.Bar>
        <Toolbar.Bar panel="color" aria-label="Color" />
      </Toolbar>
    </div>
  ),
};

export const ColorPalette: Story = {
  render: () => (
    <div className="catalog-page">
      <Toolbar>
        <Toolbar.Bar aria-label="Format">
          <Toolbar.Button aria-label="Bold">
            <Icon d={BOLD} />
          </Toolbar.Button>
          <Toolbar.Button panel="color" aria-label="Color">
            <Icon d={COLOR} />
          </Toolbar.Button>
        </Toolbar.Bar>
        <Toolbar.Bar panel="color" aria-label="Color">
          {SWATCHES.map(([name, color]) => (
            <Toolbar.Button key={name} aria-label={name}>
              <span
                className="gr-toolbar__swatch"
                style={{ '--gr-toolbar-swatch': color } as React.CSSProperties}
              />
            </Toolbar.Button>
          ))}
        </Toolbar.Bar>
      </Toolbar>
    </div>
  ),
  // The Reference paints the palette already open; here the user's click opens it.
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-label=Color]')!.click();
  },
};
