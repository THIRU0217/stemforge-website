import Mark from '@/components/feature/Mark';
import Ticks from '@/components/feature/Ticks';
import ImageNote from '@/components/feature/ImageNote';
import labPhoto from '@/assets/ai/stem-lab.webp';
import { useNavigate } from 'react-router-dom';

export default function STEMLab() {
  const navigate = useNavigate();

  const goToConsultation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sessionStorage.setItem('scrollToSection', 'contact');
    navigate('/');
  };
  const features = [
    {
      icon: 'ri-book-2-line',
      title: 'Curriculum-Aligned Kits',
      description: 'Grade-wise learning modules mapped to CBSE, ICSE, and State Board curricula'
    },
    {
      icon: 'ri-microscope-line',
      title: 'Premium Equipment',
      description: 'High-quality lab instruments, tools, and safety equipment'
    },
    {
      icon: 'ri-computer-line',
      title: 'Digital Learning Platform',
      description: 'LMS with interactive lessons, videos, and assessments'
    },
    {
      icon: 'ri-file-list-3-line',
      title: 'Assessment Tools',
      description: 'Automated evaluation system with detailed progress reports'
    },
    {
      icon: 'ri-user-star-line',
      title: 'Teacher Training',
      description: '40+ hours comprehensive training and ongoing support'
    },
    {
      icon: 'ri-parent-line',
      title: 'Parent Portal',
      description: 'Real-time updates on student progress and achievements'
    }
  ];

  const labComponents = [
    'Physics Lab Equipment',
    'Chemistry Lab Setup',
    'Biology Lab Tools',
    'Mathematics Manipulatives',
    'Electronics & Circuits',
    'Renewable Energy Kits',
    '3D Printing Station',
    'Design Thinking Tools'
  ];

  return (
    <section id="stem-lab" className="section bg-paper">
      <div className="wrap">
        <div className="mb-16 grid items-center gap-10 lg:mb-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">
              <Mark />
              Complete Infrastructure
            </p>
            <h2 className="h2 mb-5">STEM Lab Setup</h2>
            <p className="lead mb-7">
              Our STEM lab setup for schools turns your classroom into a state-of-the-art STEAM laboratory with hands-on learning experiences that bring textbook concepts to life.
            </p>

            <Ticks
              className="mb-8 text-sm"
              items={[
                'Complete lab infrastructure setup',
                'Curriculum-aligned experiments for grades 6-12',
                'Digital resources and learning management system',
                'Teacher training and ongoing support',
                'Safety equipment and compliance certification',
              ]}
            />

            <div className="card mb-6 !border-l-4 !border-l-spark p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">Investment Range</p>
              <p className="my-1 font-display text-4xl font-normal">₹8-15 Lakhs</p>
              <p className="text-sm text-slate">Customizable based on school size and requirements</p>
            </div>

            <a href="/#contact" onClick={goToConsultation} className="btn btn-spark">
              Request Detailed Proposal
            </a>
          </div>

          <div className="relative order-first lg:order-last">
            <img
              src={labPhoto}
              alt="STEM Lab"
              width={1100}
              height={856}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-card object-cover"
            />
            <ImageNote />
          </div>
        </div>

        <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card card-lift p-6">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-spark-soft">
                <i className={`${feature.icon} text-2xl`} aria-hidden="true"></i>
              </span>
              <h3 className="mb-2 text-xl font-normal">{feature.title}</h3>
              <p className="text-sm text-slate">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="card p-6 md:p-10">
          <h3 className="mb-8 text-2xl font-normal">What&apos;s Included in Your STEM Lab</h3>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {labComponents.map((component) => (
              <li key={component} className="flex flex-col items-center gap-3 rounded-2xl bg-paper p-5 text-center text-sm font-semibold">
                <Mark className="h-5 w-5" />
                {component}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
