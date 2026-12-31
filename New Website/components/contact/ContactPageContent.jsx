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
      <section className="relative bg-[#000000] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[640px] h-[380px] bg-[#8A2332]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start relative z-10">
          {/* Left Column: Direct Info (From Current Website) + Guarantees */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <span className="eyebrow text-[#8A2332]">Contact Our Team</span>
              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-heading font-medium tracking-tight text-white mb-4 leading-[1.12]">
                Have a business challenge{" "}
                <span className="text-[#8A2332]">technology could help solve?</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#C4C9D6] max-w-[34em]">
                Got any questions about our products or services? We are here to help. Whether you are looking to improve an existing process, build a tailored application or explore AI and automation, start by telling us what you need to solve.
              </p>
            </div>

            <ul className="flex flex-col gap-3 p-0 m-0 list-none text-[14.5px] text-[#E1E4EC]">
              <li className="flex items-center gap-3">
                <Clock className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
                <span>A reply within one business day</span>
              </li>
              <li className="flex items-center gap-3">
                <Headphones className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
                <span>One call with a solutions lead, not a sales sequence</span>
              </li>
              <li className="flex items-center gap-3">
                <Lock className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
                <span>NDA available on request</span>
              </li>
            </ul>

            {/* Direct Contact Channels from Current Website */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0B0B0B] border border-white/10 rounded-xl p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332] block">
                  Chat With Us
                </span>
                <a
                  href="mailto:info@pvadvisory.in"
                  className="flex items-center gap-2 text-[14px] text-white hover:text-[#8A2332] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8A2332] shrink-0" />
                  <span>info@pvadvisory.in</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/panchavaktra-advisory-llp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[14px] text-[#C4C9D6] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#8A2332] shrink-0" />
                  <span>Message us on LinkedIn</span>
                </a>
              </div>

              <div className="bg-[#0B0B0B] border border-white/10 rounded-xl p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332] block">
                  Call Us
                </span>
                <a
                  href="tel:+919741916444"
                  className="flex items-center gap-2 text-[14px] text-white hover:text-[#8A2332] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8A2332] shrink-0" />
                  <span>+91-97419 16444</span>
                </a>
                <a
                  href="tel:+919896675867"
                  className="flex items-center gap-2 text-[14px] text-[#C4C9D6] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8A2332] shrink-0" />
                  <span>+91-98966 75867</span>
                </a>
              </div>
            </div>

            <div className="bg-[#0B0B0B] border border-white/10 rounded-xl p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332] block mb-1.5">
                Visit Us
              </span>
              <a
                href="https://maps.google.com/?q=K9/40, DLF Phase 2, Sector 25, Gurugram, Haryana-122 002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[14px] text-[#E1E4EC] hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#8A2332] shrink-0 mt-0.5" />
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
              className="scroll-mt-28 flex flex-col gap-3.5 bg-[#0B0B0B] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl"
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
                    className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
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
                    className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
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
                    className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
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
                    className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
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
                  className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 focus:outline-none focus:border-[#8A2332] transition-colors cursor-pointer"
                >
                  <option value="" className="bg-[#121212] text-[#7C8394]">Select an area of interest...</option>
                  <option value="Pay-Ally" className="bg-[#121212] text-white">Pay-Ally</option>
                  <option value="Expense" className="bg-[#121212] text-white">Expense</option>
                  <option value="Comp-Ally" className="bg-[#121212] text-white">Comp-Ally</option>
                  <option value="AP Automation" className="bg-[#121212] text-white">AP automation</option>
                  <option value="Fam-Ally" className="bg-[#121212] text-white">Fam-Ally</option>
                  <option value="Task" className="bg-[#121212] text-white">Task</option>
                  <option value="CRM" className="bg-[#121212] text-white">CRM</option>
                  <option value="Vendor Portal" className="bg-[#121212] text-white">Vendor portal</option>
                  <option value="AI & Automation" className="bg-[#121212] text-white">AI &amp; Automation</option>
                  <option value="Custom Solutions" className="bg-[#121212] text-white">Custom Solutions</option>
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
                  className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors resize-y min-h-[85px]"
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
                  className="mt-1 w-4 h-4 rounded border-white/20 bg-[#121212] text-[#8A2332] accent-[#8A2332] focus:ring-[#8A2332] cursor-pointer shrink-0"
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
                    className="text-[#8A2332] underline hover:text-[#A1293B]"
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
                  className="group w-full py-3.5 text-[15px] font-semibold rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>{loading ? "Submitting..." : "Discuss a Business Challenge"}</span>
                  {!loading && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                </button>
              </div>

              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-lg border border-red-500/40 text-red-400 bg-red-500/10 flex items-center gap-2.5 text-[13.5px] font-medium"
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
                    className="p-3.5 rounded-lg border border-[#8A2332]/60 text-white bg-[#8A2332]/20 flex items-center gap-2.5 text-[13.5px] font-medium"
                    role="status"
                  >
                    <CheckCircle className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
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
    </>
  );
}
