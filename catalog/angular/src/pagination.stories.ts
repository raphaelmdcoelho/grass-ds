import type { Meta, StoryObj } from '@storybook/angular';
import { GR_PAGINATION } from '@grass-ds/angular';

// Mirrors catalog/reference/src/pagination.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Pagination',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

export const Basic: Story = {
  render: () => ({
    moduleMetadata: { imports: [GR_PAGINATION] },
    template: `
      <div class="catalog-page">
        <nav grPagination aria-label="Pagination">
          <ul grPaginationList>
            <li grPaginationItem><a grPaginationLink aria-disabled="true">Previous</a></li>
            <li grPaginationItem><a grPaginationLink href="#page-1" aria-current="page">1</a></li>
            <li grPaginationItem><a grPaginationLink href="#page-2">2</a></li>
            <li grPaginationItem><a grPaginationLink href="#page-3">3</a></li>
            <li grPaginationItem><span grPaginationEllipsis aria-hidden="true">…</span></li>
            <li grPaginationItem><a grPaginationLink href="#page-10">10</a></li>
            <li grPaginationItem><a grPaginationLink href="#page-2">Next</a></li>
          </ul>
        </nav>
      </div>`,
  }),
};
