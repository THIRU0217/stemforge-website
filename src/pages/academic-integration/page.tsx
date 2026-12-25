import { useEffect } from 'react';
import Footer from '../../components/feature/Footer';
import BackToTop from '../../components/feature/BackToTop';
import IntegrationHero from './components/IntegrationHero';
import TwelveMonthRoadmap from './components/TwelveMonthRoadmap';
import NepCbse from './components/NepCbse';
import ImplementationTimeline from './components/ImplementationTimeline';
import SchoolBranding from './components/SchoolBranding';
import FAQSection from './components/FAQSection';

export default function AcademicIntegration() {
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
      <IntegrationHero />
      <TwelveMonthRoadmap />
      <NepCbse />
      <ImplementationTimeline />
      <SchoolBranding />
      <FAQSection />
      <Footer />
      <BackToTop />
    </div>
  );
}
