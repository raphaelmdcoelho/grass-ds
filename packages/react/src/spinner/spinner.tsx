import type { ComponentPropsWithRef } from 'react';
import { cx } from '../internal.js';

export type SpinnerProps = ComponentPropsWithRef<'span'>;

/**
 * Spinner: renders `<span class="gr-spinner" role="status">`, the markup contract of @grass-ds/css. Name
 * what is loading with `aria-label` (defaults to "Loading").
 */
export function Spinner({ className, ...rest }: SpinnerProps) {
  return (
    <span role="status" aria-label="Loading" {...rest} className={cx('gr-spinner', className)} />
  );
}
