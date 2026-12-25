import Mark from '@/components/feature/Mark';

const purposes = [
  {
    title: 'Our Mission',
    icon: 'ri-compass-3-line',
    text: "To transform schools into STEAM innovation hubs by providing comprehensive, curriculum-aligned programs that prepare students for tech-driven careers while ensuring academic excellence and industry readiness.",
    listTitle: 'We are committed to:',
    items: [
    'Delivering NEP 2020 compliant STEAM education programs',
    'Bridging the gap between academic learning and industry requirements',
    'Empowering teachers with continuous professional development',
    'Creating hands-on learning experiences through state-of-the-art labs',
    'Fostering innovation, creativity, and problem-solving skills'
  
    ],
  },
  {
    title: 'Our Vision',
    icon: 'ri-eye-line',
    text: "To be India's leading STEAM education partner, recognized for creating future-ready students who excel in technology, innovation, and critical thinking, while making quality STEAM education accessible to every school across the nation.",
    listTitle: 'We envision a future where:',
    items: [
    'Every student has access to world-class STEAM education',
    'Schools are equipped with cutting-edge AI and robotics labs',
    'Teachers are empowered as STEAM education leaders',
    'Students seamlessly transition from classroom to industry',
    'India becomes a global hub for STEAM innovation and talent'
  
    ],
  },
];

const coreValues = [
  {
    icon: 'ri-lightbulb-flash-line',
    title: 'Innovation',
    description: 'Continuously evolving our programs to stay ahead of technological advancements'
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Excellence',
    description: 'Maintaining the highest standards in curriculum, infrastructure, and support'
  },
  {
    icon: 'ri-team-line',
    title: 'Partnership',
    description: 'Building long-term relationships with schools as true academic partners'
  },
  {
    icon: 'ri-heart-line',
    title: 'Impact',
    description: 'Measuring success by the real-world outcomes of our students'
  }

];

export default function MissionVision() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <div className="mb-12 lg:mb-16">
          <p className="eyebrow">
            <Mark />
            Our Purpose
          </p>
          <h2 className="h2 mb-4">Mission &amp; Vision</h2>
          <p className="lead">Driving educational transformation through STEAM excellence and innovation</p>
        </div>

        <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line">
          {purposes.map((purpose) => (
            <article key={purpose.title} className="lg:px-12 lg:first:pl-0 lg:last:pr-0">
              <h3 className="mb-5 flex items-center gap-3 text-2xl font-normal">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-spark">
                  <i className={`${purpose.icon} text-xl`} aria-hidden="true"></i>
                </span>
                {purpose.title}
              </h3>
              <p className="lead mb-8">{purpose.text}</p>
              <h4 className="mb-2 text-sm font-medium">{purpose.listTitle}</h4>
              <ul>
                {purpose.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-line py-3 last:border-0">
                    <Mark className="mt-1.5 h-3.5 w-3.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="mb-8 text-2xl font-normal">Our Core Values</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <div key={value.title} className="card card-lift bg-paper p-7">
                <i className={`${value.icon} mb-4 block text-3xl`} aria-hidden="true"></i>
                <h4 className="mb-2 font-display text-lg font-medium">{value.title}</h4>
                <p className="text-sm text-slate">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
