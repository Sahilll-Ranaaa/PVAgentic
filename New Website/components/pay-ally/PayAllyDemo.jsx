"use client";

import React, { useState } from "react";
import { Clock, Headphones, Lock, CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PayAllyDemo() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    consent: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          interest: "Pay-Ally Procure-to-Pay Demo",
        }),
      });
      setSubmitted(true);
      setFormData({ name: "", email: "", company: "", phone: "", message: "", consent: false });
    } catch (err) {
      console.warn("Demo submission error/fallback:", err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-20 md:py-28 bg-[#000000] text-white overflow-hidden relative">
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[360px] bg-[#8A2332]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Column */}
        <div>
          <span className="eyebrow text-[#8A2332]">Live Product Walkthrough</span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-heading font-medium tracking-tight text-white mb-5 leading-[1.15]">
            Ready to transform your procure-to-pay process?
          </h2>

          <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-[#C4C9D6] mb-8 max-w-[32em]">
            Schedule a personalized 30-minute walkthrough with a solutions lead. We will show you how Pay-Ally integrates with your ERP, automates 3-way matching, and safeguards cash outflows.
          </p>

          <ul className="flex flex-col gap-3.5 p-0 m-0 list-none text-[15px] text-[#E1E4EC]">
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#8A2332] shrink-0" />
              <span>A reply within one business day</span>
            </li>
            <li className="flex items-center gap-3">
              <Headphones className="w-5 h-5 text-[#8A2332] shrink-0" />
              <span>One call with a solutions lead, not a sales sequence</span>
            </li>
            <li className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-[#8A2332] shrink-0" />
              <span>NDA available on request</span>
            </li>
          </ul>
        </div>

        {/* Right Column: Demo Booking Form */}
        <div className="w-full max-w-[560px] lg:ml-auto">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 bg-[#0B0B0B] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
            <div>
              <label htmlFor="demo-name" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Full Name *
              </label>
              <input
                id="demo-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="demo-email" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                  Work Email *
                </label>
                <input
                  id="demo-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="demo-company" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                  Company *
                </label>
                <input
                  id="demo-company"
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company Name"
                  className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="demo-phone" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Phone Number
              </label>
              <input
                id="demo-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 (555) 000-0000"
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="demo-message" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Specific Procurement Challenge or System
              </label>
              <textarea
                id="demo-message"
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="e.g. automating 3-way matching with SAP S/4HANA across 4 legal entities"
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors resize-y min-h-[70px]"
              />
            </div>

            {/* Consent checkbox */}
            <div className="flex items-start gap-2.5 pt-0.5">
              <input
                id="pay-demo-consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="w-4 h-4 mt-0.5 rounded border-white/20 bg-[#121212] text-[#8A2332] focus:ring-0 cursor-pointer accent-[#8A2332] shrink-0"
              />
              <label
                htmlFor="pay-demo-consent"
                className="text-[12.5px] sm:text-[13px] text-[#A6AFC2] leading-snug cursor-pointer select-none"
              >
                I agree to receive communications regarding my enquiry and acknowledge the{" "}
                <a
                  href="https://thepvhub.com/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8A2332] hover:text-[#A1293B] hover:underline"
                >
                  Privacy Policy
                </a>
                . *
              </label>
            </div>

            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group w-full text-center font-semibold text-[15px] py-3.5 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Scheduling Walkthrough...</span>
                ) : (
                  <>
                    <span>Book a Demo</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3.5 rounded-lg border border-[#8A2332]/60 bg-[#8A2332]/20 text-white text-[13.5px] font-medium flex items-center gap-2.5"
                >
                  <CheckCircle className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
                  <span>Thank you! Your request has been received. Our team will contact you within one business day.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}

