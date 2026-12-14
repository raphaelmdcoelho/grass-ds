import type { ComponentPropsWithRef } from 'react';
import { cx } from '../internal.js';

export type GrBadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  /** Visual variant, rendered as `data-variant`. */
  variant?: GrBadgeVariant;
};

/**
 * Badge: renders `<span class="gr-badge">`, the markup contract of @grass-ds/css. Colour never carries
 * the meaning alone: the label must say it.
 */
export function Badge({ variant = 'neutral', className, ...rest }: BadgeProps) {
  return <span {...rest} className={cx('gr-badge', className)} data-variant={variant} />;
}
