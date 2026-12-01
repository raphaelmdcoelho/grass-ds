import { useEffect, useImperativeHandle, useRef, type ComponentPropsWithRef } from 'react';
import { cx, useNativeAutofocus } from '../internal.js';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  /** The mixed state, set as the DOM `indeterminate` property. A click clears it, as natively. */
  indeterminate?: boolean;
  /** Called after each change with the element's `indeterminate` (false after a click). */
  onIndeterminateChange?: (indeterminate: boolean) => void;
  /** Renders `aria-invalid="true"`. A static `aria-invalid` you write is kept otherwise. */
  invalid?: boolean;
}

/**
 * Checkbox: renders the `.gr-checkbox` markup contract on a native `<input type="checkbox">`. Wrap it
 * in `<label className="gr-checkbox-label">` with a `<span>` for the text, as the Reference does.
 */
export function Checkbox({
  indeterminate,
  onIndeterminateChange,
  invalid = false,
  className,
  onChange,
  ref,
  ...rest
}: CheckboxProps) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current!);
  const nativeRef = useNativeAutofocus(rest.autoFocus, undefined);
  useEffect(() => {
    if (inner.current && indeterminate !== undefined) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      {...rest}
      ref={(node) => {
        inner.current = node;
        nativeRef(node);
      }}
      type="checkbox"
      className={cx('gr-checkbox', className)}
      aria-invalid={invalid ? 'true' : rest['aria-invalid']}
      onChange={(event) => {
        onChange?.(event);
        onIndeterminateChange?.(event.currentTarget.indeterminate);
      }}
    />
  );
}
