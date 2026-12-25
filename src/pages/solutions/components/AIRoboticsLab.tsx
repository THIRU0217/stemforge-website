import Mark from '@/components/feature/Mark';
import Ticks from '@/components/feature/Ticks';
import ImageNote from '@/components/feature/ImageNote';
import BuildRover from './rover/BuildRover';
import labPhoto from '@/assets/ai/ai-robotics.webp';
import { useNavigate } from 'react-router-dom';

export default function AIRoboticsLab() {
  const navigate = useNavigate();

  const goToConsultation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sessionStorage.setItem('scrollToSection', 'contact');
    navigate('/');
  };
  const features = [
    {
      icon: 'ri-robot-2-line',
      title: 'Advanced Robotics Kits',
      description: 'Industry-standard robotics platforms for hands-on learning'
    },
    {
      icon: 'ri-brain-line',
      title: 'AI Programming Tools',
      description: 'Machine learning platforms and AI development environments'
    },
    {
      icon: 'ri-code-s-slash-line',
      title: 'Coding Platforms',
      description: 'Python, JavaScript, and block-based programming tools'
    },
    {
      icon: 'ri-cpu-line',
      title: 'IoT Devices',
      description: 'Sensors, microcontrollers, and smart device kits'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'International Certifications',
      description: 'Microsoft, Google, and STEM.org recognized certificates'
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance Support',
      description: 'Annual maintenance and equipment replacement included'
    }
  ];

  const technologies = [
    { name: 'Robotics', icon: 'ri-robot-line' },
    { name: 'Artificial Intelligence', icon: 'ri-brain-line' },
    { name: 'Machine Learning', icon: 'ri-line-chart-line' },
    { name: 'IoT & Sensors', icon: 'ri-sensor-line' },
    { name: '3D Printing', icon: 'ri-printer-line' },
    { name: 'Drone Technology', icon: 'ri-flight-takeoff-line' }
  ];

  return (
    <section id="ai-robotics" className="on-dark section bg-ink text-white">
      <div className="wrap">
        <div className="mb-16 grid items-center gap-10 lg:mb-24 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <img
              src={labPhoto}
              alt="AI & Robotics Lab"
              width={800}
              height={592}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-card object-cover"
            />
            <ImageNote />
          </div>

          <div>
            <p className="eyebrow !text-spark">
              <Mark onDark />
              Future-Ready Technology
            </p>
            <h2 className="h2 mb-5">AI &amp; Robotics Lab</h2>
            <p className="lead mb-7 !text-mist">
              An AI and robotics lab for schools that prepares students for the future with cutting-edge AI, robotics and IoT technologies, developing critical thinking and innovation skills.
            </p>

            <Ticks
              onDark
              className="mb-8 text-sm text-mist"
              items={[
                'Industry-standard robotics platforms and AI tools',
                'Hands-on projects in machine learning and automation',
                'IoT device programming and smart systems',
                'International certification programs',
                'Competition preparation and mentorship',
              ]}
            />

            <div className="mb-6 rounded-card border border-white/15 border-l-4 !border-l-spark bg-white/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-spark">Investment Range</p>
              <p className="my-1 font-display text-4xl font-normal">₹12-25 Lakhs</p>
              <p className="text-sm text-mist">Includes equipment, software licenses, and training</p>
            </div>

            <a href="/#contact" onClick={goToConsultation} className="btn btn-spark">
              Get Custom Quote
            </a>
          </div>
        </div>

        <BuildRover />

        <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card-lift rounded-card border border-white/10 bg-white/5 p-6">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-spark text-ink">
                <i className={`${feature.icon} text-2xl`} aria-hidden="true"></i>
              </span>
              <h3 className="mb-2 text-lg font-normal">{feature.title}</h3>
              <p className="text-sm text-mist">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-card bg-white p-6 text-ink md:p-10">
          <h3 className="mb-8 text-2xl font-normal">Technologies Covered</h3>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {technologies.map((tech) => (
              <li key={tech.name} className="text-center">
                <span className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-spark">
                  <i className={`${tech.icon} text-3xl`} aria-hidden="true"></i>
                </span>
                <p className="text-sm font-semibold">{tech.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
