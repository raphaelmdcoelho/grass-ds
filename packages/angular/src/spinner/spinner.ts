import { Directive } from '@angular/core';

/**
 * Spinner: `<span grSpinner aria-label="Loading"></span>` renders the markup contract of `.gr-spinner`
 * in @grass-ds/css and owns no styles, so the host application must load @grass-ds/tokens and
 * @grass-ds/css. It is a status region: name what is loading with `aria-label`.
 */
@Directive({ selector: 'span[grSpinner]', host: { class: 'gr-spinner', role: 'status' } })
export class GrSpinner {}
