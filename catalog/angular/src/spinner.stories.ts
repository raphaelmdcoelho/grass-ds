import type { Meta, StoryObj } from '@storybook/angular';
import { GrSpinner } from '@grass-ds/angular';

// Mirrors catalog/reference/src/spinner.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Spinner',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [GrSpinner] },
    template: `<div class="catalog-page"><span grSpinner aria-label="Loading"></span></div>`,
  }),
};
