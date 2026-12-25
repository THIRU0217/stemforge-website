import CountUp from '@/components/feature/CountUp';
import SectionHeading from '@/components/feature/SectionHeading';
import Ticks from '@/components/feature/Ticks';
import ImageNote from '@/components/feature/ImageNote';
import branding from '@/assets/ai/school-branding.webp';
import parents from '@/assets/ai/school-parents.webp';
import recognition from '@/assets/ai/school-recognition.webp';
export default function SchoolBranding() {
  const benefits = [
    {
      title: 'Competitive Differentiation',
      icon: 'ri-trophy-line',
      description: 'Position your school as a forward-thinking institution that prepares students for the future.',
      benefits: [
        'Stand out in competitive admissions market',
        'Attract quality students and parents',
        'Premium positioning in the community',
        'Modern infrastructure showcase'
      ]
    },
    {
      title: 'Parent Confidence',
      icon: 'ri-parent-line',
      description: 'Build trust with transparent progress tracking and regular communication about student achievements.',
      benefits: [
        'Real-time progress tracking portal',
        'Regular student showcases and exhibitions',
        'Future-ready curriculum assurance',
        'Industry connections and opportunities'
      ]
    },
    {
      title: 'Media & Recognition',
      icon: 'ri-award-line',
      description: 'Gain visibility and recognition as an innovation leader in education.',
      benefits: [
        'National and regional award opportunities',
        'Press coverage and media features',
        'Educational board recognition',
        'Innovation hub status certification'
      ]
    }
  ];

  // Same order as the cards above.
  const images = [branding, parents, recognition];

  return (
    <section className="section bg-paper">
      <div className="wrap">
        <SectionHeading
          title="Elevate Your School's Brand as a STEAM Innovation Leader"
          lead="Transform your institution's reputation and attract the best students with cutting-edge STEAM education"
        />

        <div className="mb-5 grid gap-5 lg:grid-cols-3">
          {benefits.map((benefit, idx) => (
            <article key={benefit.title} className="card card-lift overflow-hidden">
              <div className="relative">
                <img src={images[idx]} alt={benefit.title} width={768} height={512} loading="lazy" className="h-52 w-full object-cover" />
                <ImageNote />
              </div>
              <div className="p-8 pt-0">
              <span className="relative -mt-7 mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-spark ring-4 ring-white">
                <i className={`${benefit.icon} text-2xl`} aria-hidden="true"></i>
              </span>
              <h3 className="mb-3 text-xl font-normal">{benefit.title}</h3>
              <p className="mb-6 text-slate">{benefit.description}</p>
              <Ticks items={benefit.benefits} className="text-sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="on-dark rounded-card bg-ink p-8 text-center text-white md:p-12">
          <h3 className="mb-10 text-2xl font-normal">Impact on School Performance</h3>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { number: '40%', label: 'Average Enrollment Increase', icon: 'ri-user-add-line' },
              { number: 'Top 10', label: 'Ranking in District', icon: 'ri-medal-line' },
              { number: '25+', label: 'Featured in Publications', icon: 'ri-newspaper-line' }
            ].map((stat) => (
              <div key={stat.label} className="border-t border-white/15 pt-6">
                <i className={`${stat.icon} mb-3 block text-3xl text-spark`} aria-hidden="true"></i>
                <div className="mb-1 font-display text-5xl font-normal"><CountUp value={stat.number} /></div>
                <div className="text-sm text-mist">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}