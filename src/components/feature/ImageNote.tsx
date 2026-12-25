/** Marks an AI-generated picture, so nobody takes it for a STEMForge lab or student. */
export default function ImageNote({ className = 'bottom-3 right-3' }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute z-10 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium leading-none text-white ${className}`}
    >
      Illustrative image
    </span>
  );
}
