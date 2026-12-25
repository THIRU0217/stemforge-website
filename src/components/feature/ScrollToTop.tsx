import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** New pages start at the top; an address ending in #section goes to that section. */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const firstPage = useRef(true);

  useEffect(() => {
    const arriving = firstPage.current;
    firstPage.current = false;
    if (!hash) {
      // The first page is already at the top, or where the browser restored it.
      if (!arriving) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Once now, and once after late pictures have settled.
    const go = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'auto' });
    const timers = [window.setTimeout(go, 0), window.setTimeout(go, 500)];
    return () => timers.forEach(clearTimeout);
  }, [pathname, hash, key]);

  return null;
}
