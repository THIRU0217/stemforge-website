import { Link } from 'react-router-dom';
import ImageNote from '@/components/feature/ImageNote';
import stemLab from '@/assets/ai/home-stem-lab.webp';
import aiRobotics from '@/assets/ai/home-ai-robotics.webp';
import teacherTraining from '@/assets/ai/home-teacher-training.webp';
import workshops from '@/assets/ai/home-workshops.webp';
import { scrollToSection } from '@/utils/scrollToSection';

// The pictures are AI-generated illustrations, not photos of STEMForge labs or students.
const solutions = [
  {
    title: 'STEM Lab Setup',
    description: 'Complete infrastructure with hands-on learning modules',
    image: stemLab,
    alt: 'Students using microscopes and equipment at a long lab table',
  },
  {
    title: 'AI & Robotics Lab',
    description: 'Advanced technology integration for future-ready students',
    image: aiRobotics,
    alt: 'Students programming at screens beside robotic arms',
  },
  {
    title: 'Teacher Training',
    description: 'Comprehensive enablement programs for educators',
    image: teacherTraining,
    alt: 'Teachers assembling a small robot together in a lab',
  },
  {
    title: 'Innovation Workshops',
    description: 'Project-based learning and design thinking sessions',
    image: workshops,
    alt: 'Hands sketching ideas and building a prototype at a workshop table',
  },
];

const SolutionsShowcase = () => {
  return (
    <section id="solutions" className="section border-t border-line bg-paper">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <div>
            <h2 className="h2 mb-3">Our Solutions</h2>
            <p className="lead">Comprehensive STEM lab setup and STEAM education solutions designed for Indian schools</p>
          </div>
          <button type="button" onClick={() => scrollToSection('contact')} className="btn btn-ink">
            Contact Us
          </button>
        </div>

        <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-5">
          {solutions.map((solution) => (
            <li key={solution.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <Link to="/solutions" className="card-lift group relative block overflow-hidden rounded-card border border-line bg-ink">
                <img
                  src={solution.image}
                  alt={solution.alt}
                  width={600}
                  height={800}
                  loading="lazy"
                  className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink from-5% via-ink/60 via-35% to-transparent to-70%" />
                <ImageNote className="left-3 top-3" />
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink/55 text-white backdrop-blur transition-colors group-hover:bg-spark group-hover:text-ink">
                  <i className="ri-arrow-right-line -rotate-45 text-lg" aria-hidden="true"></i>
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="mb-1.5 text-xl font-medium">{solution.title}</h3>
                  <p className="text-sm text-white/75">{solution.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SolutionsShowcase;
