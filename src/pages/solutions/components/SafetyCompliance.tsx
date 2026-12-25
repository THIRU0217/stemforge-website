
import React from "react";

const CertificationShowcase: React.FC = () => {
  return (
    <section className="section bg-paper">
      <div className="wrap">
        <div className="on-dark rounded-card bg-ink p-8 text-center text-white md:p-12">
          <h2 className="mb-8 text-2xl font-normal md:text-3xl">Certified &amp; Recognized by Leading Organizations</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              "ISO 9001:2015 Certified",
              "STEM.org Accredited",
              "CBSE Approved",
              "Safety Compliant",
            ].map((cert) => (
              <li key={cert} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <i className="ri-verified-badge-fill mb-3 block text-4xl text-spark" aria-hidden="true"></i>
                <p className="font-semibold">{cert}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CertificationShowcase;
