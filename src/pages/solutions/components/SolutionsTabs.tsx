import { useEffect, useState } from 'react';

const tabs = [
  { name: 'STEAM Lab', href: '#stem-lab', icon: 'ri-flask-line' },
  { name: 'AI & Robotics', href: '#ai-robotics', icon: 'ri-robot-2-line' },
  { name: 'Workshops', href: '#workshops', icon: 'ri-lightbulb-line' },
];

/** Anchor tabs that stay under the navbar and mark the section being read. */
export default function SolutionsTabs() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const line = 180;
      const hit = tabs.find((tab) => {
        const box = document.querySelector(tab.href)?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      });
      setCurrent(hit?.href ?? '');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="sticky top-20 z-40 border-b border-line bg-white" aria-label="Solutions">
      <ul className="wrap flex justify-center gap-2 py-2">
        {tabs.map((tab) => (
          <li key={tab.href}>
            <a
              href={tab.href}
              aria-current={current === tab.href ? 'location' : undefined}
              className="flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors hover:bg-spark-soft aria-[current]:bg-spark sm:px-5"
            >
              <i className={`${tab.icon} hidden text-base sm:inline`} aria-hidden="true"></i>
              {tab.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
