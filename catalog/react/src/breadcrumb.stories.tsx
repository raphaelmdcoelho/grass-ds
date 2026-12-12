import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from '@grass-ds/react';

// Mirrors catalog/reference/src/breadcrumb.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Breadcrumb',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const trail = (...steps: [string, string][]) => (
  <Breadcrumb aria-label="Breadcrumb">
    <Breadcrumb.List>
      {steps.map(([label, href], i) => (
        <Breadcrumb.Item key={href}>
          <Breadcrumb.Link href={href} aria-current={i === steps.length - 1 ? 'page' : undefined}>
            {label}
          </Breadcrumb.Link>
        </Breadcrumb.Item>
      ))}
    </Breadcrumb.List>
  </Breadcrumb>
);

export const Basic: Story = {
  render: () => (
    <div className="catalog-page">
      {trail(['Home', '#home'], ['Docs', '#docs'], ['Tokens', '#tokens'])}
    </div>
  ),
};

export const Wrapping: Story = {
  render: () => (
    <div className="catalog-page">
      <div style={{ maxInlineSize: '14rem' }}>
        {trail(
          ['Home', '#home'],
          ['Components', '#components'],
          ['Forms', '#forms'],
          ['Text field', '#text-field'],
        )}
      </div>
    </div>
  ),
};
