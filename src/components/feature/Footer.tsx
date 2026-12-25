import { useNavigate } from 'react-router-dom';
import logoStacked from '@/assets/brand/stemforge-stacked-on-dark.svg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    e.preventDefault();
    if (sectionId) {
      if (window.location.pathname === path) {
        const el = document.getElementById(sectionId);
        if (el) {
          const offset = 80; // Account for fixed navbar
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      } else {
        sessionStorage.setItem('scrollToSection', sectionId);
        navigate(path);
      }
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const solutionsLinks = [
    { label: 'STEAM Lab Setup', path: '/solutions', sectionId: 'stem-lab' },
    { label: 'AI & Robotics Lab', path: '/solutions', sectionId: 'ai-robotics' },
    { label: 'Academic Integration', path: '/academic-integration' },
    { label: 'Innovation Workshops', path: '/solutions', sectionId: 'workshops' },
  ];

  const companyLinks = [
    { label: 'About Us', path: '/', sectionId: 'about' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Academic Integration', path: '/academic-integration' },
    { label: 'Contact Us', path: '/', sectionId: 'contact' },
  ];

  const trustBadges = [
    {
      icon: 'ri-shield-check-fill',
      title: 'Quality Assured',
      subtitle: 'ISO 9001:2015',
    },
    {
      icon: 'ri-award-fill',
      title: 'STEM Certified',
      subtitle: 'Govt. Recognised',
    },
    {
      icon: 'ri-verified-badge-fill',
      title: 'NEP 2020 Aligned',
      subtitle: 'Ministry Approved',
    },
    {
      icon: 'ri-lock-fill',
      title: 'Data Secure',
      subtitle: 'SSL Encrypted',
    },
  ];

  return (
    <footer className="on-dark relative overflow-hidden rounded-t-panel bg-ink text-white">
      <div className="wrap py-16 lg:py-24">
        <div className="mb-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-5">
            <img
              src={logoStacked}
              alt="STEMForge Tech Labs"
              width={220}
              height={240}
              loading="lazy"
              className="mb-6 h-auto w-[200px] lg:w-[220px]"
            />
            <p className="mb-8 max-w-[44ch] text-sm text-mist">
              Transforming schools into STEAM innovation hubs and preparing students for tech-driven careers aligned with industry needs.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'ri-linkedin-fill', href: 'https://linkedin.com/company/stemforge-tech-labs', label: 'LinkedIn' },
                { icon: 'ri-threads-fill', href: 'https://www.threads.com/@stemforgeofficial', label: 'Threads' },
                { icon: 'ri-instagram-line', href: 'https://www.instagram.com/stemforgeofficial?igsh=MWlhbzU2djFycW9oaw%3D%3D&utm_source=qr', label: 'Instagram' },
                { icon: 'ri-youtube-fill', href: 'https://www.youtube.com/@stemforgetechlabs', label: 'YouTube' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-spark hover:bg-spark hover:text-ink"
                >
                  <i className={`${social.icon} text-xl`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          {[
            { heading: 'Solutions', links: solutionsLinks, span: 'lg:col-span-2' },
            { heading: 'Company', links: companyLinks, span: 'lg:col-span-2' },
          ].map((column) => (
            <div key={column.heading} className={column.span}>
              <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-mist">{column.heading}</h3>
              <ul className="space-y-3">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.sectionId ? `${item.path}#${item.sectionId}` : item.path}
                      onClick={(e) => handleNavClick(e, item.path, item.sectionId)}
                      className="inline-block text-sm text-white transition-colors hover:text-spark"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-mist">Get Started</h3>
            <div className="space-y-4">
              <a href="mailto:info@stemforgetechlabs.in" className="block break-words text-sm text-spark hover:underline">
                info@stemforgetechlabs.in
              </a>
              <p className="text-sm text-mist">Puducherry, India</p>
            </div>
          </div>
        </div>

        {/* Trust & Certification Badges */}
        <div className="mb-10 border-t border-white/10 pt-10">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.14em] text-mist">
            Trusted, Certified &amp; Recognised
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <div key={badge.title} className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-4">
                <i className={`${badge.icon} text-2xl text-spark`} aria-hidden="true"></i>
                <div>
                  <p className="text-sm font-semibold leading-tight">{badge.title}</p>
                  <p className="mt-0.5 text-xs leading-tight text-mist">{badge.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-mist sm:flex-row">
            <p>© {currentYear} STEMForge Tech Labs. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="whitespace-nowrap transition-colors hover:text-white">Privacy Policy</a>
              <span aria-hidden="true">|</span>
              <a href="#" className="whitespace-nowrap transition-colors hover:text-white">Terms of Service</a>
              <span aria-hidden="true">|</span>
              <a href="#" className="whitespace-nowrap transition-colors hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
