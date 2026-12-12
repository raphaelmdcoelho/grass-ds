import { Directive } from '@angular/core';

/**
 * Breadcrumb: `<nav grBreadcrumb>` renders the markup contract of `.gr-breadcrumb` in @grass-ds/css and
 * owns no styles, so the host application must load @grass-ds/tokens and @grass-ds/css. Give the nav an
 * accessible name (`aria-label="Breadcrumb"`) and mark the last link `aria-current="page"`.
 */
@Directive({ selector: 'nav[grBreadcrumb]', host: { class: 'gr-breadcrumb' } })
export class GrBreadcrumb {}

/** `.gr-breadcrumb__list`: the ordered list of the trail. */
@Directive({ selector: 'ol[grBreadcrumbList]', host: { class: 'gr-breadcrumb__list' } })
export class GrBreadcrumbList {}

/** `.gr-breadcrumb__item`: one step of the trail; the separator before it is drawn by CSS. */
@Directive({ selector: 'li[grBreadcrumbItem]', host: { class: 'gr-breadcrumb__item' } })
export class GrBreadcrumbItem {}

/** `.gr-breadcrumb__link`: the step's link (or a `<span>` for the current page). */
@Directive({ selector: '[grBreadcrumbLink]', host: { class: 'gr-breadcrumb__link' } })
export class GrBreadcrumbLink {}

/** Everything a template needs: `imports: [GR_BREADCRUMB]`. */
export const GR_BREADCRUMB = [
  GrBreadcrumb,
  GrBreadcrumbList,
  GrBreadcrumbItem,
  GrBreadcrumbLink,
] as const;
