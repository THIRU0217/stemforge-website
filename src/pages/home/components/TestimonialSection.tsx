import Mark from '@/components/feature/Mark';

export default function TestimonialSection() {
  return (
    <section className="section bg-white">
      <div className="wrap max-w-4xl text-center">
        <h2 className="h2 mb-10">What Our Students Say</h2>
        <figure className="card bg-paper px-6 py-10 md:px-14 md:py-14">
          <Mark className="mx-auto mb-6 h-8 w-8" />
          <blockquote className="font-display text-xl leading-relaxed md:text-2xl">
            “STEMForge transformed our classroom into a hub of innovation. The hands‑on
            robotics projects sparked curiosity and confidence in our students.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-slate">— Priya Sharma</figcaption>
        </figure>
      </div>
    </section>
  );
}
