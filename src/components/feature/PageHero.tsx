import type { ReactNode } from 'react';
import { useParallax } from '@/utils/useParallax';
import ImageNote from '@/components/feature/ImageNote';
import markYellow from '@/assets/brand/stemforge-mark-yellow.svg';

interface Props {
  children: ReactNode;
  /** AI-generated background picture. */
  image: string;
  /** Abstract artwork: shown in grey, with the mark over it, so only brand colours appear. */
  abstract?: boolean;
}

/** The dark opening of an inner page, matching the Home hero. The navbar sits over it. */
export default function PageHero({ children, image, abstract = false }: Props) {
  const pictureRef = useParallax<HTMLImageElement>(0.15);
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <img
        ref={pictureRef}
        src={image}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover ${abstract ? 'opacity-30 grayscale' : ''}`}
      />
      {/* Keeps the headline readable: solid ink behind the text, clearing to the right. */}
      <div className="absolute inset-0 bg-ink/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/20" />
      {abstract && (
        <img
          src={markYellow}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-[30%] top-[10%] w-[85%] max-w-[720px] opacity-[0.09] lg:-right-[10%] lg:w-[50%]"
        />
      )}
      <ImageNote className="bottom-14 right-4" />
      <div className="wrap relative pb-24 pt-36 lg:pb-32 lg:pt-48">{children}</div>
    </section>
  );
}
