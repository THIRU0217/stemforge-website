import { useState } from "react";
import SectionHeading from '@/components/feature/SectionHeading';
import Lightbox from './Lightbox';
import { photo } from './galleryPhotos';

interface JourneyPhoto {
  id: number;
  src: string;
  small: string;
  width: number;
  height: number;
  alt: string;
}

const journeyPhotos: JourneyPhoto[] = [
  {
    id: 1,
    ...photo("01"),
    alt: "Certificate presentation at Sri Manakula Vinayagar Engineering College",
  },
  {
    id: 2,
    ...photo("02"),
    alt: "Embedded Systems workshop with Raspberry Pi",
  },
  {
    id: 3,
    ...photo("03"),
    alt: "Certification Program Training at Thankshila University",
  },
  {
    id: 4,
    ...photo("04"),
    alt: "Data Analytics Python workshop",
  },
  {
    id: 5,
    ...photo("05"),
    alt: "Full lab session Data Analytics at MRK Institute",
  },
  {
    id: 6,
    ...photo("06"),
    alt: "AI and Data Science program at Mailam Engineering College",
  },
  {
    id: 7,
    ...photo("07"),
    alt: "Corporate training at ESAB India",
  },
  {
    id: 8,
    ...photo("08"),
    alt: "Advanced Power BI training at ESAB",
  },
  {
    id: 9,
    ...photo("09"),
    alt: "Robotics workshop at VKM Vidhyalaya",
  },
  {
    id: 10,
    ...photo("10"),
    alt: "Industry mentoring session",
  },
  {
    id: 11,
    ...photo("11"),
    alt: "STEMForge training session with students",
  },
  {
    id: 12,
    ...photo("12"),
    alt: "STEMForge workshop session with students",
  },
  {
    id: 13,
    ...photo("13"),
    alt: "AI Craft Workshop — student sketching AI characters",
  },
  {
    id: 14,
    ...photo("14"),
    alt: "STEMForge school assembly robotics demo session",
  },
  {
    id: 15,
    ...photo("15"),
    alt: "AI & Python classroom session — instructor at board",
  },
];

export default function OurJourney() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section relative z-10 -mt-11 rounded-t-panel bg-paper">
      <div className="wrap">
        <SectionHeading
          eyebrow="Memories"
          title={<>Our Journey <span className="text-amber-text">in Frames</span></>}
          lead="Moments captured across workshops, labs, and institutions — every photo tells a story of impact."
        />

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {journeyPhotos.map((item, i) => (
            <figure key={item.id} className="card card-lift mb-4 break-inside-avoid overflow-hidden">
              <button type="button" onClick={() => setOpen(i)} className="block w-full cursor-zoom-in">
                <img src={item.small} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="h-auto w-full" />
              </button>
              <figcaption className="px-4 py-3 text-xs font-medium text-slate">{item.alt}</figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-12 text-center text-sm font-semibold">Every session. Every student. Every milestone.</p>
      </div>

      <Lightbox slides={journeyPhotos.map((item) => ({ src: item.src, title: item.alt }))} index={open} onChange={setOpen} />
    </section>
  );
}
