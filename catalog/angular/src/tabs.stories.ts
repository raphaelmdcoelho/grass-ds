import type { Meta, StoryObj } from '@storybook/angular';
import { GR_TABS } from '@grass-ds/angular';

// Mirrors catalog/reference/src/tabs.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Tabs',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

export const Basic: Story = {
  render: () => ({
    moduleMetadata: { imports: [GR_TABS] },
    props: { value: 'overview' },
    template: `
      <div class="catalog-page">
        <div grTabs [(value)]="value">
          <div grTabList aria-label="Project">
            <button grTab value="overview">Overview</button>
            <button grTab value="activity">Activity</button>
            <button grTab value="settings" disabled>Settings</button>
          </div>
          <div grTabPanel="overview">Overview content.</div>
          <div grTabPanel="activity">Activity content.</div>
          <div grTabPanel="settings">Settings content.</div>
        </div>
      </div>`,
  }),
};
