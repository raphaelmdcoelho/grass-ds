import { Directive, ElementRef, computed, inject, input, model } from '@angular/core';

let nextId = 0;

/**
 * Tabs: `<div grTabs>` renders the markup contract of `.gr-tabs` in @grass-ds/css and owns no styles,
 * so the host application must load @grass-ds/tokens and @grass-ds/css. It owns the behaviour: click
 * or the arrow keys, Home and End select a tab (automatic activation) and only the selected tab is
 * in the tab order. Give the `grTabList` an accessible name (`aria-label`).
 *
 * `value` is the selected tab's value (two-way: `[(value)]`); set it to the first tab's value.
 */
@Directive({ selector: '[grTabs]', host: { class: 'gr-tabs' } })
export class GrTabs {
  readonly value = model.required<string>();
  readonly id = `gr-tabs-${nextId++}`;
}

/** `.gr-tabs__list`: the tablist. Keyboard navigation lives here. */
@Directive({
  selector: '[grTabList]',
  host: {
    class: 'gr-tabs__list',
    role: 'tablist',
    '(keydown)': 'onKeydown($event)',
  },
})
export class GrTabList {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected onKeydown(event: KeyboardEvent): void {
    const tabs = [...this.el.querySelectorAll<HTMLElement>('[role=tab]:not(:disabled)')];
    const i = tabs.indexOf(event.target as HTMLElement);
    if (i < 0) return;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length]!;
    next.focus();
    next.click();
  }
}

/** `.gr-tabs__tab`: put it on a `<button>`; `value` ties it to its `grTabPanel`. */
@Directive({
  selector: 'button[grTab]',
  host: {
    class: 'gr-tabs__tab',
    role: 'tab',
    type: 'button',
    '[id]': 'tabId()',
    '[attr.aria-controls]': 'panelId()',
    '[attr.aria-selected]': 'selected()',
    '[attr.tabindex]': 'selected() ? 0 : -1',
    '(click)': 'tabs.value.set(value())',
  },
})
export class GrTab {
  protected readonly tabs = inject(GrTabs);
  readonly value = input.required<string>();
  protected readonly selected = computed(() => this.tabs.value() === this.value());
  protected readonly tabId = computed(() => `${this.tabs.id}-tab-${this.value()}`);
  protected readonly panelId = computed(() => `${this.tabs.id}-panel-${this.value()}`);
}

/** `.gr-tabs__panel`: the content of the tab with the same `value`; hidden unless it is selected. */
@Directive({
  selector: '[grTabPanel]',
  host: {
    class: 'gr-tabs__panel',
    role: 'tabpanel',
    tabindex: '0',
    '[id]': 'panelId()',
    '[attr.aria-labelledby]': 'tabId()',
    '[hidden]': '!selected()',
  },
})
export class GrTabPanel {
  private readonly tabs = inject(GrTabs);
  readonly value = input.required<string>({ alias: 'grTabPanel' });
  protected readonly selected = computed(() => this.tabs.value() === this.value());
  protected readonly tabId = computed(() => `${this.tabs.id}-tab-${this.value()}`);
  protected readonly panelId = computed(() => `${this.tabs.id}-panel-${this.value()}`);
}

/** Everything a template needs: `imports: [GR_TABS]`. */
export const GR_TABS = [GrTabs, GrTabList, GrTab, GrTabPanel] as const;
