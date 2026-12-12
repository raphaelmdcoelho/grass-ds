import { Directive } from '@angular/core';

/**
 * Pagination: `<nav grPagination>` renders the markup contract of `.gr-pagination` in @grass-ds/css and
 * owns no styles, so the host application must load @grass-ds/tokens and @grass-ds/css. Give the nav an
 * accessible name (`aria-label="Pagination"`), mark the current link `aria-current="page"` and an
 * unavailable Previous/Next `aria-disabled="true"` (without `href`).
 */
@Directive({ selector: 'nav[grPagination]', host: { class: 'gr-pagination' } })
export class GrPagination {}

/** `.gr-pagination__list`: the list of pages. */
@Directive({ selector: 'ul[grPaginationList]', host: { class: 'gr-pagination__list' } })
export class GrPaginationList {}

/** `.gr-pagination__item`: one entry of the list. */
@Directive({ selector: 'li[grPaginationItem]', host: { class: 'gr-pagination__item' } })
export class GrPaginationItem {}

/** `.gr-pagination__link`: a page, Previous or Next. */
@Directive({ selector: '[grPaginationLink]', host: { class: 'gr-pagination__link' } })
export class GrPaginationLink {}

/** `.gr-pagination__ellipsis`: a skipped range of pages; hide it from assistive tech with `aria-hidden`. */
@Directive({ selector: '[grPaginationEllipsis]', host: { class: 'gr-pagination__ellipsis' } })
export class GrPaginationEllipsis {}

/** Everything a template needs: `imports: [GR_PAGINATION]`. */
export const GR_PAGINATION = [
  GrPagination,
  GrPaginationList,
  GrPaginationItem,
  GrPaginationLink,
  GrPaginationEllipsis,
] as const;
