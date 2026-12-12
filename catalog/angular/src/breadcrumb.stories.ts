import type { Meta, StoryObj } from '@storybook/angular';
import { GR_BREADCRUMB } from '@grass-ds/angular';

// Mirrors catalog/reference/src/breadcrumb.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Breadcrumb',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const trail = (...steps: [string, string][]) => `
  <nav grBreadcrumb aria-label="Breadcrumb">
    <ol grBreadcrumbList>
      ${steps
        .map(
          ([label, href], i) =>
            `<li grBreadcrumbItem><a grBreadcrumbLink href="${href}"${i === steps.length - 1 ? ' aria-current="page"' : ''}>${label}</a></li>`,
        )
        .join('')}
    </ol>
  </nav>`;

const page = (content: string) => ({
  moduleMetadata: { imports: [GR_BREADCRUMB] },
  template: `<div class="catalog-page">${content}</div>`,
});

export const Basic: Story = {
  render: () => page(trail(['Home', '#home'], ['Docs', '#docs'], ['Tokens', '#tokens'])),
};

export const Wrapping: Story = {
  render: () =>
    page(
      `<div style="max-inline-size: 14rem">${trail(
        ['Home', '#home'],
        ['Components', '#components'],
        ['Forms', '#forms'],
        ['Text field', '#text-field'],
      )}</div>`,
    ),
};
