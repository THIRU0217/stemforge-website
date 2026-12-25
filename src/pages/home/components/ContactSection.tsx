import { useState } from 'react';
import { sendEmailsInSequence } from '@/utils/emailService';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function ContactSection() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    schoolName: '', board: '', studentStrength: '', currentInfrastructure: '',
    solutionsInterested: [] as string[], budgetRange: '', timeline: '',
    principalName: '', designation: '', email: '', phone: '', address: '',
    preferredDate: '', preferredTime: '', notes: ''
  });
  const [emailTouched, setEmailTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const emailError = emailTouched && formData.email.length > 0 && !isValidEmail(formData.email);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      solutionsInterested: prev.solutionsInterested.includes(value)
        ? prev.solutionsInterested.filter(item => item !== value)
        : [...prev.solutionsInterested, value]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(formData.email)) { setEmailTouched(true); return; }
    setIsSubmitting(true);
    try {
      const formBody = new URLSearchParams();
      Object.entries(formData).forEach(([k, v]) =>
        formBody.append(k, Array.isArray(v) ? v.join(', ') : v)
      );
      const response = await fetch('https://readdy.ai/api/form/d5jm5qpugl990ce155v0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody.toString(),
      });
      if (response.ok) {
        await sendEmailsInSequence({
          subject: `New Consultation Request - ${formData.schoolName}`,
          formType: 'Schedule Consultation',
          replyTo: formData.email,
          fields: {
            'School Name': formData.schoolName, 'Board': formData.board,
            'Student Strength': formData.studentStrength, 'Current Infrastructure': formData.currentInfrastructure,
            'Solutions Interested': formData.solutionsInterested.join(', '), 'Budget Range': formData.budgetRange,
            'Implementation Timeline': formData.timeline, 'Principal Name': formData.principalName,
            'Designation': formData.designation, 'Email': formData.email, 'Phone': formData.phone,
            'Address': formData.address, 'Preferred Date': formData.preferredDate,
            'Preferred Time': formData.preferredTime, 'Notes': formData.notes || 'N/A',
          },
        });
        setSubmitStatus('success');
        setFormData({ schoolName: '', board: '', studentStrength: '', currentInfrastructure: '',
          solutionsInterested: [], budgetRange: '', timeline: '', principalName: '', designation: '',
          email: '', phone: '', address: '', preferredDate: '', preferredTime: '', notes: '' });
        setEmailTouched(false);
        setCurrentStep(1);
      } else { setSubmitStatus('error'); }
    } catch { setSubmitStatus('error'); }
    finally { setIsSubmitting(false); }
  };

  const nextStep = () => {
    if (currentStep === 3) { setEmailTouched(true); if (!isValidEmail(formData.email)) return; }
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => { if (currentStep > 1) setCurrentStep(currentStep - 1); };

  const inputCls = "w-full rounded-full border border-slate/70 bg-cloud px-5 py-3 text-base focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink";
  const selectCls = `${inputCls} cursor-pointer`;

  return (
    <section id="contact" className="section bg-paper">
      <div className="wrap">
        <div className="mb-12 lg:mb-16">
          <h2 className="h2 mb-4">Schedule Your Consultation</h2>
          <p className="lead">
            Take the first step towards transforming your school into a STEAM innovation hub
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="card p-6 md:p-10">
              {/* Progress */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  {[1, 2, 3, 4].map((step) => (
                    <div key={step} className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>
                      <div className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${currentStep >= step ? 'bg-spark text-ink' : 'bg-line text-slate'}`}>
                        {currentStep > step ? <i className="ri-check-line text-lg"></i> : step}
                      </div>
                      {step < 4 && (
                        <div className="flex-1 h-1 mx-2 overflow-hidden rounded-full bg-line">
                          <div className={`h-full origin-left bg-spark transition-transform duration-500 ${currentStep > step ? 'scale-x-100' : 'scale-x-0'}`}></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between gap-2 text-xs font-medium text-slate">
                  <span>School Details</span><span>Requirements</span><span>Contact Info</span><span>Timeline</span>
                </div>
              </div>

              <form id="consultation-form" data-readdy-form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="cf-schoolName" className="block text-sm font-semibold mb-2">School Name *</label>
                      <input id="cf-schoolName" type="text" name="schoolName" value={formData.schoolName} onChange={handleInputChange} required className={inputCls} placeholder="Enter your school name" />
                    </div>
                    <div>
                      <label htmlFor="cf-board" className="block text-sm font-semibold mb-2">Board Affiliation *</label>
                      <select id="cf-board" name="board" value={formData.board} onChange={handleInputChange} required className={selectCls}>
                        <option value="">Select Board</option>
                        {['CBSE','ICSE','State Board','IB','Other'].map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cf-studentStrength" className="block text-sm font-semibold mb-2">Student Strength *</label>
                      <select id="cf-studentStrength" name="studentStrength" value={formData.studentStrength} onChange={handleInputChange} required className={selectCls}>
                        <option value="">Select Range</option>
                        {['Less than 500','500-1000','1000-2000','2000+'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Current STEAM Infrastructure *</label>
                      <div className="space-y-3">
                        {['None','Basic','Advanced'].map(opt => (
                          <label key={opt} className="flex items-center cursor-pointer">
                            <input type="radio" name="currentInfrastructure" value={opt} checked={formData.currentInfrastructure === opt} onChange={handleInputChange} required className="h-5 w-5 cursor-pointer accent-ink" />
                            <span className="ml-3 text-sm">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Solutions Interested In * (Select all that apply)</label>
                      <div className="space-y-3">
                        {['STEM Lab','AI & Robotics Lab','Innovation Workshops','Career Guidance'].map(opt => (
                          <label key={opt} className="flex items-center cursor-pointer">
                            <input type="checkbox" checked={formData.solutionsInterested.includes(opt)} onChange={() => handleCheckboxChange(opt)} className="h-5 w-5 cursor-pointer accent-ink" />
                            <span className="ml-3 text-sm">{opt === 'STEM Lab' ? 'STEAM Lab' : opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cf-budgetRange" className="block text-sm font-semibold mb-2">Budget Range *</label>
                      <select id="cf-budgetRange" name="budgetRange" value={formData.budgetRange} onChange={handleInputChange} required className={selectCls}>
                        <option value="">Select Range</option>
                        {['5-10 Lakhs','10-20 Lakhs','20-30 Lakhs','30+ Lakhs'].map(b => <option key={b} value={b}>₹{b}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cf-timeline" className="block text-sm font-semibold mb-2">Implementation Timeline *</label>
                      <select id="cf-timeline" name="timeline" value={formData.timeline} onChange={handleInputChange} required className={selectCls}>
                        <option value="">Select Timeline</option>
                        <option value="Immediate">Immediate (Within 1 month)</option>
                        <option value="3 months">Within 3 months</option>
                        <option value="6 months">Within 6 months</option>
                        <option value="Next academic year">Next Academic Year</option>
                      </select>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="cf-principalName" className="block text-sm font-semibold mb-2">Principal/Decision Maker Name *</label>
                      <input id="cf-principalName" type="text" name="principalName" value={formData.principalName} onChange={handleInputChange} required className={inputCls} placeholder="Enter full name" />
                    </div>
                    <div>
                      <label htmlFor="cf-designation" className="block text-sm font-semibold mb-2">Designation *</label>
                      <input id="cf-designation" type="text" name="designation" value={formData.designation} onChange={handleInputChange} required className={inputCls} placeholder="e.g., Principal, Director" />
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="block text-sm font-semibold mb-2">Email Address *</label>
                      <input id="cf-email"
                        type="text" name="email" value={formData.email}
                        onChange={handleInputChange} onBlur={() => setEmailTouched(true)} required
                        className={`w-full rounded-full border px-5 py-3 text-base transition-colors focus:outline-none focus:ring-2 ${emailError ? 'border-red-600 bg-red-50 focus:ring-red-600' : 'border-slate/70 bg-cloud focus:border-ink focus:ring-ink'}`}
                        placeholder="your.email@school.com"
                      />
                      {emailError && <p className="mt-1.5 flex items-center gap-1 text-sm text-red-700"><i className="ri-error-warning-fill"></i> Invalid email address</p>}
                    </div>
                    <div>
                      <label htmlFor="cf-phone" className="block text-sm font-semibold mb-2">Phone Number *</label>
                      <input id="cf-phone" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className={inputCls} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label htmlFor="cf-address" className="block text-sm font-semibold mb-2">School Address *</label>
                      <textarea id="cf-address" name="address" value={formData.address} onChange={handleInputChange} required rows={3} maxLength={500} className={`${inputCls} !rounded-card`} placeholder="Complete address with city and state"></textarea>
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="cf-preferredDate" className="block text-sm font-semibold mb-2">Preferred Consultation Date *</label>
                      <input id="cf-preferredDate" type="date" name="preferredDate" value={formData.preferredDate} onChange={handleInputChange} required min={new Date().toISOString().split('T')[0]} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="cf-preferredTime" className="block text-sm font-semibold mb-2">Preferred Time Slot *</label>
                      <select id="cf-preferredTime" name="preferredTime" value={formData.preferredTime} onChange={handleInputChange} required className={selectCls}>
                        <option value="">Select Time</option>
                        <option value="9:00 AM - 11:00 AM">9:00 AM – 11:00 AM</option>
                        <option value="11:00 AM - 1:00 PM">11:00 AM – 1:00 PM</option>
                        <option value="2:00 PM - 4:00 PM">2:00 PM – 4:00 PM</option>
                        <option value="4:00 PM - 6:00 PM">4:00 PM – 6:00 PM</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cf-notes" className="block text-sm font-semibold mb-2">Additional Notes</label>
                      <textarea id="cf-notes" name="notes" value={formData.notes} onChange={handleInputChange} rows={4} maxLength={500} className={`${inputCls} !rounded-card`} placeholder="Any specific requirements or questions..."></textarea>
                      <p className="text-xs text-slate text-right mt-1">{formData.notes.length}/500</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-8 gap-3 border-t border-line pt-6">
                  {currentStep > 1 && (
                    <button type="button" onClick={prevStep} className="btn btn-outline whitespace-nowrap">
                      <i className="ri-arrow-left-line mr-1"></i> Back
                    </button>
                  )}
                  {currentStep < 4 ? (
                    <button type="button" onClick={nextStep} className="btn btn-spark ml-auto whitespace-nowrap">
                      Next <i className="ri-arrow-right-line ml-1"></i>
                    </button>
                  ) : (
                    <button type="submit" disabled={isSubmitting} className="btn btn-spark ml-auto">
                      {isSubmitting ? 'Submitting...' : 'Schedule Consultation'}
                    </button>
                  )}
                </div>

                {submitStatus === 'success' && (
                  <div role="status" className="mt-5 rounded-xl border border-spark bg-spark-soft p-4 text-sm">
                    <i className="ri-checkbox-circle-fill mr-2"></i>
                    Thank you! We&apos;ll contact you shortly to confirm your consultation.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                    <i className="ri-error-warning-fill mr-2"></i>
                    Something went wrong. Please try again or contact us directly.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="on-dark rounded-card bg-ink p-8 text-white lg:sticky lg:top-24">
              <h3 className="text-xl font-normal mb-6">What Happens Next?</h3>
              <div className="space-y-5 mb-8">
                {[
                  { icon: 'ri-phone-line', title: 'Confirmation Call', desc: "We'll call within 24 hours to confirm your consultation" },
                  { icon: 'ri-presentation-line', title: 'Detailed Presentation', desc: "Customized proposal based on your school's needs" },
                  { icon: 'ri-file-list-3-line', title: 'Implementation Plan', desc: 'Complete roadmap with timeline and investment details' }
                ].map((s, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 text-spark flex items-center justify-center flex-shrink-0">
                      <i className={`${s.icon} text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-0.5">{s.title}</h4>
                      <p className="text-xs text-mist">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/15 pt-5 space-y-3">
                <h4 className="font-medium text-sm mb-3">Or Contact Us Directly</h4>
                <a href="tel:+917826019010" className="flex items-center gap-3 transition-colors hover:text-spark text-sm break-all">
                  <i className="ri-phone-fill text-lg"></i><span>+91 7826019010</span>
                </a>
                <a href="mailto:info@stemforgetechlabs.in" className="flex items-center gap-3 transition-colors hover:text-spark text-sm break-all">
                  <i className="ri-mail-fill text-lg"></i><span>info@stemforgetechlabs.in</span>
                </a>
                <a href="https://wa.me/917826019010" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-spark text-sm break-all">
                  <i className="ri-whatsapp-fill text-lg"></i><span>WhatsApp Us</span>
                </a>
                <div className="text-xs text-mist mt-3">
                  <strong>Office Hours:</strong><br />
                  Mon–Fri: 9:00 AM – 6:00 PM<br />
                  Sat: 10:00 AM – 4:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            { href: 'https://wa.me/917826019010', external: true, icon: 'ri-whatsapp-fill', title: 'Chat with Us', desc: 'Quick responses on WhatsApp', value: '+91 7826019010' },
            { href: 'mailto:info@stemforgetechlabs.in', icon: 'ri-mail-fill', title: 'Email Us', desc: 'Send detailed inquiry', value: 'info@stemforgetechlabs.in' },
            { href: 'tel:+917826019010', icon: 'ri-phone-fill', title: 'Call Us', desc: 'Speak to our consultant', value: '+91 7826019010' },
          ].map((card) => (
            <a
              key={card.title}
              href={card.href}
              {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card card-lift block p-6"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-spark-soft">
                <i className={`${card.icon} text-xl`} aria-hidden="true"></i>
              </span>
              <h4 className="mb-1 font-display text-lg font-medium">{card.title}</h4>
              <p className="mb-2 text-sm text-slate">{card.desc}</p>
              <p className="break-all text-sm font-semibold text-amber-text">{card.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
