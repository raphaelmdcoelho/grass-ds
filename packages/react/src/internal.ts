import { useCallback, type Ref } from 'react';

export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(' ');

/**
 * `autoFocus` in React only calls `.focus()` on mount, which does nothing inside a closed `<dialog>`;
 * the dialog's native focus step looks for the `autofocus` attribute. This ref callback writes it,
 * then hands the node to the consumer's own `ref`.
 */
export const useNativeAutofocus = <T extends Element>(
  autoFocus: boolean | undefined,
  ref: Ref<T> | undefined,
) =>
  useCallback(
    (node: T | null): void => {
      if (node && autoFocus) node.setAttribute('autofocus', '');
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [autoFocus, ref],
  );
