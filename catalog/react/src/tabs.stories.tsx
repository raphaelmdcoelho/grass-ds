import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from '@grass-ds/react';

// Mirrors catalog/reference/src/tabs.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Tabs',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <div className="catalog-page">
      <Tabs defaultValue="overview">
        <Tabs.List aria-label="Project">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="activity">Activity</Tabs.Tab>
          <Tabs.Tab value="settings" disabled>
            Settings
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">Overview content.</Tabs.Panel>
        <Tabs.Panel value="activity">Activity content.</Tabs.Panel>
        <Tabs.Panel value="settings">Settings content.</Tabs.Panel>
      </Tabs>
    </div>
  ),
};
