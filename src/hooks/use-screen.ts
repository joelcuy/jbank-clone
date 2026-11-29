import { useCallback, useRef, useSyncExternalStore } from 'react';

export type Screen = 'configure' | 'preview';

const PREVIEW_HASH = '#/preview';

function subscribe(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const getScreen = (): Screen => (window.location.hash === PREVIEW_HASH ? 'preview' : 'configure');

/**
 * Which of the two screens is showing, kept in the URL hash so the browser's
 * back button and a refresh both behave.
 *
 * @returns The current screen and the two navigations between them.
 */
export function useScreen() {
  const screen = useSyncExternalStore(subscribe, getScreen);
  // Whether this tab has a Configure entry to go back to (false when the page was opened on #/preview).
  const hasConfigureEntry = useRef(false);

  /** Shows the Details screen. */
  const openPreview = useCallback(() => {
    hasConfigureEntry.current = true;
    window.location.hash = PREVIEW_HASH;
  }, []);

  /** Returns to the Configure screen, through history when there is an entry to return to. */
  const closePreview = useCallback(() => {
    if (hasConfigureEntry.current) {
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }, []);

  return { screen, openPreview, closePreview };
}
