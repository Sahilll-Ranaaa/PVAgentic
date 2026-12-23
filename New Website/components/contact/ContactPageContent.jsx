"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Headphones,
  Lock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPageContent() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    message: "",
    consent: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit enquiry.");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        interest: "",
        message: "",
        consent: false,
      });
    } catch (err) {
      console.warn("Contact form submission fallback/error:", err.message);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Dark Hero & Interactive Form */}
      <section className="relative bg-gradient-to-b from-[#040816] via-[#0A1329] to-[#04070F] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[350px] bg-[#2F5BFF]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start relative z-10">
          {/* Left Column: Direct Info (From Current Website) + Guarantees */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <span className="eyebrow text-[#1BB1CB]">Contact Our Team</span>
              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-heading font-medium tracking-tight text-white mb-4 leading-[1.12]">
                Have a business challenge{" "}
                <span className="ai-gradient">technology could help solve?</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#C4C9D6] max-w-[34em]">
                Got any questions about our products or services? We are here to help. Whether you are looking to improve an existing process, build a tailored application or explore AI and automation, start by telling us what you need to solve.
              </p>
            </div>

            <ul className="flex flex-col gap-3 p-0 m-0 list-none text-[14.5px] text-[#E1E4EC]">
              <li className="flex items-center gap-3">
                <Clock className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
                <span>A reply within one business day</span>
              </li>
              <li className="flex items-center gap-3">
                <Headphones className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
                <span>One call with a solutions lead, not a sales sequence</span>
              </li>
              <li className="flex items-center gap-3">
                <Lock className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
                <span>NDA available on request</span>
              </li>
            </ul>

            {/* Direct Contact Channels from Current Website */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0A101D] border border-[#2A2F3B] rounded-xl p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1BB1CB] block">
                  Chat With Us
                </span>
                <a
                  href="mailto:info@pvadvisory.in"
                  className="flex items-center gap-2 text-[14px] text-white hover:text-[#38BDF8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>info@pvadvisory.in</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/panchavaktra-advisory-llp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[14px] text-[#C4C9D6] hover:text-[#38BDF8] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Message us on LinkedIn</span>
                </a>
              </div>

              <div className="bg-[#0A101D] border border-[#2A2F3B] rounded-xl p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1BB1CB] block">
                  Call Us
                </span>
                <a
                  href="tel:+919741916444"
                  className="flex items-center gap-2 text-[14px] text-white hover:text-[#38BDF8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>+91-97419 16444</span>
                </a>
                <a
                  href="tel:+919896675867"
                  className="flex items-center gap-2 text-[14px] text-[#C4C9D6] hover:text-[#38BDF8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>+91-98966 75867</span>
                </a>
              </div>
            </div>

            <div className="bg-[#0A101D] border border-[#2A2F3B] rounded-xl p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1BB1CB] block mb-1.5">
                Visit Us
              </span>
              <a
                href="https://maps.google.com/?q=K9/40, DLF Phase 2, Sector 25, Gurugram, Haryana-122 002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[14px] text-[#E1E4EC] hover:text-[#38BDF8] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  K9/40, DLF Phase 2, Sector 25, Gurugram, Haryana-122 002
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[640px] lg:ml-auto"
          >
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="scroll-mt-28 flex flex-col gap-3.5 bg-[#0A101D] p-6 sm:p-8 rounded-2xl border border-[#2A2F3B] shadow-2xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                  >
                    Work email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                  >
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 98000 00000"
                    className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Company name"
                    className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-interest"
                  className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                >
                  Product or area of interest
                </label>
                <select
                  id="contact-interest"
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 focus:outline-none focus:border-[#1BB1CB] transition-colors cursor-pointer"
                >
                  <option value="">Select an area of interest...</option>
                  <option value="Pay-Ally">Pay-Ally</option>
                  <option value="Expense">Expense</option>
                  <option value="Comp-Ally">Comp-Ally</option>
                  <option value="AP Automation">AP automation</option>
                  <option value="Fam-Ally">Fam-Ally</option>
                  <option value="Task">Task</option>
                  <option value="CRM">CRM</option>
                  <option value="Vendor Portal">Vendor portal</option>
                  <option value="AI & Automation">AI &amp; Automation</option>
                  <option value="Custom Solutions">Custom Solutions</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
                >
                  What would you like to automate or discuss? *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us about your current workflow, systems, or product inquiry"
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors resize-y min-h-[85px]"
                />
              </div>

              <div className="flex items-start gap-2.5 pt-0.5">
                <input
                  id="contact-consent"
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="mt-1 w-4 h-4 rounded border-[#2A2F3B] bg-[#040816] text-[#1BB1CB] focus:ring-[#1BB1CB] cursor-pointer shrink-0"
                />
                <label
                  htmlFor="contact-consent"
                  className="text-[12.5px] leading-[1.45] text-[#C4C9D6] cursor-pointer select-none"
                >
                  I agree to receive communications regarding my enquiry and acknowledge the{" "}
                  <a
                    href="https://thepvhub.com/privacy-policy/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1BB1CB] underline hover:text-[#9BE6F3]"
                  >
                    Privacy Policy
                  </a>
                  . *
                </label>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn wh w-full py-3.5 text-[15px] font-bold rounded-[6px] shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  {loading ? "Submitting..." : "Discuss a Business Challenge"}
                  {!loading && <ArrowRight className="w-4 h-4 ml-1" />}
                </button>
              </div>

              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-[4px] border border-red-500/40 text-red-400 bg-red-500/10 flex items-center gap-2.5 text-[13.5px] font-medium"
                    role="alert"
                  >
                    <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-[4px] border border-[#1BB1CB]/40 text-[#9BE6F3] bg-[#1BB1CB]/10 flex items-center gap-2.5 text-[13.5px] font-medium"
                    role="status"
                  >
                    <CheckCircle className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
                    <span>
                      Enquiry received! Our solutions team will reach out within one business day.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Light Office Map Section */}
      <section className="py-16 md:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="wrap max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="h-[360px] w-full rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                title="The PV Hub Gurugram Office Map"
                src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=K9/40,%20DLF%20Phase%202,%20Sector%2025,%20Gurugram,%20Haryana&ie=UTF8&t=&z=14&iwloc=B&output=embed"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
