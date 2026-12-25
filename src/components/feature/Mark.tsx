import markInk from '@/assets/brand/stemforge-mark-ink.svg';
import markYellow from '@/assets/brand/stemforge-mark-yellow.svg';

/** The logo mark at bullet size, for ticks, lists and eyebrows. Decorative. */
export default function Mark({ onDark = false, className = 'h-3.5 w-3.5' }: { onDark?: boolean; className?: string }) {
  return (
    <img
      src={onDark ? markYellow : markInk}
      alt=""
      width={14}
      height={16}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
