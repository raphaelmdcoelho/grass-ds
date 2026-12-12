import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GR_TABS } from './tabs';

@Component({
  imports: [GR_TABS],
  template: `
    <div grTabs [(value)]="value" class="extra">
      <div grTabList aria-label="Project">
        <button grTab value="a">A</button>
        <button grTab value="b">B</button>
      </div>
      <div grTabPanel="a">Panel A</div>
      <div grTabPanel="b">Panel B</div>
    </div>
  `,
})
class Host {
  readonly value = signal('a');
}

describe('GrTabs', () => {
  it('renders the markup contract and moves the selection by click and arrow keys', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement.querySelector('.gr-tabs');
    expect(root.classList.contains('extra')).toBe(true);
    const tabs = root.querySelectorAll<HTMLElement>('button.gr-tabs__tab[role=tab]');
    const panels = root.querySelectorAll<HTMLElement>('.gr-tabs__panel[role=tabpanel]');
    expect(root.querySelector('.gr-tabs__list')!.getAttribute('role')).toBe('tablist');
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true');
    expect(tabs[0]!.tabIndex).toBe(0);
    expect(tabs[1]!.tabIndex).toBe(-1);
    expect(tabs[0]!.getAttribute('aria-controls')).toBe(panels[0]!.id);
    expect(panels[0]!.getAttribute('aria-labelledby')).toBe(tabs[0]!.id);
    expect(panels[0]!.hidden).toBe(false);
    expect(panels[1]!.hidden).toBe(true);

    tabs[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('b');
    expect(tabs[1]!.getAttribute('aria-selected')).toBe('true');
    expect(panels[0]!.hidden).toBe(true);
    expect(panels[1]!.hidden).toBe(false);

    tabs[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('a');
  });
});
