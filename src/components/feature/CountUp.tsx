import { useEffect, useRef } from 'react';
import { motionAllowed } from '@/utils/motion';

/** Counts a figure such as "5,000+" up from zero the first time it is seen. Ends on the exact text. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parts = value.match(/^(\d[\d,]*)(\D*)$/);
    if (!el || !parts || !motionAllowed()) return;
    const end = Number(parts[1].replace(/,/g, ''));
    const grouped = parts[1].includes(',');
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const begun = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - begun) / 1200);
        const n = Math.round(end * (1 - (1 - k) ** 3));
        el.textContent = k === 1 ? value : `${grouped ? n.toLocaleString('en-US') : n}${parts[2]}`;
        if (k < 1) frame = requestAnimationFrame(tick);
      };
      tick(begun);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
