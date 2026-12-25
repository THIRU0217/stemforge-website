import SectionHeading from '@/components/feature/SectionHeading';
import Ticks from '@/components/feature/Ticks';
export default function TeacherEnablement() {
  const supportFramework = [
    {
      title: 'Initial Training',
      subtitle: '40 Hours',
      description: 'Comprehensive onboarding program covering curriculum, equipment, and teaching methodologies',
      icon: 'ri-graduation-cap-line',
    },
    {
      title: 'Ongoing Workshops',
      subtitle: 'Monthly',
      description: 'Regular professional development sessions on new technologies and teaching strategies',
      icon: 'ri-calendar-event-line',
    },
    {
      title: 'Resource Library',
      subtitle: '1000+ Resources',
      description: 'Access to lesson plans, activity guides, videos, and assessment materials',
      icon: 'ri-book-open-line',
    },
    {
      title: 'Peer Community',
      subtitle: '500+ Teachers',
      description: 'Connect with fellow educators, share experiences, and collaborate on projects',
      icon: 'ri-team-line',
    },
    {
      title: 'Certification Programs',
      subtitle: 'Professional Growth',
      description: 'Earn recognized certifications in STEAM education and specialized technologies',
      icon: 'ri-award-line',
    },
    {
      title: '24/7 Support',
      subtitle: 'Always Available',
      description: 'Technical and pedagogical support through helpdesk, chat, and phone',
      icon: 'ri-customer-service-2-line',
    }
  ];

  const testimonials = [
    {
      name: 'Mrs. Kavita Sharma',
      subject: 'Science Teacher',
      school: 'Delhi Public School',
      quote: 'The training program transformed my teaching approach. I now feel confident integrating STEM activities into every lesson.',
      rating: 5
    },
    {
      name: 'Mr. Rajesh Kumar',
      subject: 'Computer Science Teacher',
      school: 'Ryan International',
      quote: 'The ongoing support and resource library have been invaluable. My students are more engaged than ever before.',
      rating: 5
    },
    {
      name: 'Ms. Priya Patel',
      subject: 'Mathematics Teacher',
      school: 'Kendriya Vidyalaya',
      quote: 'Being part of the teacher community has helped me grow professionally. The monthly workshops keep me updated with latest trends.',
      rating: 5
    }
  ];

  return (
    <section id="teacher-training" className="section border-y border-line bg-white">
      <div className="wrap">
        <SectionHeading
          title="Empowering Educators to Lead the STEAM Revolution"
          lead="A STEM teacher training program with continuous support, so teachers succeed with confidence"
        />

        {/* Hub and spokes */}
        <div className="mb-20 lg:mb-28">
          <div className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full bg-ink text-center text-white ring-4 ring-spark">
            <i className="ri-user-star-line mb-1 text-3xl text-spark" aria-hidden="true"></i>
            <div className="text-sm font-semibold">Teacher Success</div>
          </div>
          <div className="mx-auto h-10 w-px bg-ink/20" aria-hidden="true"></div>
          <div className="grid gap-5 border-t border-ink/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {supportFramework.map((item) => (
              <div key={item.title} className="card card-lift p-6 text-center">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-spark-soft">
                  <i className={`${item.icon} text-2xl`} aria-hidden="true"></i>
                </span>
                <h3 className="mb-1 text-lg font-normal">{item.title}</h3>
                <p className="mb-3 text-sm font-semibold text-amber-text">{item.subtitle}</p>
                <p className="text-sm text-slate">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mb-10 text-2xl font-normal">What Teachers Say</h3>
        <div className="mb-20 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="card flex flex-col p-7">
              <div className="mb-4 flex gap-1 text-amber-text">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill" aria-hidden="true"></i>
                ))}
              </div>
              <blockquote className="mb-6 flex-1">"{testimonial.quote}"</blockquote>
              <figcaption className="flex items-center gap-4 border-t border-line pt-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-spark font-display font-medium" aria-hidden="true">
                  {testimonial.name.replace(/^\w+\.\s/, '').split(' ').map((word) => word[0]).join('')}
                </span>
                <div className="text-sm">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-amber-text">{testimonial.subject}</p>
                  <p className="text-slate">{testimonial.school}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mb-10 text-2xl font-normal">Comprehensive Training Program</h3>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-card bg-paper p-8">
            <h4 className="mb-5 flex items-center gap-3 text-xl font-medium">
              <i className="ri-time-line" aria-hidden="true"></i>
              Initial Training (40 Hours)
            </h4>
            <Ticks
              items={[
                'STEAM pedagogy and teaching methodologies',
                'Equipment operation and safety protocols',
                'Curriculum mapping and lesson planning',
                'Assessment strategies and rubrics',
                'Classroom management for hands-on learning',
                'Digital tools and LMS navigation',
              ]}
            />
          </div>

          <div className="rounded-card bg-paper p-8">
            <h4 className="mb-5 flex items-center gap-3 text-xl font-medium">
              <i className="ri-refresh-line" aria-hidden="true"></i>
              Ongoing Support
            </h4>
            <Ticks
              items={[
                'Monthly professional development workshops',
                'Quarterly curriculum updates and new activities',
                'Access to 1000+ lesson plans and resources',
                'Peer collaboration platform',
                'Technical support helpdesk (24/7)',
                'Annual refresher training sessions',
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
