import { Link } from 'react-router-dom';
import map from '../../../seo/keywords.json';

/**
 * Every keyword in seo/keywords.json, as a link to the page or section that covers it.
 * While a target is on hold the link goes to its stand-in, and moves by itself when the hold is removed.
 */
const groups: { heading: string; ids: number[] }[] = [
  { heading: 'Lab setup', ids: [5, 6, 7, 8, 9, 10, 15, 16] },
  { heading: 'Composite Skill Lab', ids: [1, 2, 3, 4] },
  { heading: 'Curriculum', ids: [18, 19, 20, 21, 22, 23] },
  { heading: 'Teacher training', ids: [24, 25, 26] },
  { heading: 'School workshops', ids: [27, 28, 29, 30, 31] },
  { heading: 'College and corporate', ids: [32, 33, 34, 35] },
  { heading: 'Locations', ids: [11, 12, 13, 17] },
  { heading: 'STEMForge', ids: [14, 36, 37] },
];

const holds = map.holds as Record<string, { use: string }>;

function linkFor(id: number) {
  const entry = map.keywords.find((k) => k.id === id)!;
  const label = entry.keyword.charAt(0).toUpperCase() + entry.keyword.slice(1);
  return { label, to: holds[entry.link]?.use ?? entry.link };
}

export default function FooterKeywords() {
  return (
    <nav aria-label="Explore by topic" className="mb-10 border-t border-white/10 pt-10">
      <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-mist">Explore by topic</p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.heading}>
            <h3 className="mb-3 text-sm font-medium text-white">{group.heading}</h3>
            <ul className="space-y-2">
              {group.ids.map((id) => {
                const link = linkFor(id);
                return (
                  <li key={id}>
                    <Link to={link.to} data-footer-kw={id} className="inline-block text-xs leading-relaxed text-mist transition-colors hover:text-spark">
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
