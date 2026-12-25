import { useEffect, useRef, useState } from 'react';
import poster from '@/assets/photos/rover-poster.webp';
import { canRunLiveScene } from '@/utils/motion';
import type { RoverScene } from './roverScene';

const MODEL_URL = `${__BASE_PATH__.replace(/\/$/, '')}/models/turtlebot3/rover.bin`;

/**
 * The technologies already listed in this section, each tied to the part that shows it.
 * `at` is where the part sits in the assembled picture and `chip` where its label goes, both as
 * percentages of the 4:3 stage. `after` is the scroll progress at which the part has landed.
 */
const LABELS = [
  { name: '3D Printing', after: 0.18, at: [57, 70], chip: [98, 76] },
  { name: 'Robotics', after: 0.46, at: [33, 85], chip: [2, 86] },
  { name: 'Artificial Intelligence', after: 0.7, at: [53, 60], chip: [98, 46] },
  { name: 'IoT & Sensors', after: 0.92, at: [41, 16], chip: [2, 14] },
];

/** Space taken by the fixed navbar and the section tabs while the stage is pinned. */
const PINNED_TOP = 150;

/**
 * Signature experience 4. On capable screens the parts assemble as the visitor scrolls past.
 * Elsewhere, and until the model has arrived, the picture of the finished rover is shown.
 */
export default function BuildRover() {
  // Decided after the first draw, so the pre-written page and the browser start the same.
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(canRunLiveScene()), []);
  const [live, setLive] = useState(false);
  const [progress, setProgress] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !track || !stage || !box || !canvas) return;
    let scene: RoverScene | null = null;
    let cancelled = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!scene) return;
      const lead = 220; // parts start moving a little before the stage pins
      const travel = track.offsetHeight - stage.offsetHeight + lead;
      const next = Math.min(1, Math.max(0, (PINNED_TOP + lead - track.getBoundingClientRect().top) / travel));
      scene.setProgress(next);
      setProgress(Math.round(next * 100) / 100);
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    const resize = new ResizeObserver(() => scene?.resize(box.clientWidth, box.clientHeight));

    // Fetch three.js and the model only once the section is close.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import('./roverScene')
          .then(({ createRoverScene }) => createRoverScene(canvas, MODEL_URL))
          .then((created) => {
            if (cancelled) return created.dispose();
            scene = created;
            scene.resize(box.clientWidth, box.clientHeight);
            resize.observe(box);
            window.addEventListener('scroll', onScroll, { passive: true });
            update();
            setLive(true);
          })
          .catch(() => setLive(false));
      },
      { rootMargin: '800px' },
    );
    near.observe(track);

    return () => {
      cancelled = true;
      near.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      scene?.dispose();
    };
  }, [enabled]);

  const shown = (after: number) => !live || progress >= after;

  return (
    <div ref={trackRef} className={`mb-16 lg:mb-24 ${enabled ? 'h-[220vh]' : ''}`}>
      <div ref={stageRef} className={enabled ? 'sticky' : ''} style={enabled ? { top: PINNED_TOP } : undefined}>
        <figure className="mx-auto w-full" style={{ maxWidth: enabled ? 'min(820px, calc((100vh - 200px) * 4 / 3))' : 820 }}>
          <div className="relative">
          <div ref={boxRef} className="relative aspect-[4/3] w-full">
            <img
              src={poster}
              alt="3D model of a small wheeled robot with motors, circuit boards and a sensor on top"
              width={1200}
              height={900}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-contain ${live ? 'invisible' : ''}`}
            />
            {enabled && (
              <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full ${live ? '' : 'opacity-0'}`} />
            )}

            <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {LABELS.map((label) => (
                <line
                  key={label.name}
                  x1={label.chip[0] > 50 ? label.chip[0] - 14 : label.chip[0] + 14}
                  y1={label.chip[1]}
                  x2={label.at[0]}
                  y2={label.at[1]}
                  stroke="#FFC502"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                  className={`transition-opacity duration-300 ${shown(label.after) ? 'opacity-70' : 'opacity-0'}`}
                />
              ))}
            </svg>
          </div>
          {/* Over the picture from tablet width, under it on phones. */}
          <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:pointer-events-none sm:absolute sm:inset-0 sm:mt-0 sm:block">
            {LABELS.map((label) => (
              <li
                key={label.name}
                style={{ left: `${label.chip[0]}%`, top: `${label.chip[1]}%` }}
                className={`rounded-full bg-spark px-4 py-2 text-sm font-semibold text-ink transition-opacity duration-300 sm:absolute sm:-translate-y-1/2 sm:whitespace-nowrap ${
                  label.chip[0] > 50 ? 'sm:-translate-x-full' : ''
                } ${shown(label.after) ? 'opacity-100' : 'opacity-25'}`}
              >
                {label.name}
              </li>
            ))}
          </ul>
          </div>

          <figcaption className="mt-4 text-center text-xs text-mist">Illustrative 3D model</figcaption>
        </figure>
      </div>
    </div>
  );
}
