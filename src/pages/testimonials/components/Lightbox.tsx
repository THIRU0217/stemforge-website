import { useEffect, useRef } from 'react';

export interface Slide {
  src: string;
  title: string;
  detail?: string;
}

interface Props {
  slides: Slide[];
  /** The slide showing, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

/** A full-screen photo viewer built on <dialog>, which keeps focus inside and closes on Escape. */
export default function Lightbox({ slides, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const slide = open ? slides[index] : null;
  const step = (by: number) => open && onChange((index + by + slides.length) % slides.length);

  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const control = 'flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-spark hover:text-spark';

  return (
    <dialog
      ref={ref}
      className="on-dark m-auto w-[min(1100px,94vw)] max-w-none rounded-card bg-ink p-3 text-white backdrop:bg-ink/85 sm:p-5"
      aria-label={slide?.title}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
    >
      {slide && (
        <figure>
          <img src={slide.src} alt={slide.title} className="mx-auto max-h-[64vh] w-auto rounded-2xl" />
          <figcaption className="mt-4 text-center">
            <p className="font-semibold">{slide.title}</p>
            {slide.detail && <p className="mx-auto mt-1 max-w-[65ch] text-sm text-mist">{slide.detail}</p>}
          </figcaption>
          <div className="mt-4 flex justify-center gap-3">
            <button type="button" className={control} aria-label="Previous" onClick={() => step(-1)}>
              <i className="ri-arrow-left-line text-xl" aria-hidden="true"></i>
            </button>
            <button type="button" className={control} aria-label="Close" onClick={() => onChange(null)}>
              <i className="ri-close-line text-xl" aria-hidden="true"></i>
            </button>
            <button type="button" className={control} aria-label="Next" onClick={() => step(1)}>
              <i className="ri-arrow-right-line text-xl" aria-hidden="true"></i>
            </button>
          </div>
        </figure>
      )}
    </dialog>
  );
}
