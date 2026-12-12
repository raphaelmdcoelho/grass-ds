import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GR_BREADCRUMB } from './breadcrumb';

@Component({
  imports: [GR_BREADCRUMB],
  template: `
    <nav grBreadcrumb aria-label="Breadcrumb" class="extra">
      <ol grBreadcrumbList>
        <li grBreadcrumbItem><a grBreadcrumbLink href="/">Home</a></li>
        <li grBreadcrumbItem><span grBreadcrumbLink aria-current="page">Here</span></li>
      </ol>
    </nav>
  `,
})
class Host {}

describe('GrBreadcrumb', () => {
  it('renders the nav, list, items and links of the markup contract', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const nav: HTMLElement = fixture.nativeElement.querySelector('nav');
    expect(nav.className).toContain('gr-breadcrumb');
    expect(nav.classList.contains('extra')).toBe(true);
    expect(nav.querySelectorAll('ol.gr-breadcrumb__list > li.gr-breadcrumb__item')).toHaveLength(2);
    expect(nav.querySelector('a.gr-breadcrumb__link[href="/"]')).not.toBeNull();
    expect(nav.querySelector('span.gr-breadcrumb__link[aria-current="page"]')).not.toBeNull();
  });
});
