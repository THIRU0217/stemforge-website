import CountUp from '@/components/feature/CountUp';
import Mark from '@/components/feature/Mark';

const comparison = [
  'Curriculum Integration',
  'Teacher Training & Support',
  'Annual Academic Planning',
  'Ongoing Maintenance',
  'Parent Engagement Programs',
];

// Bento placement and surface for each differentiator card, in order.
const surfaces = [
  { span: 'lg:col-span-7', card: 'border-line bg-white', onDark: false, body: 'text-slate', list: 'sm:grid-cols-2' },
  { span: 'lg:col-span-5', card: 'on-dark border-ink bg-ink text-white', onDark: true, body: 'text-mist', list: '' },
  { span: 'lg:col-span-5', card: 'border-spark-soft bg-spark-soft', onDark: false, body: 'text-ink/80', list: '' },
];

function Yes() {
  return (
    <span role="img" aria-label="Included" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-spark text-ink">
      <i className="ri-check-line text-lg" aria-hidden="true"></i>
    </span>
  );
}

function No() {
  return (
    <span role="img" aria-label="Not included" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-slate">
      <i className="ri-close-line text-lg" aria-hidden="true"></i>
    </span>
  );
}

export default function WhySTEMForge() {
  const differentiators = [
    {
      title: 'Academic Rigor',
      icon: 'ri-book-open-line',
      description: 'Curriculum-aligned programs mapped to CBSE, ICSE, and State Board standards with comprehensive assessment frameworks.',
      features: [
        'NEP 2020 compliant curriculum design',
        'Learning outcome-based assessments',
        'Integration with existing subjects',
        'Quarterly progress reports'
      ],
      metric: '12-Month',
      metricLabel: 'Integration Cycle'
    },
    {
      title: 'Infrastructure Excellence',
      icon: 'ri-building-line',
      description: 'Complete lab setup with cutting-edge equipment, safety compliance, and ongoing maintenance support.',
      features: [
        'ISO-certified lab infrastructure',
        'Premium robotics & AI equipment',
        'Safety protocols & insurance',
        'Annual maintenance included'
      ],
      metric: '100%',
      metricLabel: 'Safety Compliance'
    },
    {
      title: 'Continuous Support',
      icon: 'ri-customer-service-2-line',
      description: 'Comprehensive teacher training, parent engagement programs, and dedicated support throughout the academic year.',
      features: [
        '40+ hours teacher training',
        'Monthly professional development',
        'Parent orientation workshops',
        '24/7 technical support'
      ],
      metric: '100+',
      metricLabel: 'Trained Teachers'
    }
  ];

  return (
    <section id="about" className="section bg-white">
      <div className="wrap">
        <div className="mb-12 lg:mb-16">
          <p className="eyebrow">
            <Mark />
            The STEMForge Difference
          </p>
          <h2 className="h2 mb-5">
            Beyond Training.<br />
            <span className="font-light">True Academic Integration.</span>
          </h2>
          <p className="lead">
            We're not just a vendor—we're your long-term academic partner committed to transforming education through comprehensive STEAM integration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {differentiators.map((item, idx) => {
            const surface = surfaces[idx];
            return (
              <article key={item.title} className={`card-lift flex flex-col rounded-card border p-8 lg:p-10 ${surface.span} ${surface.card}`}>
                <i className={`${item.icon} mb-5 text-3xl ${surface.onDark ? 'text-spark' : 'text-ink'}`} aria-hidden="true"></i>
                <h3 className="mb-3 text-2xl font-normal">{item.title}</h3>
                <p className={`mb-6 max-w-prose text-base ${surface.body}`}>{item.description}</p>
                <ul className={`mb-8 grid gap-3 ${surface.list}`}>
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Mark onDark={surface.onDark} className="mt-1 h-3.5 w-3.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className={`mt-auto border-t pt-5 ${surface.onDark ? 'border-white/15' : 'border-ink/10'}`}>
                  <div className={`font-display text-4xl font-normal ${surface.onDark ? 'text-spark' : ''}`}><CountUp value={item.metric} /></div>
                  <div className={`text-sm ${surface.body}`}>{item.metricLabel}</div>
                </div>
              </article>
            );
          })}

          {/* Comparison: a table from tablet up, stacked cards on phones. */}
          <div className="lg:col-span-7">
            <div className="card hidden h-full overflow-hidden md:block">
              <table className="h-full w-full text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="px-6 py-5 text-left font-semibold">Aspect</th>
                    <th scope="col" className="px-4 py-5 text-center font-semibold text-slate">Traditional Vendors</th>
                    <th scope="col" className="bg-spark px-4 py-5 text-center font-semibold">STEMForge Partnership</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((aspect) => (
                    <tr key={aspect} className="border-b border-line last:border-0">
                      <th scope="row" className="px-6 py-4 text-left font-medium">{aspect}</th>
                      <td className="px-4 py-4 text-center"><No /></td>
                      <td className="bg-spark-soft px-4 py-4 text-center"><Yes /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="space-y-3 md:hidden">
              {comparison.map((aspect) => (
                <li key={aspect} className="card overflow-hidden">
                  <p className="border-b border-line px-5 py-3 font-semibold">{aspect}</p>
                  <div className="grid grid-cols-2 text-center text-xs">
                    <div className="flex flex-col items-center gap-2 px-3 py-4 text-slate">
                      <No />
                      Traditional Vendors
                    </div>
                    <div className="flex flex-col items-center gap-2 bg-spark-soft px-3 py-4 font-semibold">
                      <Yes />
                      STEMForge Partnership
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
