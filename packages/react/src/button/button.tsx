import type { ComponentPropsWithRef, MouseEvent, Ref } from 'react';
import { cx, useNativeAutofocus } from '../internal.js';

export type GrButtonVariant = 'primary' | 'secondary' | 'danger';

interface Own {
  /** Visual variant, rendered as `data-variant`. */
  variant?: GrButtonVariant;
  /**
   * Native `disabled` on `<button>`; on `<a>` it renders `aria-disabled="true"` and cancels every
   * click (also Ctrl/middle-click) before any consumer handler runs.
   */
  disabled?: boolean;
}

export type ButtonProps = Own &
  (
    | ({ as?: 'button' } & Omit<ComponentPropsWithRef<'button'>, 'disabled'>)
    | ({ as: 'a' } & ComponentPropsWithRef<'a'>)
  );

/**
 * Button: renders the `.gr-button` markup contract of @grass-ds/css on a native `<button>`, or on an
 * `<a>` with `as="a"`. It owns no styles, so the app must load @grass-ds/tokens and @grass-ds/css.
 */
export function Button(props: ButtonProps) {
  const {
    as: Tag = 'button',
    variant = 'primary',
    disabled = false,
    className,
    onClickCapture,
    onAuxClickCapture,
    ref,
    ...rest
  } = props as Own & {
    as?: 'button' | 'a';
    className?: string;
    onClickCapture?: (event: MouseEvent<HTMLElement>) => void;
    onAuxClickCapture?: (event: MouseEvent<HTMLElement>) => void;
    ref?: Ref<HTMLElement>;
  } & Record<string, unknown>;
  const nativeRef = useNativeAutofocus(rest['autoFocus'] as boolean | undefined, ref);
  const isButton = Tag === 'button';
  const ariaDisabled = disabled && !isButton ? 'true' : rest['aria-disabled'];

  // Capture phase and stopPropagation: the consumer's onClick (bubble) never runs while disabled.
  const block =
    (next?: (event: MouseEvent<HTMLElement>) => void) => (event: MouseEvent<HTMLElement>) => {
      if (ariaDisabled === 'true' || ariaDisabled === true) {
        event.preventDefault();
        event.stopPropagation();
      } else next?.(event);
    };

  return (
    <Tag
      {...(rest as object)}
      ref={nativeRef}
      className={cx('gr-button', className)}
      data-variant={variant}
      type={
        (isButton
          ? ((rest['type'] as string | undefined) ?? 'button')
          : (rest['type'] as string | undefined)) as 'button'
      }
      disabled={disabled && isButton ? true : undefined}
      aria-disabled={ariaDisabled as 'true' | undefined}
      onClickCapture={block(onClickCapture)}
      onAuxClickCapture={block(onAuxClickCapture)}
    />
  );
}
