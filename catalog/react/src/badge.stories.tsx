import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, type GrBadgeVariant } from '@grass-ds/react';

// Mirrors catalog/reference/src/badge.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Badge',
  parameters: { layout: 'fullscreen' },
};
export default meta;

const VARIANTS: GrBadgeVariant[] = ['neutral', 'success', 'warning', 'danger', 'info'];

export const Variants: StoryObj = {
  render: () => (
    <div className="catalog-page gr-cluster">
      {VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant[0]!.toUpperCase() + variant.slice(1)}
        </Badge>
      ))}
    </div>
  ),
};
