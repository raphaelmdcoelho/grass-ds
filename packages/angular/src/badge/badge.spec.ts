import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GrBadge } from './badge';

@Component({
  imports: [GrBadge],
  template: `<span grBadge variant="success" class="extra">Active</span>`,
})
class Host {}

describe('GrBadge', () => {
  it('renders the markup contract with its variant', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement.querySelector('span');
    expect(el.className).toContain('gr-badge');
    expect(el.className).toContain('extra');
    expect(el.getAttribute('data-variant')).toBe('success');
  });
});
