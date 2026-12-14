import type { Meta, StoryObj } from '@storybook/angular';
import { GrBadge } from '@grass-ds/angular';

// Mirrors catalog/reference/src/badge.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Badge',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [GrBadge] },
    template: `
      <div class="catalog-page gr-cluster">
        <span grBadge>Neutral</span>
        <span grBadge variant="success">Success</span>
        <span grBadge variant="warning">Warning</span>
        <span grBadge variant="danger">Danger</span>
        <span grBadge variant="info">Info</span>
      </div>`,
  }),
};
