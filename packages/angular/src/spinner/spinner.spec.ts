import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GrSpinner } from './spinner';

@Component({
  imports: [GrSpinner],
  template: `<span grSpinner aria-label="Loading" class="extra"></span>`,
})
class Host {}

describe('GrSpinner', () => {
  it('renders the markup contract as a status region', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement.querySelector('span');
    expect(el.className).toContain('gr-spinner');
    expect(el.className).toContain('extra');
    expect(el.getAttribute('role')).toBe('status');
    expect(el.getAttribute('aria-label')).toBe('Loading');
  });
});
