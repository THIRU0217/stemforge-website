import React, { useRef } from 'react';

export default function HeroSection() {
  const contactSectionRef = useRef<HTMLDivElement>(null);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!contactSectionRef.current) {
      console.warn('Contact section not found');
      return;
    }
    contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="career-guidance" className="bg-gray-50 py-20">
      {/* -------------------------------------------------
          Main container – this was the missing opening tag
      ------------------------------------------------- */}
      <div className="container mx-auto px-4">
        {/* -------------------------------------------------
            CTA Panel
        ------------------------------------------------- */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Schedule a Career Readiness Assessment for Your Students
          </h3>
          <p className="text-base text-purple-100 mb-8 max-w-2xl mx-auto">
            Discover how our career guidance program can prepare your students for future
            success
          </p>
          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-block px-7 py-3 bg-white text-purple-600 text-sm font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-xl whitespace-nowrap cursor-pointer"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
