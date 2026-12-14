import type { ComponentPropsWithRef } from 'react';
import { cx } from '../internal.js';

export type PillProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
  children?: React.ReactNode;
  /** Shows the remove button and runs when it is clicked. The pill does not remove itself. */
  onRemove?: () => void;
  /** The accessible name of the remove button: say what it removes. */
  removeLabel?: string;
};

/**
 * Pill, a removable tag: renders `<span class="gr-pill">`, the markup contract of @grass-ds/css. It
 * owns no styles, so the app must load @grass-ds/tokens and @grass-ds/css. Without `onRemove` it is a
 * plain label.
 */
export function Pill({
  children,
  onRemove,
  removeLabel = 'Remove',
  className,
  ...rest
}: PillProps) {
  return (
    <span {...rest} className={cx('gr-pill', className)}>
      <span className="gr-pill__label">{children}</span>
      {onRemove && (
        <button
          className="gr-pill__remove"
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <svg
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </span>
  );
}
