import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { Button, type GrButtonVariant } from '@grass-ds/react';

// Mirrors catalog/reference/src/button.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Button',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const VARIANTS: GrButtonVariant[] = ['primary', 'secondary', 'danger'];

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="gr-stack" data-gap="tight">
    <code>{title}</code>
    <div className="gr-cluster">{children}</div>
  </section>
);

const buttons = (props = {}) =>
  VARIANTS.map((variant) => (
    <Button key={variant} variant={variant} {...props}>
      {variant}
    </Button>
  ));

const cap = (value: string) => value[0]!.toUpperCase() + value.slice(1);

export const Variants: Story = {
  render: () => (
    <div className="catalog-page gr-stack" data-gap="loose">
      <Row title=".gr-button (no data-variant is primary)">
        <Button>Primary</Button>
      </Row>
      {VARIANTS.map((variant) => (
        <Row key={variant} title={`data-variant="${variant}"`}>
          <Button variant={variant}>{cap(variant)}</Button>
        </Row>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="catalog-page gr-stack" data-gap="loose">
      <Row title="disabled">{buttons({ disabled: true })}</Row>
      <Row title='aria-disabled="true" (stays focusable)'>
        {buttons({ 'aria-disabled': 'true' })}
      </Row>
    </div>
  ),
};

export const AsLink: Story = {
  name: 'As a link',
  render: () => (
    <div className="catalog-page gr-stack" data-gap="loose">
      <Row title="a.gr-button">
        {VARIANTS.map((variant) => (
          <Button key={variant} as="a" variant={variant} href="#">
            {`${variant} link`}
          </Button>
        ))}
      </Row>
      <Row title='a.gr-button[aria-disabled="true"]'>
        <Button as="a" href="#" disabled>
          Disabled link
        </Button>
      </Row>
    </div>
  ),
};

/** Tab onto the first button so the keyboard focus ring (outer ring plus inner band) is on show. */
export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  render: () => (
    <div className="catalog-page gr-stack" data-gap="loose">
      <p className="catalog-note">
        The first button is focused with the Tab key. Press Tab to move through the others.
      </p>
      <div className="gr-cluster">{buttons()}</div>
    </div>
  ),
  play: async () => {
    await userEvent.tab();
  },
};
