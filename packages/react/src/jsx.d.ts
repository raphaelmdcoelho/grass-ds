import type { DetailedHTMLProps, HTMLAttributes } from 'react';

// The two composites are custom elements (ADR 0004); React 19 passes props through to them.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'gr-card': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
      'gr-dialog': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
