import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motionAllowed } from '@/utils/motion';

/**
 * Fades blocks up as they scroll into view. Only blocks that start below the fold are touched, and
 * only after the script has run, so nothing can stay hidden if it fails.
 */
export default function Reveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!motionAllowed()) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const el = target as HTMLElement;
        const delay = Math.min(order++, 3) * 80;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('reveal-in');
        timers.push(
          window.setTimeout(() => {
            el.classList.remove('reveal', 'reveal-in');
            el.style.transitionDelay = '';
          }, delay + 650),
        );
      }
    });
    const blocks = [...document.querySelectorAll<HTMLElement>('section .wrap > *')].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    blocks.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      blocks.forEach((el) => el.classList.remove('reveal', 'reveal-in'));
    };
  }, [pathname]);

  return null;
}
