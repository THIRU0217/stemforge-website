import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '@/components/feature/SectionHeading';
import Ticks from '@/components/feature/Ticks';
export default function TwelveMonthRoadmap() {
  const quarters = [
    {
      quarter: 'Q1',
      title: 'Foundation & Setup',
      months: [
        {
          month: 'Month 1',
          activities: [
            'Infrastructure assessment and planning',
            'Lab construction and equipment installation',
            'Safety audit and compliance check'
          ]
        },
        {
          month: 'Month 2',
          activities: [
            'Teacher recruitment and initial training',
            'Curriculum mapping and customization',
            'LMS setup and configuration'
          ]
        },
        {
          month: 'Month 3',
          activities: [
            'Pilot classes with selected groups',
            'Equipment testing and calibration',
            'Parent orientation sessions'
          ]
        }
      ],
      deliverables: [
        'Fully functional STEAM lab',
        'Trained teaching staff',
        'Customized curriculum',
        'Safety certification'
      ],
      metric: null,
      metricLabel: null
    },
    {
      quarter: 'Q2',
      title: 'Launch & Engagement',
      months: [
        {
          month: 'Month 4',
          activities: [
            'Full-scale student onboarding',
            'Regular classes commence',
            'First parent-teacher meetings'
          ]
        },
        {
          month: 'Month 5',
          activities: [
            'Student project initiation',
            'Mid-term assessments',
            'Teacher feedback sessions'
          ]
        },
        {
          month: 'Month 6',
          activities: [
            'First innovation workshop',
            'Parent engagement programs',
            'Quarterly performance review'
          ]
        }
      ],
      deliverables: [
        'All students enrolled',
        'First projects completed',
        'Parent satisfaction survey',
        'Q1 performance report'
      ],
      metric: '85%',
      metricLabel: 'Learning Outcomes'
    },
    {
      quarter: 'Q3',
      title: 'Acceleration & Excellence',
      months: [
        {
          month: 'Month 7',
          activities: [
            'Advanced module introduction',
            'Competition preparation begins',
            'Career guidance sessions start'
          ]
        },
        {
          month: 'Month 8',
          activities: [
            'Inter-school competitions',
            'Industry expert guest lectures',
            'Advanced project work'
          ]
        },
        {
          month: 'Month 9',
          activities: [
            'Comprehensive assessments',
            'Portfolio building workshops',
            'Certification programs'
          ]
        }
      ],
      deliverables: [
        'Competition participation',
        'Advanced projects',
        'Student portfolios',
        'Mid-year report'
      ],
      metric: '90%',
      metricLabel: 'Learning Outcomes'
    },
    {
      quarter: 'Q4',
      title: 'Showcase & Renewal',
      months: [
        {
          month: 'Month 10',
          activities: [
            'Annual exhibition planning',
            'Final project presentations',
            'Parent showcase events'
          ]
        },
        {
          month: 'Month 11',
          activities: [
            'Grand STEAM exhibition',
            'Award ceremonies',
            'Media coverage and PR'
          ]
        },
        {
          month: 'Month 12',
          activities: [
            'Annual performance review',
            'Renewal planning and upgrades',
            'Next year curriculum planning'
          ]
        }
      ],
      deliverables: [
        'Annual exhibition',
        'Student certifications',
        'Comprehensive report',
        'Renewal proposal'
      ],
      metric: '95%',
      metricLabel: 'Parent Satisfaction'
    }
  ];

  const navigate = useNavigate();
  const listRef = useRef<HTMLOListElement>(null);
  /** How far the yellow line has travelled, and how many quarter markers it has passed. */
  const [line, setLine] = useState({ height: 0, reached: 0 });

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => {
      const list = listRef.current!;
      const box = list.getBoundingClientRect();
      const height = still ? box.height : Math.min(box.height, Math.max(0, window.innerHeight * 0.65 - box.top));
      const markers = [...list.querySelectorAll<HTMLElement>('[data-quarter]')];
      setLine({ height, reached: markers.filter((m) => m.offsetTop + 24 <= height).length });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goToConsultation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sessionStorage.setItem('scrollToSection', 'contact');
    navigate('/');
  };

  return (
    <section id="integration" className="section relative z-10 -mt-11 rounded-t-panel bg-paper">
      <span id="roadmap" className="absolute top-0" />
      <div className="wrap">
        <SectionHeading
          eyebrow="Structured Academic Integration Timeline"
          title="12-Month Partnership Model"
          lead="Experiential learning programs for schools, implemented quarter by quarter with measurable milestones"
        />

        <ol ref={listRef} className="relative space-y-8">
          <li aria-hidden="true" className="absolute bottom-0 left-[18px] top-0 !mt-0 w-1 rounded-full bg-line sm:left-6" />
          <li
            aria-hidden="true"
            data-progress
            className="absolute left-[18px] top-0 !mt-0 w-1 rounded-full bg-spark sm:left-6"
            style={{ height: line.height }}
          />
          {quarters.map((quarter, idx) => (
            <li key={quarter.quarter} data-quarter className="pl-12 sm:pl-20">
              <span
                className={`absolute left-0 mt-4 flex h-10 w-10 items-center justify-center rounded-full border-2 font-display text-sm font-medium transition-colors sm:h-[52px] sm:w-[52px] sm:text-base ${
                  idx < line.reached ? 'border-spark bg-spark' : 'border-line bg-white'
                }`}
              >
                {quarter.quarter}
              </span>

              <article className="card overflow-hidden">
                <h3 className="border-b border-line px-5 py-5 text-xl font-normal md:px-8">{quarter.title}</h3>

                <div className="p-5 md:p-8">
                  <div className="mb-8 grid gap-6 lg:grid-cols-3">
                    {quarter.months.map((monthData, mIdx) => (
                      <div key={monthData.month}>
                        <div className="mb-4 flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                            {mIdx + 1}
                          </span>
                          <h4 className="font-medium">{monthData.month}</h4>
                        </div>
                        <Ticks items={monthData.activities} className="text-sm text-slate" />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-paper p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-medium">
                      <i className="ri-gift-line text-lg" aria-hidden="true"></i>
                      Key Deliverables
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {quarter.deliverables.map((deliverable) => (
                        <li key={deliverable} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium">
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {quarter.metric && (
                    <div className="mt-4 flex items-center justify-center gap-4 rounded-2xl bg-ink p-5 text-white">
                      <div className="font-display text-4xl font-normal text-spark">{quarter.metric}</div>
                      <div className="text-sm text-mist">{quarter.metricLabel}</div>
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-14 text-center">
          <a href="/#contact" onClick={goToConsultation} className="btn btn-spark">
            <i className="ri-download-line text-base" aria-hidden="true"></i>
            Download Complete Implementation Guide
          </a>
        </div>
      </div>
    </section>
  );
}