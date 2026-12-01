import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from 'react';
import { cx } from '../internal.js';

export type GrDialogSize = 'sm' | 'md' | 'lg';

const TitleContext = createContext<((id: string | null) => void) | null>(null);

export interface DialogProps {
  /** Whether the dialog is open (controlled). Escape and `form method="dialog"` close it natively. */
  open: boolean;
  /** Called each time the dialog closes with its `returnValue`: the `value` of the submitting button, else `''`. */
  onClose?: (returnValue: string) => void;
  /** Width: `sm`, `md` (the default) or `lg`. */
  size?: GrDialogSize;
  /** Accessible name for a dialog that has no `Dialog.Title`. A title names the dialog by itself. */
  label?: string;
  /** Close on a click outside the dialog: the native `closedby="any"`, with a click handler as fallback. */
  closeOnBackdrop?: boolean;
  children?: ReactNode;
}

/**
 * Dialog, a composite: `<gr-dialog>` wraps a native `<dialog class="gr-dialog">` opened with
 * `showModal()` and closed with `close()`. The browser provides the top layer, the backdrop, the inert
 * page, Escape and the focus handling. Keep `open` in your state and set it to false in `onClose`.
 */
export function Dialog({
  open,
  onClose,
  size,
  label,
  closeOnBackdrop = false,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pressedOnBackdrop = useRef(false);
  const [titleId, setTitleId] = useState<string | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (open && !element.open && element.isConnected) {
      element.returnValue = '';
      opener.current = document.activeElement as HTMLElement | null;
      element.showModal();
    } else if (!open && element.open) element.close();
  }, [open]);

  // A removed dialog leaves the top layer by itself; only the focus has to go back to the opener.
  // (A connected element is React's development re-run of effects, not a real unmount.)
  useEffect(() => {
    const element = ref.current;
    return () => {
      if (element && !element.isConnected && opener.current?.isConnected) opener.current.focus();
    };
  }, []);

  const onBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const element = ref.current;
    const pressed = pressedOnBackdrop.current;
    pressedOnBackdrop.current = false;
    if (!element || !closeOnBackdrop || Reflect.has(element, 'closedBy')) return;
    if (!pressed || event.target !== element) return;
    const box = element.getBoundingClientRect();
    const outside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;
    if (outside) element.close();
  };

  return (
    <gr-dialog style={{ display: 'contents' }}>
      <dialog
        ref={ref}
        className="gr-dialog"
        data-size={size}
        aria-labelledby={label ? undefined : (titleId ?? undefined)}
        aria-label={label}
        {...(closeOnBackdrop ? { closedby: 'any' } : {})}
        onClose={(event) => onClose?.(event.currentTarget.returnValue)}
        onPointerDown={(event) => {
          pressedOnBackdrop.current = event.target === ref.current;
        }}
        onClick={onBackdropClick}
      >
        <TitleContext value={setTitleId}>{children}</TitleContext>
      </dialog>
    </gr-dialog>
  );
}

interface PartProps {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  [prop: string]: unknown;
}

const part = (name: string, defaultTag: ElementType) =>
  function Part({ as: Tag = defaultTag, className, ...rest }: PartProps) {
    return <Tag {...rest} className={cx(`gr-dialog__${name}`, className)} />;
  };

/**
 * `.gr-dialog__title`: names the dialog (`aria-labelledby` points at its `id`, the one you write or a
 * generated one). Put it on the heading that fits the page; `<h2>` by default.
 */
Dialog.Title = function DialogTitle({ as: Tag = 'h2', className, id, ...rest }: PartProps) {
  const generated = useId();
  const resolved = (id as string | undefined) || generated;
  const register = useContext(TitleContext);
  useEffect(() => {
    register?.(resolved);
    return () => register?.(null);
  }, [register, resolved]);
  return <Tag {...rest} id={resolved} className={cx('gr-dialog__title', className)} />;
};

Dialog.Header = part('header', 'div');
Dialog.Actions = part('actions', 'div');
Dialog.Body = part('body', 'div');
/** Put it on a `<form method="dialog">` (`as="form"`) to return a value. */
Dialog.Footer = part('footer', 'div');
