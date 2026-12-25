import React, { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import SteamSpark from './components/SteamSpark';
import ProgramRobot from './components/program-robot/ProgramRobot';
import AskTheAI from './components/AskTheAI';
import SolutionsShowcase from './components/SolutionsShowcase';
import StudentsInAction from './components/StudentsInAction';
import WhySTEMForge from './components/WhySTEMForge';
import AboutSection from './components/AboutSection';
import MissionVision from './components/MissionVision';
import NEPAlignment from './components/NEPAlignment';
import StudentOutcomes from './components/StudentOutcomes';
import TestimonialSection from './components/TestimonialSection';
import ContactSection from './components/ContactSection';
import Footer from '../../components/feature/Footer';
import { scrollToSection } from '../../utils/scrollToSection';

export default function HomePage() {
  useEffect(() => {
    // Arriving from another page (session storage) or on a direct /#section link.
    const sectionId = sessionStorage.getItem('scrollToSection') || window.location.hash.slice(1);
    if (sectionId) {
      sessionStorage.removeItem('scrollToSection');
      setTimeout(() => scrollToSection(sectionId), 100);
    }
  }, []);

  return (
    <main className="min-h-screen">
      <HeroSection />
      <SteamSpark />
      <ProgramRobot />
      <AskTheAI />
      <SolutionsShowcase />
      <StudentsInAction />
      <WhySTEMForge />
      <AboutSection />
      <MissionVision />
      <NEPAlignment />
      <StudentOutcomes />
      <TestimonialSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
