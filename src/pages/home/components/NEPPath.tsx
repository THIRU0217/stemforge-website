import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motionAllowed } from '@/utils/motion';

/**
 * Signature experience 7: a path that links the three pillars and draws itself as the visitor
 * scrolls. It runs across the top of the cards from tablet width, and down their side on phones.
 */
export default function NEPPath<T>({ items, card }: { items: T[]; card: (item: T, reached: boolean) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const stacked = window.innerWidth < 768;
      // Complete once the row is near the middle of the screen (or, stacked, once mostly read).
      const travel = stacked ? height * 0.8 : window.innerHeight * 0.45;
      setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.85 - top) / travel)));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const reached = (i: number) => progress >= [0.02, 0.5, 0.98][i];
  const node = (i: number) =>
    `block h-5 w-5 rounded-full border-4 transition-colors duration-300 ${reached(i) ? 'border-ink bg-spark' : 'border-line bg-white'}`;

  return (
    <div ref={ref} data-progress={progress.toFixed(2)}>
      <div className="relative mb-4 hidden h-14 md:block" aria-hidden="true">
        <svg
          viewBox="0 0 200 56"
          preserveAspectRatio="none"
          fill="none"
          className="absolute left-[calc((100%-40px)/6)] top-0 h-14 w-[calc((100%-40px)*2/3+40px)]"
        >
          <path d="M0 28C33 2 67 2 100 28S167 54 200 28" stroke="#E6E7EA" strokeWidth="4" vectorEffect="non-scaling-stroke" />
          <path
            d="M0 28C33 2 67 2 100 28S167 54 200 28"
            stroke="#FFC502"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
            style={{ clipPath: `inset(-10px ${(1 - progress) * 100}% -10px 0)` }}
          />
        </svg>
        <div className="relative grid h-full grid-cols-3 items-center justify-items-center gap-5">
          {items.map((_, i) => (
            <span key={i} className={node(i)} />
          ))}
        </div>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} className="relative flex pl-10 md:pl-0">
            <span className={`absolute left-0 top-10 md:hidden ${node(i)}`} aria-hidden="true" />
            {i < items.length - 1 && (
              <span className="absolute -bottom-[60px] left-2 top-[60px] w-1 bg-line md:hidden" aria-hidden="true">
                <span
                  className="block h-full w-full origin-top bg-spark"
                  style={{ transform: `scaleY(${Math.min(1, Math.max(0, progress * 2 - i))})` }}
                />
              </span>
            )}
            {card(item, reached(i))}
          </li>
        ))}
      </ul>
    </div>
  );
}
