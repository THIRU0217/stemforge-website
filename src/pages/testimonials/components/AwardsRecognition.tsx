import SectionHeading from '@/components/feature/SectionHeading';
import CtaBand from '@/components/feature/CtaBand';
import { photo } from './galleryPhotos';

export default function AwardsRecognition() {
  const award = photo('award');

  return (
    <section className="section bg-paper">
      <div className="wrap">
        <SectionHeading
          eyebrow="Awards & Recognition"
          title={<>Excellence <span className="text-amber-text">Recognized</span></>}
          lead="Our commitment to quality STEAM education and industry-ready curriculum continues to earn recognition at the highest levels."
        />

        {/* Award feature panel */}
        <div className="on-dark mb-5 grid gap-8 rounded-card bg-ink p-5 text-white md:p-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={award.src}
                alt="Best Company of the Year 2025 Award — STEMForge Tech Labs"
                width={award.width}
                height={award.height}
                loading="lazy"
                className="h-auto w-full"
              />
            </div>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-spark px-4 py-2 text-sm font-semibold text-ink">
              <i className="ri-trophy-fill text-lg" aria-hidden="true"></i>
              Best Company of the Year — 2025
            </p>
            <p className="mt-4 text-sm font-semibold text-spark">Awarded by</p>
            <p className="text-lg font-semibold">Aram Virudhugal, Chennai</p>
          </div>

          <div>
            <h3 className="mb-4 text-3xl font-normal leading-tight">
              Best Company of the Year
              <span className="block text-spark">2025</span>
            </h3>
            <p className="mb-8 text-mist">
              STEMForge Tech Labs is honored to receive the <strong className="text-white">"Best Company of the Year – 2025"</strong> award by Aram Virudhugal, Chennai — a recognition of our dedication to delivering high-quality STEAM education with an industry-ready curriculum tailored for schools and colleges.
            </p>

            <ul className="space-y-3">
              {[
                { icon: "ri-medal-2-fill", title: "Best Company of the Year – 2025", desc: "Awarded by Aram Virudhugal, Chennai" },
                { icon: "ri-shield-check-fill", title: "ISO Certified Organization", desc: "Internationally recognized quality standards" },
                { icon: "ri-star-fill", title: "100% Satisfaction Rate", desc: "Among students, schools, and colleges" },
                { icon: "ri-lightbulb-flash-fill", title: "Industry-Ready Curriculum", desc: "Transforming classrooms into innovation hubs" }
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-spark text-ink">
                    <i className={`${item.icon} text-xl`} aria-hidden="true"></i>
                  </span>
                  <div className="text-sm">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-mist">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CtaBand>
          <p className="mx-auto mb-6 max-w-[60ch] font-display text-xl font-medium md:text-2xl">
            With our ISO Certification and this award, we continue our mission to transform classrooms into hubs of creativity, technology, and future-ready skills — achieving{" "}
            <span className="font-bold">100% satisfaction</span>{" "}
            among students, schools, and colleges.
          </p>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold">
            <i className="ri-building-4-line" aria-hidden="true"></i>
            STEMForge Tech Labs — Awarded 2025
          </p>
        </CtaBand>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {[
            { icon: "ri-trophy-fill", label: "Best Company of the Year", sub: "Aram Virudhugal, Chennai — 2025" },
            { icon: "ri-shield-check-fill", label: "ISO Certified", sub: "Internationally Accredited Quality" },
            { icon: "ri-group-fill", label: "100% Satisfaction", sub: "Students, Schools & Colleges" }
          ].map((badge) => (
            <div key={badge.label} className="card card-lift p-6 text-center">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-spark-soft">
                <i className={`${badge.icon} text-2xl`} aria-hidden="true"></i>
              </span>
              <p className="mb-1 font-semibold">{badge.label}</p>
              <p className="text-sm text-slate">{badge.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
