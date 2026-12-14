import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  input,
  output,
} from '@angular/core';

/**
 * Pill, a removable tag: `<span grPill removable removeLabel="Remove Design" (remove)="...">Design</span>`.
 * It renders the markup contract of `.gr-pill` in @grass-ds/css and owns no styles, so the host
 * application must load @grass-ds/tokens and @grass-ds/css. Without `removable` it is a plain label.
 */
@Component({
  selector: 'span[grPill]',
  template: `<span class="gr-pill__label"><ng-content /></span>
    @if (removable()) {
      <button
        class="gr-pill__remove"
        type="button"
        [attr.aria-label]="removeLabel()"
        (click)="remove.emit()"
      >
        <svg
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'gr-pill' },
})
export class GrPill {
  /** Shows the remove button. */
  readonly removable = input(false, { transform: booleanAttribute });
  /** The accessible name of the remove button: say what it removes. */
  readonly removeLabel = input('Remove');
  /** Fires when the remove button is clicked. The pill does not remove itself: drop it from your data. */
  readonly remove = output<void>();
}
