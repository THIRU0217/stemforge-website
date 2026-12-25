import CountUp from '@/components/feature/CountUp';
const stats = [
  { number: '5,000+', label: 'Students Impacted', trend: '+25%', icon: 'ri-user-star-line' },
  { number: '95%', label: 'Parent Satisfaction', trend: '+5%', icon: 'ri-heart-line' },
  { number: '12,000+', label: 'Projects Completed', trend: '+30%', icon: 'ri-file-list-3-line' },
];

const StudentOutcomes = () => {
  return (
    <section className="section on-dark bg-ink text-white">
      <div className="wrap">
        <h2 className="h2 mb-4">Measurable Impact</h2>
        <p className="mb-12 text-base text-mist md:text-lg lg:mb-16">Real results from schools across India</p>

        <div className="grid border-t border-white/15 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-white/15 py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <i className={`${stat.icon} mb-4 block text-2xl text-mist`} aria-hidden="true"></i>
              <div className="font-display font-normal leading-none tracking-tight text-spark text-[clamp(3.25rem,6vw,5.5rem)]">
                <CountUp value={stat.number} />
              </div>
              <div className="mt-3 text-lg">{stat.label}</div>
              <div className="mt-2 flex items-center gap-1 text-sm text-mist">
                <i className="ri-arrow-up-line" aria-hidden="true"></i>
                <span>{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentOutcomes;
