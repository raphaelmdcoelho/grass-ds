export default { title: 'Components/Tabs', parameters: { layout: 'fullscreen' } };

/**
 * The markup contract: .gr-tabs around a role="tablist" of <button role="tab"> and one
 * role="tabpanel" per tab. The selected tab has aria-selected="true" and is the only one in the tab
 * order; the other panels are hidden. Moving between tabs is the implementations' job, so this story
 * is the static first paint.
 */
export const Basic = {
  render: () => `
    <div class="catalog-page">
      <div class="gr-tabs">
        <div class="gr-tabs__list" role="tablist" aria-label="Project">
          <button class="gr-tabs__tab" role="tab" type="button" id="t-overview" aria-controls="p-overview" aria-selected="true">Overview</button>
          <button class="gr-tabs__tab" role="tab" type="button" id="t-activity" aria-controls="p-activity" aria-selected="false" tabindex="-1">Activity</button>
          <button class="gr-tabs__tab" role="tab" type="button" id="t-settings" aria-controls="p-settings" aria-selected="false" tabindex="-1" disabled>Settings</button>
        </div>
        <div class="gr-tabs__panel" role="tabpanel" id="p-overview" aria-labelledby="t-overview" tabindex="0">Overview content.</div>
        <div class="gr-tabs__panel" role="tabpanel" id="p-activity" aria-labelledby="t-activity" tabindex="0" hidden>Activity content.</div>
        <div class="gr-tabs__panel" role="tabpanel" id="p-settings" aria-labelledby="t-settings" tabindex="0" hidden>Settings content.</div>
      </div>
    </div>`,
};
