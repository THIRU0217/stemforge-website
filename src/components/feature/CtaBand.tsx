import type { ReactNode } from 'react';
import markWhite from '@/assets/brand/stemforge-mark-white.svg';

/** Yellow panel with a large, cropped, decorative mark. */
export default function CtaBand({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-card bg-spark px-6 py-10 text-center text-ink md:px-12 md:py-14 ${className}`}>
      <img
        src={markWhite}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-12 w-64 opacity-60 md:w-80"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
