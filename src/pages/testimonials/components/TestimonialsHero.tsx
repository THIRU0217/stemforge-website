import RevealWords from '@/components/feature/RevealWords';
import CountUp from '@/components/feature/CountUp';
import PageHero from '@/components/feature/PageHero';
import background from '@/assets/ai/hero-testimonials.webp';

export default function TestimonialsHero() {
  return (
    <PageHero image={background}>
      <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium">
        <i className="ri-star-fill text-spark" aria-hidden="true"></i>
        Trusted by Leading Institutions
      </p>

      <h1 className="h1 mb-6 max-w-[18ch]">
        <RevealWords>
          Success Stories That<br />
          <span className="text-spark">Inspire Change</span>
        </RevealWords>
      </h1>

      <p className="max-w-[60ch] text-base text-mist md:text-lg">
        Discover how schools, colleges, and corporate partners have transformed their STEAM education journey with STEMForge Tech Labs — real impact, measurable outcomes, and lasting partnerships.
      </p>

      <dl className="mt-14 flex flex-wrap gap-x-16 gap-y-6 border-t border-white/15 pt-8">
        {[
          { value: "5,000+", label: "Students Trained" },
          { value: "20+", label: "Workshops Conducted" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-sm text-mist">{stat.label}</dt>
            <dd className="font-display text-5xl font-normal text-spark"><CountUp value={stat.value} /></dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}
