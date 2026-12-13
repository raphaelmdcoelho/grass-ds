import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GR_TOOLBAR } from './toolbar';

@Component({
  imports: [GR_TOOLBAR],
  template: `
    <div grToolbar>
      <div grToolbarBar aria-label="Format">
        <button grToolbarButton aria-label="Bold" (click)="clicks = clicks + 1"></button>
        <button grToolbarButton="color" aria-label="Color"></button>
        <button grToolbarButton="size" aria-label="Size"></button>
      </div>
      <div grToolbarBar="color" aria-label="Color">
        <button grToolbarButton aria-label="Green"></button>
      </div>
      <div grToolbarBar="size" aria-label="Size"></div>
    </div>
  `,
})
class Host {
  clicks = 0;
}

describe('GrToolbar', () => {
  it('toggles one secondary bar at a time and moves focus with the arrow keys', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement.querySelector('.gr-toolbar');
    const [main, color, size] = root.querySelectorAll<HTMLElement>('.gr-toolbar__bar');
    const [bold, colorButton, sizeButton] = main!.querySelectorAll<HTMLElement>('button');
    expect(main!.getAttribute('role')).toBe('toolbar');
    expect(main!.hidden).toBe(false);
    expect(color!.hidden && size!.hidden).toBe(true);
    expect(colorButton!.getAttribute('aria-expanded')).toBe('false');
    expect(colorButton!.getAttribute('aria-controls')).toBe(color!.id);
    expect(bold!.hasAttribute('aria-expanded')).toBe(false);

    bold!.click();
    expect(fixture.componentInstance.clicks).toBe(1);

    colorButton!.click();
    await fixture.whenStable();
    expect(color!.hidden).toBe(false);
    expect(colorButton!.getAttribute('aria-expanded')).toBe('true');

    sizeButton!.click();
    await fixture.whenStable();
    expect(color!.hidden).toBe(true);
    expect(size!.hidden).toBe(false);

    sizeButton!.click();
    await fixture.whenStable();
    expect(size!.hidden).toBe(true);

    bold!.focus();
    bold!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(document.activeElement).toBe(colorButton);
    colorButton!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(document.activeElement).toBe(sizeButton);
  });
});
