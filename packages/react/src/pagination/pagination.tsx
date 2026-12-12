import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import { cx } from '../internal.js';

export type PaginationProps = ComponentPropsWithRef<'nav'>;

/**
 * Pagination: renders `<nav class="gr-pagination">`, the markup contract of @grass-ds/css. Give it an
 * accessible name (`aria-label="Pagination"`). Its parts are `Pagination.List`, `Pagination.Item`,
 * `Pagination.Link` and `Pagination.Ellipsis`; mark the current link `aria-current="page"` and an
 * unavailable Previous/Next `aria-disabled="true"` (without `href`).
 */
export function Pagination({ className, ...rest }: PaginationProps) {
  return <nav {...rest} className={cx('gr-pagination', className)} />;
}

interface PartProps {
  /** The element to render, for example a router's link component. */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  [prop: string]: unknown;
}

const part = (name: string, defaultTag: ElementType) =>
  function Part({ as: Tag = defaultTag, className, ...rest }: PartProps) {
    return <Tag {...rest} className={cx(`gr-pagination__${name}`, className)} />;
  };

Pagination.List = part('list', 'ul');
Pagination.Item = part('item', 'li');
Pagination.Link = part('link', 'a');
Pagination.Ellipsis = part('ellipsis', 'span');
