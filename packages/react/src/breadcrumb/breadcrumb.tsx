import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import { cx } from '../internal.js';

export type BreadcrumbProps = ComponentPropsWithRef<'nav'>;

/**
 * Breadcrumb: renders `<nav class="gr-breadcrumb">`, the markup contract of @grass-ds/css. Give it an
 * accessible name (`aria-label="Breadcrumb"`). Its parts are `Breadcrumb.List`, `Breadcrumb.Item` and
 * `Breadcrumb.Link`; mark the last link `aria-current="page"`. The separator is drawn by the style layer.
 */
export function Breadcrumb({ className, ...rest }: BreadcrumbProps) {
  return <nav {...rest} className={cx('gr-breadcrumb', className)} />;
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
    return <Tag {...rest} className={cx(`gr-breadcrumb__${name}`, className)} />;
  };

Breadcrumb.List = part('list', 'ol');
Breadcrumb.Item = part('item', 'li');
Breadcrumb.Link = part('link', 'a');
