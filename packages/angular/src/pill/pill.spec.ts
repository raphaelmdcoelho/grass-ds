import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GrPill } from './pill';

@Component({
  imports: [GrPill],
  template: `
    <span grPill class="plain">Plain</span>
    <span grPill removable removeLabel="Remove Design" (remove)="removed = removed + 1"
      >Design</span
    >
  `,
})
class Host {
  removed = 0;
}

describe('GrPill', () => {
  it('renders the markup contract, with a remove button only when removable', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const [plain, removable]: HTMLElement[] =
      fixture.nativeElement.querySelectorAll('span.gr-pill');
    expect(plain!.className).toContain('plain');
    expect(plain!.querySelector('.gr-pill__label')!.textContent).toBe('Plain');
    expect(plain!.querySelector('button')).toBeNull();
    const button = removable!.querySelector('button')!;
    expect(button.className).toBe('gr-pill__remove');
    expect(button.getAttribute('aria-label')).toBe('Remove Design');
    expect(button.getAttribute('type')).toBe('button');
  });

  it('emits remove when the button is clicked', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    expect(fixture.componentInstance.removed).toBe(1);
  });
});
