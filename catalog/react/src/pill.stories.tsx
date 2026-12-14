import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pill } from '@grass-ds/react';

// Mirrors catalog/reference/src/pill.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Pill',
  parameters: { layout: 'fullscreen' },
};
export default meta;

const LABELS = ['Design', 'Research', 'Engineering'];

export const Basic: StoryObj = {
  render: () => (
    <div className="catalog-page gr-cluster">
      {LABELS.map((label) => (
        <Pill key={label} onRemove={() => {}} removeLabel={`Remove ${label}`}>
          {label}
        </Pill>
      ))}
      <Pill>Read only</Pill>
    </div>
  ),
};
