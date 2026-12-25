import RevealWords from '@/components/feature/RevealWords';
import PageHero from '@/components/feature/PageHero';
import background from '@/assets/ai/hero-integration.webp';
import Mark from '@/components/feature/Mark';
import { useState } from 'react';
import ImplementationGuideModal from './ImplementationGuideModal';

export default function IntegrationHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <PageHero image={background} abstract>
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium">
          <i className="ri-calendar-check-line text-base text-spark" aria-hidden="true"></i>
          Structured 12-Month Partnership Model
        </p>

        <h1 className="h1 mb-6 max-w-[26ch]">
          <RevealWords>
            Complete Academic Integration<br />
            <span className="text-spark">From Planning to Excellence</span>
          </RevealWords>
        </h1>

        <p className="mb-10 max-w-[60ch] text-base text-mist md:text-lg">
          A comprehensive roadmap for seamless STEAM integration with quarterly milestones, continuous support, and measurable outcomes
        </p>

        <a href="#integration" className="btn btn-spark">
          <i className="ri-map-2-line text-base" aria-hidden="true"></i>
          View 12-Month Roadmap
        </a>

        <ul className="mt-14 grid gap-x-6 gap-y-3 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: 'ri-calendar-line', text: 'Structured Timeline' },
            { icon: 'ri-team-line', text: 'Dedicated Support' },
            { icon: 'ri-line-chart-line', text: 'Measurable Outcomes' },
            { icon: 'ri-refresh-line', text: 'Continuous Improvement' }
          ].map((benefit) => (
            <li key={benefit.text} className="flex items-center gap-2.5 text-sm font-medium">
              <Mark onDark />
              {benefit.text}
            </li>
          ))}
        </ul>
      </PageHero>

      <ImplementationGuideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
