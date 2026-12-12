import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentPropsWithRef,
  type KeyboardEvent,
} from 'react';
import { cx } from '../internal.js';

interface TabsContext {
  id: string;
  value: string;
  select: (value: string) => void;
}
const Context = createContext<TabsContext | null>(null);
const useTabs = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error('Tabs.List, Tabs.Tab and Tabs.Panel must be inside <Tabs>');
  return ctx;
};

export interface TabsProps extends Omit<ComponentPropsWithRef<'div'>, 'defaultValue'> {
  /** The selected tab, for a controlled Tabs; pair it with `onValueChange`. */
  value?: string;
  /** The first selected tab, for an uncontrolled Tabs. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/**
 * Tabs: renders `<div class="gr-tabs">`, the markup contract of @grass-ds/css, and owns the behaviour:
 * click or the arrow keys, Home and End select a tab (automatic activation) and only the selected tab
 * is in the tab order. Its parts are `Tabs.List` (give it an `aria-label`), `Tabs.Tab` and `Tabs.Panel`,
 * tied together by their `value`.
 */
export function Tabs({ value, defaultValue = '', onValueChange, className, ...rest }: TabsProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const select = (next: string) => {
    setInner(next);
    onValueChange?.(next);
  };
  return (
    <Context.Provider value={{ id, value: current, select }}>
      <div {...rest} className={cx('gr-tabs', className)} />
    </Context.Provider>
  );
}

function List({ className, onKeyDown, ...rest }: ComponentPropsWithRef<'div'>) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const tabs = [
      ...event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]:not(:disabled)'),
    ];
    const i = tabs.indexOf(event.target as HTMLElement);
    if (event.defaultPrevented || i < 0) return;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length]!;
    next.focus();
    next.click();
  };
  return (
    <div
      {...rest}
      role="tablist"
      className={cx('gr-tabs__list', className)}
      onKeyDown={handleKeyDown}
    />
  );
}

interface TabProps extends ComponentPropsWithRef<'button'> {
  /** Ties the tab to the `Tabs.Panel` with the same value. */
  value: string;
}

function Tab({ value, className, onClick, ...rest }: TabProps) {
  const ctx = useTabs();
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      {...rest}
      role="tab"
      id={`${ctx.id}-tab-${value}`}
      aria-controls={`${ctx.id}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={cx('gr-tabs__tab', className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) ctx.select(value);
      }}
    />
  );
}

interface PanelProps extends ComponentPropsWithRef<'div'> {
  /** The value of the `Tabs.Tab` this panel belongs to. */
  value: string;
}

function Panel({ value, className, ...rest }: PanelProps) {
  const ctx = useTabs();
  return (
    <div
      tabIndex={0}
      {...rest}
      role="tabpanel"
      id={`${ctx.id}-panel-${value}`}
      aria-labelledby={`${ctx.id}-tab-${value}`}
      hidden={ctx.value !== value}
      className={cx('gr-tabs__panel', className)}
    />
  );
}

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Panel = Panel;
