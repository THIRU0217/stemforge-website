import CountUp from '@/components/feature/CountUp';
import { useState } from 'react';
import SectionHeading from '@/components/feature/SectionHeading';
import Lightbox from './Lightbox';
import { photo } from './galleryPhotos';
interface GalleryImage {
  id: number;
  src: string;
  small: string;
  width: number;
  height: number;
  title: string;
  location: string;
  category: string;
  description: string;
  date: string;
  featured?: boolean;
  highlight?: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    ...photo("01"),
    title: "Guest Lecture on Java App Development",
    location: "Sri Manakula Vinayagar Engineering College",
    category: "Higher Education",
    description: "Certificate presentation ceremony following an intensive session on building and deploying Java applications",
    date: "04.09.2025",
    featured: true
  },
  {
    id: 2,
    ...photo("02"),
    title: "Embedded Systems Using Raspberry Pi",
    location: "Aadhiparasakthi Engineering College",
    category: "Embedded Systems",
    description: "An intensive program on hardware-software integration, building strong foundations in Embedded Systems using Raspberry Pi — powered by TNSkill & Siemens TANDAM initiative.",
    date: "2025",
    highlight: "TNSkill x Siemens TANSAM"
  },
  {
    id: 3,
    ...photo("03"),
    title: "Certification Program Training",
    location: "Thankshila University, Tindivanam, Tamil Nadu",
    category: "Certification Program",
    description: "Successfully conducted an intensive Certification Program Training at Thankshila University — empowering students with industry-relevant skills and recognized credentials.",
    date: "31.10.2025",
    highlight: "Tindivanam, TN"
  },
  {
    id: 4,
    ...photo("04"),
    title: "Data Analytics Using Python",
    location: "Mohammad Sathek AJ Engineering College",
    category: "Data Analytics",
    description: "High-quality skill development program delivered under ICT Academy — equipping students with hands-on expertise in Data Analytics using Python inside the college's dedicated RPA lab.",
    date: "2025",
    highlight: "ICT Academy"
  },
  {
    id: 5,
    ...photo("05"),
    title: "Data Analytics — Full Lab Session",
    location: "MRK Institute of Technology, Cuddalore",
    category: "Data Analytics",
    description: "A fully packed computer lab session delivering high-quality Data Analytics skill development under the Vetri Nichayam TN initiative — every seat taken, every student engaged.",
    date: "2025",
    highlight: "Vetri Nichayam TN"
  },
  {
    id: 6,
    ...photo("06"),
    title: "AI & Data Science Program",
    location: "Mailam Engineering College, Tamil Nadu",
    category: "AI & Data Science",
    description: "Successfully delivered a high-quality AI & Data Science skill development program at the Dept. of Computer Science & Engineering under ICT Academy, TN — building future-ready tech talent.",
    date: "2025",
    highlight: "ICT Academy, TN"
  },
  {
    id: 7,
    ...photo("07"),
    title: "Corporate Training Program",
    location: "ESAB India Manufacturing Pvt. Ltd., Chennai",
    category: "Corporate Training",
    description: "Successfully delivered an intensive corporate training program for ESAB India employees — upskilling manufacturing professionals with hands-on data analytics and digital tools in a live industry setting.",
    date: "2025",
    highlight: "Corporate Upskilling"
  },
  {
    id: 8,
    ...photo("08"),
    title: "Advanced Power BI Training",
    location: "ESAB India Mfg. Pvt. Ltd., Ambattur, Chennai",
    category: "Power BI",
    description: "Delivered Advanced Power BI corporate training for ESAB India employees at their Ambattur Industrial Estate facility — transforming manufacturing professionals into data-driven decision makers.",
    date: "26.09.2025",
    highlight: "Advanced Analytics"
  },
  {
    id: 9,
    ...photo("09"),
    title: "Robotics Workshop — Object Following Robot",
    location: "VKM Vidhyalaya Sr. Secondary School, Tindivanam",
    category: "School Robotics",
    description: "Successfully delivered a Robotics Workshop to a packed school auditorium — introducing young students to the exciting world of object-following robots and hands-on STEM concepts.",
    date: "2025",
    highlight: "K-12 STEM"
  },
  {
    id: 10,
    ...photo("10"),
    title: "Industry Mentoring & Real-World Guidance",
    location: "Sri Manakula Vinayagar Engineering College",
    category: "Mentoring Session",
    description: "A candid, informal session bridging classroom learning with industry reality — students discussing real-world challenges and receiving one-on-one career guidance from STEMForge mentors.",
    date: "2025",
    highlight: "Beyond the Classroom"
  }
];

export default function TrainingGallery() {
  const [filter, setFilter] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const categories = [...new Set(galleryImages.map((image) => image.category))];
  const shown = galleryImages.filter((image) => !filter || image.category === filter);

  return (
    <section id="training" className="section border-y border-line bg-white">
      <div className="wrap">
        <SectionHeading
          eyebrow="Training in Action"
          title={<>Real Sessions. <span className="text-amber-text">Real Impact.</span></>}
          lead="Embedded systems workshops for engineering colleges, data analytics and Power BI training, guest lectures and school sessions across institutions nationwide."
        />

        {/* Press a category to filter; press it again to see everything. */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(filter === category ? null : category)}
              className="min-h-[44px] rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-spark hover:bg-spark-soft aria-pressed:border-spark aria-pressed:bg-spark"
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((image, i) => {
            const wide = image.featured && !filter;
            return (
              <li key={image.id} className={`card card-lift flex flex-col overflow-hidden ${wide ? 'md:col-span-2' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className={`relative block w-full cursor-zoom-in overflow-hidden ${wide ? 'aspect-[4/3] md:aspect-auto md:min-h-[320px] md:flex-1' : 'aspect-[4/3]'}`}
                >
                  <img
                    src={wide ? image.src : image.small}
                    alt={image.title}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 flex flex-col items-start gap-2 text-xs font-semibold uppercase tracking-wide">
                    <span className="rounded-full bg-spark px-3 py-1.5 text-ink">{image.category}</span>
                    {image.highlight && <span className="rounded-full bg-ink px-3 py-1.5 text-white">{image.highlight}</span>}
                  </span>
                </button>

                <div className="p-6">
                  <p className="mb-2 flex items-center gap-2 text-sm text-amber-text">
                    <i className="ri-calendar-line" aria-hidden="true"></i>
                    {image.date}
                  </p>
                  <h3 className={`mb-2 font-normal ${wide ? 'text-2xl' : 'text-lg'}`}>{image.title}</h3>
                  <p className="mb-3 flex items-start gap-2 text-sm font-medium">
                    <i className="ri-map-pin-line" aria-hidden="true"></i>
                    {image.location}
                  </p>
                  <p className="text-sm text-slate">{image.description}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <dl className="on-dark mt-14 grid gap-8 rounded-card bg-ink p-8 text-center text-white sm:grid-cols-3 md:p-12">
          {[
            { value: "100+", label: "Training Sessions", icon: "ri-presentation-line" },
            { value: "5,000", label: "Students Engaged", icon: "ri-user-star-line" },
            { value: "PAN India", label: "28 States Covered", icon: "ri-map-2-line" }
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <i className={`${stat.icon} mb-3 text-3xl text-spark`} aria-hidden="true"></i>
              <dd className="order-2 mt-1 text-sm text-mist">{stat.label}</dd>
              <dt className="order-1 font-display text-4xl font-normal"><CountUp value={stat.value} /></dt>
            </div>
          ))}
        </dl>
      </div>

      <Lightbox
        slides={shown.map((image) => ({ src: image.src, title: image.title, detail: image.description }))}
        index={open}
        onChange={setOpen}
      />
    </section>
  );
}