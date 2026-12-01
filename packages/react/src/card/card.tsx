import { createElement, type ComponentPropsWithRef, type ElementType, type ReactNode } from 'react';
import { cx } from '../internal.js';

export type GrCardVariant = 'outlined' | 'elevated';

export interface CardProps extends Omit<ComponentPropsWithRef<'div'>, 'ref'> {
  ref?: React.Ref<HTMLElement>;
  /** Visual variant, rendered as `data-variant`. */
  variant?: GrCardVariant;
}

/**
 * Card, a composite: renders `<gr-card class="gr-card">`, the markup contract of @grass-ds/css. It has
 * no role. Give it one only together with an accessible name (`role="article" aria-labelledby`).
 * Its parts are `Card.Header`, `Card.Title`, `Card.Actions`, `Card.Media`, `Card.Body` and `Card.Footer`.
 */
export function Card({ variant = 'outlined', className, ...rest }: CardProps) {
  return createElement('gr-card', {
    ...rest,
    class: cx('gr-card', className),
    'data-variant': variant,
  });
}

interface PartProps {
  /** The element to render; the heading level and landmarks are yours to choose. */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  [prop: string]: unknown;
}

const part = (name: string, defaultTag: ElementType) =>
  function Part({ as: Tag = defaultTag, className, ...rest }: PartProps) {
    return <Tag {...rest} className={cx(`gr-card__${name}`, className)} />;
  };

Card.Header = part('header', 'div');
Card.Title = part('title', 'h3');
Card.Actions = part('actions', 'div');
Card.Media = part('media', 'div');
Card.Body = part('body', 'div');
Card.Footer = part('footer', 'div');
