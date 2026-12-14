import type { Meta, StoryObj } from '@storybook/angular';
import { GrPill } from '@grass-ds/angular';

// Mirrors catalog/reference/src/pill.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Pill',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [GrPill] },
    template: `
      <div class="catalog-page gr-cluster">
        <span grPill removable removeLabel="Remove Design">Design</span>
        <span grPill removable removeLabel="Remove Research">Research</span>
        <span grPill removable removeLabel="Remove Engineering">Engineering</span>
        <span grPill>Read only</span>
      </div>`,
  }),
};
