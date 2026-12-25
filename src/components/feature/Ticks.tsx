import Mark from './Mark';

/** A list with the logo mark as its bullet. */
export default function Ticks({ items, onDark = false, className = '' }: { items: string[]; onDark?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Mark onDark={onDark} className="mt-[0.35em] h-3.5 w-3.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
