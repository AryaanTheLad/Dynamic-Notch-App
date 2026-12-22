import { useSyncExternalStore } from 'react';

/** The pages inside the notch at the top of the site. */
export type NotchTab = 'music' | 'files' | 'timer' | 'colour' | 'buy';

type NotchState = {
  /** `null` means nobody has touched it yet, so the page decides (open on the home page). */
  open: boolean | null;
  tab: NotchTab;
};

const INITIAL: NotchState = { open: null, tab: 'music' };

let state = INITIAL;
const listeners = new Set<() => void>();

export function setNotch(next: Partial<NotchState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

/** Used by "Look up" buttons further down the page. */
export function openNotch(tab: NotchTab) {
  setNotch({ open: true, tab });
}

export function useNotch() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => INITIAL,
  );
}
