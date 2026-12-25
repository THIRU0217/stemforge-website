import { Link } from 'react-router-dom';
import Mark from '@/components/feature/Mark';
import markWhite from '@/assets/brand/stemforge-mark-white.svg';

const focusAreas = [
  { value: 'AI', label: 'Integrated Learning' },
  { value: 'IoT', label: 'Smart Solutions' },
  { value: 'K-12', label: 'Education Focus' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section relative bg-paper">
      <span id="about-us" className="absolute top-0" />
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <header className="lg:col-span-5">
            <p className="eyebrow">
              <Mark />
              About Us
            </p>
            <h2 className="h2 max-w-[14ch]">About STEMForge Tech Labs</h2>
          </header>

          <div className="lg:col-span-7">
            <p className="lead mb-6">
              STEMForge Tech Labs is a STEM education company in Puducherry. We do education technology research and development, focused on building scalable, future-ready STEAM learning ecosystems for schools and institutions. We integrate Artificial Intelligence, Robotics, IoT, Data Science, and emerging technologies into structured academic frameworks aligned with national education standards.
            </p>
            <p className="lead">
              Our model combines curriculum design, laboratory infrastructure, educator enablement, and outcome-based assessment to deliver measurable skill development. Expanding institutional partnerships, STEMForge Tech Labs is positioned to drive long-term impact in the K–12 and higher education skill development ecosystem.
            </p>

            <dl className="mt-10 grid grid-cols-3 border-t border-line">
              {focusAreas.map((area) => (
                <div key={area.value} className="flex flex-col pt-6 pr-3">
                  <dt className="order-2 text-sm text-slate">{area.label}</dt>
                  <dd className="order-1 font-display text-3xl font-normal md:text-4xl">{area.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Call to action */}
        <div className="relative mt-16 overflow-hidden rounded-card bg-spark p-8 md:p-12 lg:mt-24">
          <img
            src={markWhite}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -bottom-32 -right-20 w-60 md:-bottom-1/2 md:-right-10 md:w-80"
          />
          <div className="relative">
            <p className="mb-8 max-w-[28ch] font-display text-2xl font-normal leading-snug md:text-3xl">
              Ready to transform your institution with future-ready STEAM education?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn btn-ink">
                <i className="ri-calendar-line text-base" aria-hidden="true"></i>
                Schedule a Consultation
              </a>
              <Link to="/solutions" className="btn btn-outline">
                Explore Our Solutions
                <i className="ri-arrow-right-line text-base" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
