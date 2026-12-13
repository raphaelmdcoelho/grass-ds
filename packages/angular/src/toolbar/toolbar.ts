import { Directive, ElementRef, computed, inject, input, signal } from '@angular/core';

let nextId = 0;

/**
 * Toolbar: `<div grToolbar>` renders the markup contract of `.gr-toolbar` in @grass-ds/css and owns
 * no styles, so the host application must load @grass-ds/tokens and @grass-ds/css. It owns the
 * behaviour of the secondary bars: a `grToolbarButton="name"` toggles the `grToolbarBar="name"` shown
 * below the main bar, one at a time. What a plain button does is up to you: bind `(click)`.
 */
@Directive({ selector: '[grToolbar]', host: { class: 'gr-toolbar' } })
export class GrToolbar {
  /** The name of the open secondary bar, or '' when none is. */
  readonly open = signal('');
  readonly id = `gr-toolbar-${nextId++}`;
  toggle(name: string): void {
    this.open.update((current) => (current === name ? '' : name));
  }
}

/**
 * `.gr-toolbar__bar`: the main bar (no value) or a secondary bar (`grToolbarBar="name"`). Give it an
 * accessible name (`aria-label`). The arrow keys, Home and End move focus between its buttons.
 */
@Directive({
  selector: '[grToolbarBar]',
  host: {
    class: 'gr-toolbar__bar',
    role: 'toolbar',
    '[id]': 'name() ? toolbar.id + "-bar-" + name() : null',
    '[hidden]': 'name() && toolbar.open() !== name()',
    '(keydown)': 'onKeydown($event)',
  },
})
export class GrToolbarBar {
  protected readonly toolbar = inject(GrToolbar);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly name = input('', { alias: 'grToolbarBar' });

  // shortcut: every button stays in the tab order (no roving tabindex), when it matters, add one.
  protected onKeydown(event: KeyboardEvent): void {
    const buttons = [
      ...this.el.querySelectorAll<HTMLElement>('.gr-toolbar__button:not(:disabled)'),
    ];
    const i = buttons.indexOf(event.target as HTMLElement);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 }[event.key];
    if (i < 0 || to === undefined) return;
    event.preventDefault();
    buttons[(to + buttons.length) % buttons.length]!.focus();
  }
}

/**
 * `.gr-toolbar__button`: put it on a `<button>` with an icon and an `aria-label`. With a value
 * (`grToolbarButton="name"`) it toggles the secondary bar of that name.
 */
@Directive({
  selector: 'button[grToolbarButton]',
  host: {
    class: 'gr-toolbar__button',
    type: 'button',
    '[attr.aria-controls]': 'name() ? toolbar.id + "-bar-" + name() : null',
    '[attr.aria-expanded]': 'name() ? expanded() : null',
    '(click)': 'name() && toolbar.toggle(name())',
  },
})
export class GrToolbarButton {
  protected readonly toolbar = inject(GrToolbar);
  readonly name = input('', { alias: 'grToolbarButton' });
  protected readonly expanded = computed(() => this.toolbar.open() === this.name());
}

/** Everything a template needs: `imports: [GR_TOOLBAR]`. */
export const GR_TOOLBAR = [GrToolbar, GrToolbarBar, GrToolbarButton] as const;
