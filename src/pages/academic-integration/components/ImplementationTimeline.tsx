import SectionHeading from '@/components/feature/SectionHeading';
import Ticks from '@/components/feature/Ticks';
import CtaBand from '@/components/feature/CtaBand';
export default function ImplementationTimeline() {
  const phases = [
    {
      week: 'Week 1-2',
      phase: 'Initial Consultation',
      icon: 'ri-discuss-line',
      activities: [
        'Comprehensive needs assessment',
        'School infrastructure evaluation',
        'Budget and timeline discussion',
        'Customized proposal preparation'
      ],
      deliverable: 'Detailed proposal document',
      responsible: 'STEMForge Team'
    },
    {
      week: 'Week 3-4',
      phase: 'Agreement & Planning',
      icon: 'ri-file-text-line',
      activities: [
        'Contract finalization and signing',
        'Project timeline confirmation',
        'Team assignment and introduction',
        'Detailed implementation plan'
      ],
      deliverable: 'Signed agreement & project plan',
      responsible: 'Joint (School + STEMForge)'
    },
    {
      week: 'Week 5-8',
      phase: 'Infrastructure Setup',
      icon: 'ri-building-line',
      activities: [
        'Lab space preparation and construction',
        'Equipment procurement and installation',
        'Network and electrical setup',
        'Safety audit and certification'
      ],
      deliverable: 'Fully equipped STEAM lab',
      responsible: 'STEMForge Team'
    },
    {
      week: 'Week 9-10',
      phase: 'Teacher Training',
      icon: 'ri-graduation-cap-line',
      activities: [
        'Intensive 40-hour training program',
        'Equipment operation training',
        'Curriculum familiarization',
        'Practice teaching sessions'
      ],
      deliverable: 'Certified teaching staff',
      responsible: 'STEMForge Team'
    },
    {
      week: 'Week 11-12',
      phase: 'Soft Launch',
      icon: 'ri-rocket-line',
      activities: [
        'Pilot classes with selected students',
        'Feedback collection and analysis',
        'System adjustments and fine-tuning',
        'Parent orientation sessions'
      ],
      deliverable: 'Pilot program report',
      responsible: 'Joint (School + STEMForge)'
    },
    {
      week: 'Week 13+',
      phase: 'Full Rollout',
      icon: 'ri-flag-line',
      activities: [
        'Complete student enrollment',
        'Regular classes commence',
        'Ongoing support and monitoring',
        'Quarterly performance reviews'
      ],
      deliverable: 'Operational STEAM program',
      responsible: 'Joint (School + STEMForge)'
    }
  ];

  return (
    <section className="section border-y border-line bg-white">
      <div className="wrap">
        <SectionHeading
          eyebrow="Implementation Process"
          title="From Consultation to Launch"
          lead="A structured 12-16 week implementation process with clear milestones and deliverables"
        />

        <ol className="mb-10 grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, idx) => (
            <li key={phase.phase} className="flex flex-col">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-spark font-display text-lg font-medium">
                  {idx + 1}
                </span>
                <span className="h-0.5 flex-1 bg-spark" aria-hidden="true"></span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">{phase.week}</span>
              </div>

              <article className="card flex flex-1 flex-col p-6">
                <h3 className="mb-5 flex items-center gap-3 text-lg font-normal">
                  <i className={`${phase.icon} text-2xl`} aria-hidden="true"></i>
                  {phase.phase}
                </h3>
                <Ticks items={phase.activities} className="mb-6 text-sm text-slate" />

                <div className="mt-auto rounded-2xl bg-paper p-4">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate">Key Deliverable</p>
                  <p className="mb-3 font-semibold">{phase.deliverable}</p>
                  <p className="flex items-center gap-2 border-t border-line pt-3 text-sm text-slate">
                    <i className="ri-user-line" aria-hidden="true"></i>
                    {phase.responsible}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="mb-10 hidden items-center justify-center gap-2 text-slate lg:flex">
          <span className="text-sm font-medium">Start</span>
          <i className="ri-arrow-right-line" aria-hidden="true"></i>
          <i className="ri-arrow-right-line" aria-hidden="true"></i>
          <i className="ri-arrow-right-line" aria-hidden="true"></i>
          <span className="text-sm font-medium">Complete Implementation</span>
        </div>

        <CtaBand>
          <h3 className="mb-2 text-2xl font-normal">Total Implementation Timeline</h3>
          <p className="mb-2 font-display text-5xl font-normal">12-16 Weeks</p>
          <p className="mb-7">From initial consultation to full operational launch</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {[
              { icon: 'ri-time-line', text: 'Structured Process' },
              { icon: 'ri-team-line', text: 'Dedicated Team' },
              { icon: 'ri-shield-check-line', text: 'Quality Assured' },
              { icon: 'ri-customer-service-2-line', text: 'Continuous Support' }
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold">
                <i className={`${item.icon} text-lg`} aria-hidden="true"></i>
                {item.text}
              </li>
            ))}
          </ul>
        </CtaBand>
      </div>
    </section>
  );
}