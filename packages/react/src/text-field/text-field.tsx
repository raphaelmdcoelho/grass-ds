import type { ComponentPropsWithRef, Ref } from 'react';
import { cx, useNativeAutofocus } from '../internal.js';

interface Own {
  /** Renders `aria-invalid="true"`. A static `aria-invalid` you write is kept otherwise. */
  invalid?: boolean;
}

export type TextFieldProps = Own &
  (
    | ({ as?: 'input' } & ComponentPropsWithRef<'input'>)
    | ({ as: 'textarea' } & ComponentPropsWithRef<'textarea'>)
    | ({ as: 'select' } & ComponentPropsWithRef<'select'>)
  );

/**
 * TextField: renders the `.gr-text-field` markup contract on a native `<input>` (or `<textarea>` / `<select>` with
 * `as="textarea"` / `as="select"`). Native props, `ref`, controlled and uncontrolled use pass straight through, so it
 * works with any form library. Label, hint and error are the `.gr-field` markup, written by you.
 */
export function TextField(props: TextFieldProps) {
  const {
    as: Tag = 'input',
    invalid = false,
    className,
    ref,
    ...rest
  } = props as Own & {
    as?: 'input' | 'textarea' | 'select';
    className?: string;
    ref?: Ref<HTMLElement>;
  } & Record<string, unknown>;
  const nativeRef = useNativeAutofocus(rest['autoFocus'] as boolean | undefined, ref);
  return (
    <Tag
      {...(rest as object)}
      ref={nativeRef}
      className={cx('gr-text-field', className)}
      aria-invalid={invalid ? 'true' : (rest['aria-invalid'] as 'true' | undefined)}
    />
  );
}
