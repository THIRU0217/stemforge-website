import RevealWords from '@/components/feature/RevealWords';
import { useNavigate } from 'react-router-dom';
import { useParallax } from '@/utils/useParallax';
import Mark from '@/components/feature/Mark';
import RobotStage from './robot/RobotStage';
import markYellow from '@/assets/brand/stemforge-mark-yellow.svg';
import { scrollToSection } from '@/utils/scrollToSection';

const trustPoints = [
  'NEP 2020 Aligned Curriculum',
  'Industry-Certified Instructors',
  'Complete Lab Infrastructure',
  '12-Month Partnership Guarantee',
];

export default function HeroSection() {
  const navigate = useNavigate();
  const markRef = useParallax<HTMLImageElement>(0.18);

  const bookDemo = () => {
    const widget = document.querySelector<HTMLElement>('#vapi-widget-floating-button');
    // The voice widget is not loaded on the site today, so fall back to the consultation form.
    if (widget) widget.click();
    else scrollToSection('contact');
  };

  return (
    <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <img
        ref={markRef}
        src={markYellow}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[28%] top-[8%] w-[90%] max-w-[880px] opacity-[0.08] lg:-right-[26%] lg:w-[62%]"
      />

      <div className="relative flex flex-1 flex-col justify-center pb-12 pt-32">
        <div className="wrap">
          <div className="lg:max-w-[64%] xl:max-w-[66%]">
            <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium">
              <i className="ri-verified-badge-fill text-base text-spark" aria-hidden="true"></i>
              Trusted by 200+ CBSE/ICSE Schools | NEP 2020 Aligned
            </p>

            <h1 className="h1 mb-6 max-w-[17ch]">
              <RevealWords>
                Transform Your School Into a <span className="text-spark">Future-Ready</span> STEAM Innovation Hub
              </RevealWords>
            </h1>

            <p className="mb-10 max-w-[60ch] text-base text-mist md:text-lg">
              End-to-end STEAM, AI &amp; Robotics lab setup with annual academic integration. Complete infrastructure,
              trained instructors, and curriculum-aligned programs.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={bookDemo} className="btn btn-spark">
                <i className="ri-robot-2-line text-base" aria-hidden="true"></i>
                Book a Free Demo
              </button>
              <a href="#contact" className="btn btn-on-dark">
                Schedule Principal Consultation
                <i className="ri-arrow-right-line text-base" aria-hidden="true"></i>
              </a>
              <button type="button" onClick={() => navigate('/solutions')} className="btn text-white hover:text-spark">
                <i className="ri-eye-line text-base" aria-hidden="true"></i>
                View Solutions
              </button>
            </div>
          </div>

        </div>

        {/* Beside the headline on large screens, under the buttons otherwise. */}
        <div className="pointer-events-none px-6 lg:absolute lg:right-[max(0px,calc(50%-700px))] lg:top-1/2 lg:mt-6 lg:w-[min(44vw,640px)] lg:-translate-y-1/2 lg:px-0">
          <RobotStage />
        </div>
      </div>

      {/* Trust points. Bottom padding leaves room for the paper panel that overlaps the hero. */}
      <div className="wrap relative pb-20">
        <ul className="grid grid-cols-1 gap-y-3 rounded-card bg-white px-6 py-5 text-ink shadow-float sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-line lg:rounded-full lg:px-3">
          {trustPoints.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-sm font-medium lg:justify-center lg:px-3">
              <Mark />
              {point}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => scrollToSection('solutions')}
          className="mx-auto mt-4 flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.14em] text-mist transition-colors hover:text-spark"
        >
          Explore Our Solutions
          <i className="ri-arrow-down-line text-base" aria-hidden="true"></i>
        </button>
      </div>
    </section>
  );
}
