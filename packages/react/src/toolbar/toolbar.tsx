import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentPropsWithRef,
  type KeyboardEvent,
} from 'react';
import { cx } from '../internal.js';

interface ToolbarContext {
  id: string;
  open: string;
  toggle: (name: string) => void;
}
const Context = createContext<ToolbarContext | null>(null);
const useToolbar = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error('Toolbar.Bar and Toolbar.Button must be inside <Toolbar>');
  return ctx;
};

export type ToolbarProps = ComponentPropsWithRef<'div'>;

/**
 * Toolbar: renders `<div class="gr-toolbar">`, the markup contract of @grass-ds/css, and owns the
 * behaviour of the secondary bars: a `Toolbar.Button` with a `panel` toggles the `Toolbar.Bar` with
 * the same `panel` shown below the main bar, one at a time. What a plain button does is up to you:
 * pass `onClick`.
 */
export function Toolbar({ className, ...rest }: ToolbarProps) {
  const id = useId();
  const [open, setOpen] = useState('');
  const toggle = (name: string) => setOpen((current) => (current === name ? '' : name));
  return (
    <Context.Provider value={{ id, open, toggle }}>
      <div {...rest} className={cx('gr-toolbar', className)} />
    </Context.Provider>
  );
}

interface BarProps extends ComponentPropsWithRef<'div'> {
  /** Makes this a secondary bar, shown while the `Toolbar.Button` with the same `panel` is pressed. */
  panel?: string;
}

// shortcut: every button stays in the tab order (no roving tabindex), when it matters, add one.
function Bar({ panel = '', className, onKeyDown, ...rest }: BarProps) {
  const ctx = useToolbar();
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const buttons = [
      ...event.currentTarget.querySelectorAll<HTMLElement>('.gr-toolbar__button:not(:disabled)'),
    ];
    const i = buttons.indexOf(event.target as HTMLElement);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 }[event.key];
    if (event.defaultPrevented || i < 0 || to === undefined) return;
    event.preventDefault();
    buttons[(to + buttons.length) % buttons.length]!.focus();
  };
  return (
    <div
      {...rest}
      role="toolbar"
      id={panel ? `${ctx.id}-bar-${panel}` : undefined}
      hidden={panel ? ctx.open !== panel : undefined}
      className={cx('gr-toolbar__bar', className)}
      onKeyDown={handleKeyDown}
    />
  );
}

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Makes this a toggle for the `Toolbar.Bar` with the same `panel`. */
  panel?: string;
}

function Button({ panel = '', className, onClick, ...rest }: ButtonProps) {
  const ctx = useToolbar();
  return (
    <button
      type="button"
      {...rest}
      aria-controls={panel ? `${ctx.id}-bar-${panel}` : undefined}
      aria-expanded={panel ? ctx.open === panel : undefined}
      className={cx('gr-toolbar__button', className)}
      onClick={(event) => {
        onClick?.(event);
        if (panel && !event.defaultPrevented) ctx.toggle(panel);
      }}
    />
  );
}

Toolbar.Bar = Bar;
Toolbar.Button = Button;
