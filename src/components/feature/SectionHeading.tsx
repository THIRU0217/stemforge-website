import type { ReactNode } from 'react';
import Mark from './Mark';

interface Props {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  onDark?: boolean;
}

export default function SectionHeading({ title, eyebrow, lead, onDark = false }: Props) {
  return (
    <div className="mb-12 lg:mb-16">
      {eyebrow && (
        <p className={`eyebrow ${onDark ? '!text-spark' : ''}`}>
          <Mark onDark={onDark} />
          {eyebrow}
        </p>
      )}
      <h2 className="h2 max-w-[24ch]">{title}</h2>
      {lead && <p className={`lead mt-4 ${onDark ? '!text-mist' : ''}`}>{lead}</p>}
    </div>
  );
}
