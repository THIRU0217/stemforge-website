import { useRef, useState } from 'react';
import Lightbox from '@/pages/testimonials/components/Lightbox';
import { PROGRAM, photoUrl, schools } from './SchoolProgram';

/**
 * The schools as one featured carousel: the current photograph fills a card,
 * and a blurred copy of it fills the band behind. It moves only when the visitor moves it.
 */
export default function SchoolStage() {
  const [schoolIndex, setSchoolIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const school = schools[schoolIndex];
  const { photos } = school;
  const current = photos[index];
  const url = (file: string) => photoUrl(school.id, file);
  const step = (by: number) => setIndex((index + by + photos.length) % photos.length);

  const choose = (i: number) => {
    setSchoolIndex(i);
    setIndex(0);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const moved = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) > 45) step(moved < 0 ? 1 : -1);
  };

  const arrow = (by: number) => (
    <button
      type="button"
      aria-label={`${by < 0 ? 'Previous' : 'Next'} photo, ${school.name}`}
      onClick={() => step(by)}
      className="btn-round !border-transparent shadow-float"
    >
      <i className={by < 0 ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} aria-hidden="true"></i>
    </button>
  );

  return (
    <div className="on-dark relative isolate overflow-hidden bg-ink py-12 lg:py-20">
      <img
        src={url(`${current.file}-sm`)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-45 blur-2xl"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/70" />

      <div className="wrap">
        <div className="mb-8 flex flex-wrap justify-center gap-2 lg:mb-10">
          {schools.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === schoolIndex}
              onClick={() => choose(i)}
              className={`btn !min-h-[44px] !px-5 !py-2 ${i === schoolIndex ? 'btn-white' : '!border-white/30 text-white hover:!border-white'}`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-8">
          <div className="hidden lg:block">{arrow(-1)}</div>

          <div className="w-full max-w-[860px] rounded-tile bg-white p-3 text-ink shadow-float lg:p-4">
            <button
              type="button"
              onClick={() => setOpen(index)}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={onTouchEnd}
              aria-label={`Open photo: ${current.alt}`}
              className="group block w-full overflow-hidden rounded-card bg-cloud focus-visible:!outline-ink"
            >
              <img
                key={`${school.id}-${current.file}`}
                src={url(`${current.file}-sm`)}
                srcSet={`${url(`${current.file}-sm`)} 800w, ${url(current.file)} ${current.width}w`}
                sizes="(min-width: 1024px) 830px, 100vw"
                alt={current.alt}
                width={current.width}
                height={current.height}
                loading="lazy"
                className={`aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none sm:aspect-[16/10] ${current.crop ?? ''}`}
              />
            </button>

            <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-2 pt-5 lg:px-3">
              <div>
                <p className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
                  <span className="rounded-full bg-spark-soft px-3 py-1.5">{PROGRAM}</span>
                  <span className="rounded-full border border-line px-3 py-1.5">{school.place}</span>
                </p>
                <h3 className="text-xl font-normal md:text-2xl">{school.name}</h3>
              </div>
              <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                <div className="lg:hidden">{arrow(-1)}</div>
                <p className="text-sm tabular-nums text-slate" aria-live="polite">
                  {index + 1} / {photos.length}
                </p>
                <div className="lg:hidden">{arrow(1)}</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">{arrow(1)}</div>
        </div>
      </div>

      <Lightbox
        slides={photos.map(({ file }) => ({ src: url(file), title: `${school.name}, ${school.place}`, detail: PROGRAM }))}
        index={open}
        onChange={(i) => {
          setOpen(i);
          if (i !== null) setIndex(i);
        }}
      />
    </div>
  );
}
