import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from '@grass-ds/react';

// Mirrors catalog/reference/src/spinner.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Spinner',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <div className="catalog-page">
      <Spinner />
    </div>
  ),
};
