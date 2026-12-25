import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoOnDark from '@/assets/brand/stemforge-horizontal-on-dark.svg';
import logoOnLight from '@/assets/brand/stemforge-horizontal-on-light.svg';
import { scrollToSection } from '@/utils/scrollToSection';

const pageLinks = [
  { to: '/solutions', label: 'Solutions' },
  { to: '/academic-integration', label: 'Academic Integration' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/blog/', label: 'Blog' },
];
const HERO_PAGES = ['/', '/composite-skill-lab', ...pageLinks.map((link) => link.to)];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  // These pages open on a dark hero, so the navbar starts transparent with the light logo.
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const isCurrent = (to: string) => (to === '/blog/' ? path.startsWith('/blog') : path === to);
  const overHero = (HERO_PAGES.includes(path) || path.startsWith('/blog')) && !isScrolled && !isMobileMenuOpen;
  const ctaCls = overHero ? 'btn-white' : 'btn-ink';

  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (scrollToSection(id)) return;
    sessionStorage.setItem('scrollToSection', id);
    navigate('/');
  };

  const linkCls = `whitespace-nowrap font-display text-sm transition-colors ${
    overHero ? 'text-white hover:text-spark' : 'text-ink hover:text-amber-text'
  }`;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[1000] border-b transition-colors duration-300 ${
        overHero ? 'on-dark border-transparent bg-transparent' : 'border-line bg-white'
      }`}
    >
      <div className="wrap">
        <div className="flex h-20 items-center justify-between gap-4 lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="shrink-0 justify-self-start" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src={overHero ? logoOnDark : logoOnLight}
              alt="STEMForge Tech Labs"
              width={180}
              height={51}
              className="h-auto w-[150px] lg:w-[180px]"
            />
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-8">
            <a href="/#about" onClick={(e) => goToSection(e, 'about')} className={linkCls}>
              About
            </a>
            {pageLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={linkCls}
                aria-current={isCurrent(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="/#contact"
            onClick={(e) => goToSection(e, 'contact')}
            className={`btn ${ctaCls} hidden whitespace-nowrap !min-h-[44px] !px-6 !py-2 justify-self-end lg:inline-flex`}
          >
            <span className="hidden xl:inline">Schedule Consultation</span>
            <span className="xl:hidden">Consult</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${overHero ? 'text-white' : 'text-ink'}`}
          >
            <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`} aria-hidden="true"></i>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <div className="wrap flex flex-col py-4">
            <a href="/#about" onClick={(e) => goToSection(e, 'about')} className="border-b border-line py-3 font-medium">
              About
            </a>
            {pageLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className="border-b border-line py-3 font-medium"
                aria-current={isCurrent(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <a href="/#contact" onClick={(e) => goToSection(e, 'contact')} className="btn btn-spark mt-4 w-full">
              <i className="ri-calendar-check-line" aria-hidden="true"></i>
              Schedule Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
