import { useEffect, useRef, useState } from 'react';
import Mark from './Mark';
import Lightbox from '@/pages/testimonials/components/Lightbox';
import { PROGRAM, photoUrl, schools, type School } from './SchoolProgram';

/** Pixels per second: slow enough to look at each photograph as it passes. */
const SPEED = 45;
/** The set is laid out three times, so the strip has no end even on a very wide screen. */
const COPIES = [0, 1, 2];

/**
 * One school's photographs as a continuously moving strip. It can also be moved by hand with the
 * arrows, by dragging or swiping, or sideways on a trackpad. It waits while it is being held,
 * while the keyboard is in it and while a photograph is open.
 *
 * It moves even when the device asks for reduced motion: that was asked for this section. It is
 * driven from script, so the site-wide reduced-motion rule does not stop it.
 */
function Strip({ school, direction }: { school: School; direction: 1 | -1 }) {
  const { photos } = school;
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const moved = useRef(0); // how far the strip has travelled to the left
  const glide = useRef(0); // distance still to cover after an arrow is clicked
  const held = useRef<{ x: number; travelled: number } | null>(null);
  const focused = useRef(false);
  const dragged = useRef(false);
  const opened = useRef(false);
  opened.current = open !== null;
  const url = (file: string) => photoUrl(school.id, file);

  const place = () => {
    const list = track.current!;
    const set = list.scrollWidth / COPIES.length;
    if (!set) return;
    moved.current = ((moved.current % set) + set) % set;
    list.style.transform = `translate3d(${-moved.current}px, 0, 0)`;
  };

  useEffect(() => {
    const box = view.current!;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const seconds = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      if (!held.current && !focused.current && !opened.current) moved.current += direction * SPEED * seconds;
      const part = Math.abs(glide.current) < 0.5 ? glide.current : glide.current * Math.min(1, seconds * 8);
      glide.current -= part;
      moved.current += part;
      place();
      frame = requestAnimationFrame(tick);
    };

    // Runs only while the strip is near the screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (!entry.isIntersecting) return;
        setSeen(true);
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: '100px' },
    );
    observer.observe(box);

    // A sideways trackpad or wheel gesture moves the strip instead of the page.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      moved.current += e.deltaX;
    };
    box.addEventListener('wheel', wheel, { passive: false });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      box.removeEventListener('wheel', wheel);
    };
  }, [direction]);

  const release = () => (held.current = null);

  const arrow = (by: 1 | -1) => (
    <button
      type="button"
      aria-label={`${by < 0 ? 'Previous' : 'Next'} photo, ${school.name}`}
      onClick={() => (glide.current += by * (track.current!.firstElementChild as HTMLElement).offsetWidth)}
      className="btn-round !h-10 !w-10"
    >
      <i className={by < 0 ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} aria-hidden="true"></i>
    </button>
  );

  return (
    <div className="mt-8 first-of-type:mt-6">
      <div className="wrap flex items-center justify-between gap-4">
        <h3 className="flex items-start gap-2.5">
          <Mark className="mt-1 h-3.5 w-3.5 shrink-0" />
          <span>
            <span className="block text-base font-medium">{school.name}</span>
            <span className="block text-sm font-normal text-slate">{school.place}</span>
          </span>
        </h3>
        <div className="flex shrink-0 gap-2">
          {arrow(-1)}
          {arrow(1)}
        </div>
      </div>

      <div
        ref={view}
        className="mt-4 cursor-grab touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] active:cursor-grabbing"
        onPointerDown={(e) => {
          dragged.current = false;
          if (e.button !== 0) return;
          held.current = { x: e.clientX, travelled: 0 };
          glide.current = 0;
        }}
        onPointerMove={(e) => {
          const hold = held.current;
          if (!hold) return;
          if (e.buttons === 0) return void release();
          const by = e.clientX - hold.x;
          hold.x = e.clientX;
          hold.travelled += Math.abs(by);
          moved.current -= by;
          if (hold.travelled > 8 && !dragged.current) {
            dragged.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          place();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        onClickCapture={(e) => {
          // The click that ends a drag must not also open the photograph.
          if (!dragged.current) return;
          e.preventDefault();
          e.stopPropagation();
          dragged.current = false;
        }}
        onFocus={(e) => {
          if (!e.target.matches(':focus-visible')) return;
          focused.current = true;
          // Bring the photograph the keyboard has reached into view.
          e.currentTarget.scrollLeft = 0;
          moved.current = (e.target.closest('li') as HTMLElement).offsetLeft - 24;
          place();
        }}
        onBlur={() => (focused.current = false)}
      >
        <ul ref={track} className="flex w-max">
          {COPIES.map((copy) =>
            photos.map(({ file, width, height, alt, crop = '' }, i) => (
              // The space is inside each item, so the three copies are exactly the same length.
              <li key={`${copy}-${file}`} aria-hidden={copy > 0} className="w-[256px] shrink-0 pr-4 sm:w-[336px] sm:pr-5">
                <button
                  type="button"
                  tabIndex={copy > 0 ? -1 : 0}
                  onClick={() => setOpen(i)}
                  aria-label={`Open photo: ${alt}`}
                  className="group block w-full overflow-hidden rounded-card border border-line bg-cloud shadow-soft focus-visible:!-outline-offset-4"
                >
                  <img
                    src={url(`${file}-sm`)}
                    alt={copy > 0 ? '' : alt}
                    width={width}
                    height={height}
                    draggable={false}
                    loading={seen ? 'eager' : 'lazy'}
                    className={`aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105 ${crop}`}
                  />
                </button>
              </li>
            )),
          )}
        </ul>
      </div>

      <Lightbox
        slides={photos.map(({ file }) => ({ src: url(file), title: `${school.name}, ${school.place}`, detail: PROGRAM }))}
        index={open}
        onChange={setOpen}
      />
    </div>
  );
}

/** Both schools, moving in opposite directions. Show recognisable children only with written parental consent. */
export default function SchoolStage() {
  return (
    <div id="school-photos" className="overflow-hidden border-t border-line bg-paper py-14 lg:py-20">
      <div className="wrap">
        <p className="eyebrow">
          <Mark />
          {PROGRAM}
        </p>
      </div>
      {schools.map((school, i) => (
        <Strip key={school.id} school={school} direction={i % 2 ? -1 : 1} />
      ))}
    </div>
  );
}
