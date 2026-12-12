import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GR_PAGINATION } from './pagination';

@Component({
  imports: [GR_PAGINATION],
  template: `
    <nav grPagination aria-label="Pagination" class="extra">
      <ul grPaginationList>
        <li grPaginationItem><a grPaginationLink href="?page=1" aria-current="page">1</a></li>
        <li grPaginationItem><span grPaginationEllipsis aria-hidden="true">…</span></li>
        <li grPaginationItem><a grPaginationLink aria-disabled="true">Next</a></li>
      </ul>
    </nav>
  `,
})
class Host {}

describe('GrPagination', () => {
  it('renders the nav, list, items, links and ellipsis of the markup contract', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const nav: HTMLElement = fixture.nativeElement.querySelector('nav');
    expect(nav.className).toContain('gr-pagination');
    expect(nav.classList.contains('extra')).toBe(true);
    expect(nav.querySelectorAll('ul.gr-pagination__list > li.gr-pagination__item')).toHaveLength(3);
    expect(nav.querySelector('a.gr-pagination__link[aria-current="page"]')).not.toBeNull();
    expect(nav.querySelector('a.gr-pagination__link[aria-disabled="true"]')).not.toBeNull();
    expect(nav.querySelector('span.gr-pagination__ellipsis')).not.toBeNull();
  });
});
