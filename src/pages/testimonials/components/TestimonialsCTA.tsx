import { useState, useRef } from "react";
import { sendAdminEmail } from "@/utils/emailService";

export default function TestimonialsCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    role: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Valid email is required.";
    if (!formData.phone.trim() || !/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, "")))
      newErrors.phone = "Valid 10-digit Indian mobile number required.";
    if (!formData.institution.trim()) newErrors.institution = "Institution name is required.";
    if (!formData.role.trim()) newErrors.role = "Please select your role.";
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam check
    if (formData.honeypot) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    const body = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      institution: formData.institution,
      role: formData.role,
      message: formData.message,
    });

    try {
      const res = await fetch("https://readdy.ai/api/form/d7b2madfnvpdigusq1gg", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (res.ok) {
        // Send admin notification email
        await sendAdminEmail({
          subject: `Free Consultation Request from ${formData.institution}`,
          formType: 'Free Consultation CTA',
          replyTo: formData.email,
          fields: {
            'Name': formData.name,
            'Email': formData.email,
            'Phone': formData.phone,
            'Institution': formData.institution,
            'Role': formData.role,
            'Requirements': formData.message || 'N/A',
          },
        });
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", institution: "", role: "", message: "", honeypot: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const openChatbot = () => {
    const btn = document.querySelector<HTMLElement>("#vapi-widget-floating-button");
    if (btn) btn.click();
  };

  return (
    <section className="py-24 bg-gradient-to-br from-green-900 via-green-800 to-teal-900 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6">
              <i className="ri-sparkling-line text-yellow-400"></i>
              <span className="text-white text-sm font-medium">Join Our Growing Institutions</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your
              <span className="text-green-300"> Institution?</span>
            </h2>

            <p className="text-base text-green-100 mb-8 leading-relaxed">
              Join the growing community of schools, colleges, and corporations that have elevated their STEM education programs with STEMForge Tech Labs.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { icon: "ri-shield-check-line", label: "NEP 2020 Aligned" },
                { icon: "ri-customer-service-2-line", label: "24/7 Support" },
                { icon: "ri-award-line", label: "Certified Programs" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-green-200">
                  <i className={`${item.icon} text-xl`}></i>
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "30 min", label: "Response Time", icon: "ri-time-line" },
                { value: "100%", label: "Free Consultation", icon: "ri-customer-service-line" },
                { value: "12 Month", label: "Full Support", icon: "ri-shield-star-line" },
                { value: "0 Cost", label: "Pilot Program Options", icon: "ri-money-rupee-circle-line" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20"
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-3">
                    <i className={`${stat.icon} text-xl text-white`}></i>
                  </div>
                  <div className="text-base font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-green-200 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={openChatbot}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white text-sm font-medium rounded-xl hover:bg-white/20 transition-all cursor-pointer whitespace-nowrap"
            >
              <i className="ri-robot-2-line text-lg"></i>
              Or Chat with Our AI Assistant
            </button>
          </div>

          {/* Right Content - Lead Form */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {status === "success" ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-double-line text-3xl text-emerald-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">We Got Your Request!</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Thank you for reaching out. Our team will contact you within <strong>30 minutes</strong> during business hours.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-emerald-600 bg-emerald-50 rounded-xl px-4 py-3">
                  <i className="ri-mail-check-line text-lg"></i>
                  A confirmation has been sent to your email.
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm text-gray-500 underline cursor-pointer hover:text-gray-700"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Get a Free Consultation</h3>
                  <p className="text-gray-500 text-sm">Fill in your details and we&apos;ll reach out within 30 minutes.</p>
                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  data-readdy-form
                  noValidate
                  className="space-y-4"
                >
                  {/* Honeypot - hidden from real users */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Dr. Rajesh Kumar"
                      className={`w-full px-4 py-3 text-sm rounded-xl border ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200"} focus:outline-none focus:border-emerald-500 transition-colors`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@institution.edu"
                        className={`w-full px-4 py-3 text-sm rounded-xl border ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200"} focus:outline-none focus:border-emerald-500 transition-colors`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile"
                        maxLength={10}
                        className={`w-full px-4 py-3 text-sm rounded-xl border ${errors.phone ? "border-red-400 bg-red-50" : "border-gray-200"} focus:outline-none focus:border-emerald-500 transition-colors`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Institution */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Institution Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="institution"
                      value={formData.institution}
                      onChange={handleChange}
                      placeholder="e.g. St. Mary&apos;s Higher Secondary School"
                      className={`w-full px-4 py-3 text-sm rounded-xl border ${errors.institution ? "border-red-400 bg-red-50" : "border-gray-200"} focus:outline-none focus:border-emerald-500 transition-colors`}
                    />
                    {errors.institution && <p className="text-red-500 text-xs mt-1">{errors.institution}</p>}
                  </div>

                  {/* Role */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Your Role <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 text-sm rounded-xl border ${errors.role ? "border-red-400 bg-red-50" : "border-gray-200"} focus:outline-none focus:border-emerald-500 transition-colors bg-white cursor-pointer`}
                    >
                      <option value="">Select your role</option>
                      <option value="Principal / Director">Principal / Director</option>
                      <option value="Teacher / Faculty">Teacher / Faculty</option>
                      <option value="Corporate HR / CSR">Corporate HR / CSR</option>
                      <option value="College Dean / HOD">College Dean / HOD</option>
                      <option value="Government Official">Government Official</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Your Requirements <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your institution&apos;s STEM needs..."
                      rows={3}
                      maxLength={500}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                    <p className="text-xs text-gray-400 text-right">{formData.message.length}/500</p>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 text-sm"
                  >
                    {status === "submitting" ? (
                      <>
                        <i className="ri-loader-4-line animate-spin text-lg"></i>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <i className="ri-send-plane-fill text-lg"></i>
                        Send My Enquiry
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p className="text-red-500 text-xs text-center">
                      Something went wrong. Please try again or email us at info@stemforgetechlabs.in
                    </p>
                  )}

                  <p className="text-xs text-gray-400 text-center">
                    By submitting, you agree to be contacted by STEMForge Tech Labs. We respect your privacy.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Bottom Trust Bar */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-green-200 text-sm">
              Trusted by leading educational institutions and corporations across India
            </p>
            <div className="flex items-center gap-8">
              {["CBSE", "ICSE", "AICTE", "UGC"].map((org, idx) => (
                <div key={idx} className="text-white/60 font-semibold text-sm">
                  {org}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
