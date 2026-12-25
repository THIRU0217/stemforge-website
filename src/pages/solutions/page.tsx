import { useEffect } from 'react';
import Footer from '../../components/feature/Footer';
import BackToTop from '../../components/feature/BackToTop';
import SolutionsHero from './components/SolutionsHero';
import SolutionsTabs from './components/SolutionsTabs';
import STEMLab from './components/STEMLab';
import AIRoboticsLab from './components/AIRoboticsLab';
import InnovationWorkshops from './components/InnovationWorkshops';
import TeacherEnablement from './components/TeacherEnablement';
import SafetyCompliance from './components/SafetyCompliance';

export default function Solutions() {
  useEffect(() => {
    const sectionId = sessionStorage.getItem('scrollToSection');
    if (sectionId) {
      sessionStorage.removeItem('scrollToSection');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const offset = 80;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <SolutionsHero />
      <SolutionsTabs />
      <STEMLab />
      <AIRoboticsLab />
      <InnovationWorkshops />
      <TeacherEnablement />
      <SafetyCompliance />
      <Footer />
      <BackToTop />
    </div>
  );
}
