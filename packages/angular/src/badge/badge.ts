import { Directive, input } from '@angular/core';

export type GrBadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Badge: `<span grBadge variant="success">Active</span>` renders the markup contract of `.gr-badge`
 * in @grass-ds/css and owns no styles, so the host application must load @grass-ds/tokens and
 * @grass-ds/css. Colour never carries the meaning alone: the label must say it.
 */
@Directive({
  selector: 'span[grBadge]',
  host: { class: 'gr-badge', '[attr.data-variant]': 'variant()' },
})
export class GrBadge {
  /** Visual variant, set as `data-variant` on the host. */
  readonly variant = input<GrBadgeVariant>('neutral');
}
