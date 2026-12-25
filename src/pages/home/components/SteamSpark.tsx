import { useEffect, useRef, useState } from 'react';
import { markShapes } from './markShapes';

// Same order as markShapes: S, T, E, A, M. `place` positions each card around the mark on large screens.
const disciplines = [
  { name: 'Science', text: 'experiment and observe', place: 'lg:col-start-2 lg:row-start-1 lg:justify-self-center lg:text-center' },
  { name: 'Technology', text: 'code and create', place: 'lg:col-start-3 lg:row-start-2 lg:self-end lg:justify-self-start' },
  { name: 'Engineering', text: 'design, build and test', place: 'lg:col-start-3 lg:row-start-3 lg:self-start lg:justify-self-start' },
  { name: 'Arts', text: 'imagine and express', place: 'lg:col-start-2 lg:row-start-4 lg:justify-self-center lg:text-center' },
  { name: 'Mathematics', text: 'measure and reason', place: 'lg:col-start-1 lg:row-start-2 lg:row-span-2 lg:self-center lg:justify-self-end' },
];

const ALL = disciplines.map((_, i) => i);

/**
 * Signature experience 2. Shapes light up one by one as the diagram scrolls into view, or on
 * hover, tap and keyboard focus. A lit shape stays lit, so nothing read once disappears again.
 */
export default function SteamSpark() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<number[]>([]);
  // Visitors who turn motion off see the finished diagram.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setLit(ALL);
  }, []);
  const [active, setActive] = useState<number | null>(null);

  const light = (...indexes: number[]) =>
    setLit((now) => (indexes.every((i) => now.includes(i)) ? now : [...new Set([...now, ...indexes])]));

  const select = (i: number) => {
    light(i);
    setActive(i);
  };

  useEffect(() => {
    const onScroll = () => {
      const box = diagramRef.current?.getBoundingClientRect();
      if (!box) return;
      // From "diagram a quarter of the way up the screen" to "whole diagram in view".
      const start = window.innerHeight * 0.75;
      const end = Math.max(80, window.innerHeight - box.height);
      const progress = (start - box.top) / Math.max(1, start - end);
      if (progress <= 0) return;
      light(...ALL.slice(0, Math.min(ALL.length, Math.floor(progress * ALL.length) + 1)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const complete = lit.length === ALL.length;

  return (
    <section className="section relative z-10 -mt-11 rounded-t-panel bg-paper" aria-labelledby="steam-spark-title">
      <div className="wrap">
        <h2 id="steam-spark-title" className="h2 mb-10 text-center lg:mb-14">
          Five disciplines. One spark.
        </h2>

        <div
          ref={diagramRef}
          className="flex flex-col items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_min(440px,54vh)_minmax(0,1fr)] lg:items-center lg:gap-x-8 lg:gap-y-5"
          onPointerLeave={() => setActive(null)}
        >
          <svg
            viewBox="420 180 1160 1160"
            className="mb-4 w-full max-w-[300px] sm:max-w-[360px] lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mb-0 lg:max-w-none"
            aria-hidden="true"
          >
            <circle cx="1000" cy="760" r="578" className="fill-ink" />
            <circle
              cx="1000"
              cy="760"
              r="545"
              fill="none"
              strokeWidth="5"
              className={`stroke-spark transition-opacity duration-700 ${complete ? 'opacity-60' : 'opacity-0'}`}
            />
            {markShapes.map((shape, i) => {
              const on = lit.includes(i);
              return (
                <g
                  key={shape.letter}
                  data-shape={shape.letter}
                  data-lit={on}
                  className="cursor-pointer"
                  onPointerEnter={() => select(i)}
                  onClick={() => select(i)}
                >
                  <path
                    d={shape.d}
                    className={`transition-[fill] duration-500 ${on ? 'fill-spark' : 'fill-[#353B47]'}`}
                    stroke="#fff"
                    strokeWidth={active === i ? 10 : 0}
                  />
                  <text
                    x={shape.x}
                    y={shape.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="76"
                    fontWeight="600"
                    className={`font-display transition-[fill] duration-500 ${on ? 'fill-ink' : 'fill-mist'}`}
                  >
                    {shape.letter}
                  </text>
                </g>
              );
            })}
          </svg>

          <ul className="contents">
            {disciplines.map((item, i) => {
              const on = lit.includes(i);
              return (
                <li key={item.name} className={`w-full max-w-[360px] lg:max-w-[300px] ${item.place}`}>
                  <button
                    type="button"
                    onPointerEnter={() => select(i)}
                    onFocus={() => select(i)}
                    onBlur={() => setActive(null)}
                    onClick={() => select(i)}
                    className={`w-full rounded-2xl border bg-white px-5 py-3 text-[inherit] shadow-soft transition duration-500 lg:py-4 ${
                      active === i ? 'border-spark bg-spark-soft' : 'border-line'
                    } ${on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                  >
                    <strong className="block font-display text-lg font-medium">{item.name}:</strong>{' '}
                    <span className="text-slate">{item.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
