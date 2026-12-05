import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls the viewport back to the top whenever the route changes,
 * so navigating between pages never leaves the user mid-scroll.
 * If the URL has a hash (e.g. /services#photography), scrolls to that
 * element instead once it has mounted after the page transition.
 */
export function useScrollToTop(): void {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    let attempts = 0;
    let timer: number | undefined;
    const tryScroll = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts++ < 20) {
        timer = window.setTimeout(tryScroll, 50);
      }
    };
    tryScroll();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);
}
