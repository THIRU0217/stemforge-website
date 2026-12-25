import { useEffect, useRef } from 'react';
import { motionAllowed } from './motion';

/** Lets a decoration near the top of a page drift more slowly than the text in front of it. */
export function useParallax<T extends HTMLElement>(factor = 0.15) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!motionAllowed()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (ref.current && window.scrollY < window.innerHeight * 1.6) ref.current.style.translate = `0 ${window.scrollY * factor}px`;
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [factor]);
  return ref;
}
