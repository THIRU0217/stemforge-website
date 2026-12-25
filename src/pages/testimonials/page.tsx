import TestimonialsHero from "./components/TestimonialsHero";
import SchoolProgram, { schools } from "../../components/feature/SchoolProgram";
import OurJourney from "./components/OurJourney";
import TrainingGallery from "./components/TrainingGallery";
import AwardsRecognition from "./components/AwardsRecognition";
import CorporateTestimonials from "./components/CorporateTestimonials";
import Footer from '../../components/feature/Footer';
import BackToTop from '../../components/feature/BackToTop';

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-paper">
      <main>
      <TestimonialsHero />
      <OurJourney />
      <section id="school-programs" className="section border-y border-line bg-white">
        <div className="wrap space-y-20 lg:space-y-28">
          {schools.map((school) => (
            <SchoolProgram key={school.id} school={school} />
          ))}
        </div>
      </section>
      <TrainingGallery />
      <AwardsRecognition />
      <CorporateTestimonials />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
