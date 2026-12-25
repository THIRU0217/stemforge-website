import SectionHeading from '@/components/feature/SectionHeading';
import Ticks from '@/components/feature/Ticks';
import ImageNote from '@/components/feature/ImageNote';
import robotics from '@/assets/ai/workshop-robotics.webp';
import artificialIntelligence from '@/assets/ai/workshop-ai.webp';
import iot from '@/assets/ai/workshop-iot.webp';
import designThinking from '@/assets/ai/workshop-design.webp';
import { useRef, useState } from "react";
import WorkshopEnquiryModal from "./WorkshopEnquiryModal";

export default function InnovationWorkshops() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState("");

  // The carousel is a native scroller, so swiping, trackpads and the keyboard work as usual.
  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  // Same order as the workshops below.
  const images = [robotics, artificialIntelligence, iot, designThinking];

  const onScroll = () => {
    const el = trackRef.current!;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
  };

  const slide = (direction: number) => {
    const el = trackRef.current!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * (el.querySelector('li')!.clientWidth + 20), behavior: still ? 'auto' : 'smooth' });
  };

  const openModal = (title: string) => {
    setSelectedWorkshop(title);
    setModalOpen(true);
  };

  const workshops = [
    {
      title: 'Robotics Hackathon',
      duration: '3 Days',
      grades: 'Grades 8-12',
      participants: '30-50 students',
      outcomes: [
        'Build functional robots',
        'Team collaboration skills',
        'Problem-solving abilities'
      ],
    },
    {
      title: 'AI Innovation Challenge',
      duration: '2 Days',
      grades: 'Grades 9-12',
      participants: '25-40 students',
      outcomes: [
        'AI model development',
        'Data analysis skills',
        'Presentation abilities'
      ],
    },
    {
      title: 'IoT Maker Workshop',
      duration: '2 Days',
      grades: 'Grades 7-11',
      participants: '20-35 students',
      outcomes: [
        'Smart device creation',
        'Circuit design skills',
        'Innovation mindset'
      ],
    },
    {
      title: 'Design Thinking Sprint',
      duration: '1 Day',
      grades: 'Grades 6-10',
      participants: '30-50 students',
      outcomes: [
        'Creative problem-solving',
        'User-centric design',
        'Rapid prototyping'
      ],
    }
  ];

  return (
    <section id="workshops" className="section bg-paper">
      <div className="wrap">
        <SectionHeading
          eyebrow="Hands-On Learning"
          title="Innovation Workshops & Programs"
          lead="Robotics and AI workshops for school students: intensive bootcamps and hackathons that foster creativity, teamwork and real-world problem-solving"
        />

        <ul ref={trackRef} onScroll={onScroll} className="-mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 pt-1">
          {workshops.map((workshop, idx) => (
            <li key={workshop.title} className="w-[86%] shrink-0 snap-start sm:w-[58%] lg:w-[40%]">
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="relative h-52 overflow-hidden bg-ink">
                  <img src={images[idx]} alt={workshop.title} width={768} height={512} loading="lazy" className="h-full w-full object-cover" />
                  <ImageNote />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink">
                    {workshop.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-xl font-normal">{workshop.title}</h3>
                  <div className="mb-5 flex flex-wrap gap-2 text-sm font-medium">
                    <span className="rounded-full bg-spark-soft px-3 py-1">{workshop.grades}</span>
                    <span className="rounded-full border border-line px-3 py-1">{workshop.participants}</span>
                  </div>
                  <h4 className="mb-3 font-medium">Key Outcomes:</h4>
                  <Ticks items={workshop.outcomes} className="mb-6 text-sm text-slate" />
                  <button type="button" onClick={() => openModal(workshop.title)} className="btn btn-spark mt-auto self-start">
                    <i className="ri-calendar-schedule-line text-base" aria-hidden="true"></i>
                    Schedule Workshop
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mb-16 mt-4 flex justify-center gap-3">
          {[
            { label: 'Previous', icon: 'ri-arrow-left-line', direction: -1, off: edge.start },
            { label: 'Next', icon: 'ri-arrow-right-line', direction: 1, off: edge.end },
          ].map((arrow) => (
            <button
              key={arrow.label}
              type="button"
              aria-label={arrow.label}
              aria-disabled={arrow.off}
              onClick={() => slide(arrow.direction)}
              className="btn btn-outline !h-12 !w-12 !px-0 aria-disabled:opacity-40"
            >
              <i className={`${arrow.icon} text-xl`} aria-hidden="true"></i>
            </button>
          ))}
        </div>

        <div className="card p-6 md:p-10">
          <h3 className="mb-8 text-2xl font-normal">Why Choose Our Workshops</h3>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: 'ri-team-line', title: 'Expert Mentors', desc: 'Industry professionals and educators' },
              { icon: 'ri-trophy-line', title: 'Competition Ready', desc: 'Prepare for national competitions' },
              { icon: 'ri-award-line', title: 'Certificates', desc: 'Participation and achievement awards' },
              { icon: 'ri-global-line', title: 'Global Exposure', desc: 'Connect with international programs' },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-spark">
                  <i className={`${benefit.icon} text-2xl`} aria-hidden="true"></i>
                </span>
                <h4 className="mb-1 font-medium">{benefit.title}</h4>
                <p className="text-sm text-slate">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <WorkshopEnquiryModal
        isOpen={modalOpen}
        workshopTitle={selectedWorkshop}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
