import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from '@grass-ds/react';

// Mirrors catalog/reference/src/pagination.stories.js: same title, story names and visible output.
const meta: Meta = {
  title: 'Components/Pagination',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const page = (label: string, n: number) => (
  <Pagination.Item>
    <Pagination.Link href={`#page-${n}`}>{label}</Pagination.Link>
  </Pagination.Item>
);

export const Basic: Story = {
  render: () => (
    <div className="catalog-page">
      <Pagination aria-label="Pagination">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link aria-disabled="true">Previous</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link href="#page-1" aria-current="page">
              1
            </Pagination.Link>
          </Pagination.Item>
          {page('2', 2)}
          {page('3', 3)}
          <Pagination.Item>
            <Pagination.Ellipsis aria-hidden="true">…</Pagination.Ellipsis>
          </Pagination.Item>
          {page('10', 10)}
          {page('Next', 2)}
        </Pagination.List>
      </Pagination>
    </div>
  ),
};
