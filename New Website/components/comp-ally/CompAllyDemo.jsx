"use client";

import React, { useState } from "react";
import { Clock, Headphones, Lock, CheckCircle, ArrowRight } from "lucide-react";

export default function CompAllyDemo() {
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
          interest: "Comp-Ally Compliance Tracking Demo",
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
    <section id="demo" className="py-20 md:py-28 bg-[#04070F] text-white overflow-hidden relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2F5BFF]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Column */}
        <div>
          <span className="eyebrow text-[#1BB1CB]">Live Product Walkthrough</span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-heading font-medium tracking-tight text-white mb-5 leading-[1.15]">
            Ready to stay ahead of every compliance?
          </h2>

          <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-[#C4C9D6] mb-8 max-w-[32em]">
            Schedule a 30-minute walkthrough with our team. We will show you how Comp-Ally sets up your compliance calendar, automates due-date escalations, and delivers consolidated leadership reporting.
          </p>

          <ul className="flex flex-col gap-3.5 p-0 m-0 list-none text-[15px] text-[#E1E4EC]">
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>A reply within one business day</span>
            </li>
            <li className="flex items-center gap-3">
              <Headphones className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>Dedicated Relationship Manager support</span>
            </li>
            <li className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>NDA available on request</span>
            </li>
          </ul>
        </div>

        {/* Right Column: Demo Booking Form */}
        <div className="w-full max-w-[560px] lg:ml-auto">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 bg-[#0A101D] p-6 sm:p-8 rounded-2xl border border-[#2A2F3B] shadow-2xl">
            <div>
              <label htmlFor="comp-demo-name" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Full Name *
              </label>
              <input
                id="comp-demo-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="comp-demo-email" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                  Work Email *
                </label>
                <input
                  id="comp-demo-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="comp-demo-company" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                  Company *
                </label>
                <input
                  id="comp-demo-company"
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company Name"
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="comp-demo-phone" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Phone Number
              </label>
              <input
                id="comp-demo-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 (555) 000-0000"
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="comp-demo-message" className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5">
                Entities, States &amp; Compliance Categories
              </label>
              <textarea
                id="comp-demo-message"
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="e.g. tracking Tax, Company Law & Labour filings across 4 entities and 6 states"
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors resize-y min-h-[70px]"
              />
            </div>

            {/* Consent checkbox */}
            <div className="flex items-start gap-2.5 pt-0.5">
              <input
                id="comp-demo-consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="w-4 h-4 mt-0.5 rounded border-[#2A2F3B] bg-[#040816] text-[#2F5BFF] focus:ring-0 cursor-pointer accent-[#2F5BFF] shrink-0"
              />
              <label
                htmlFor="comp-demo-consent"
                className="text-[12.5px] sm:text-[13px] text-[#A6AFC2] leading-snug cursor-pointer select-none"
              >
                I agree to receive communications regarding my enquiry and acknowledge the{" "}
                <a
                  href="https://thepvhub.com/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1BB1CB] hover:underline"
                >
                  Privacy Policy
                </a>
                . *
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn wh w-full py-3.5 text-[15px] font-bold rounded-[6px] shadow-md hover:shadow-lg transition-all cursor-pointer mt-1"
            >
              {loading ? "Submitting Request..." : "Book a Demo"}
              {!loading && <ArrowRight className="w-4 h-4 ml-1" />}
            </button>

            {submitted && (
              <div
                className="p-3.5 rounded-[6px] border border-[#1BB1CB]/40 text-[#9BE6F3] bg-[#1BB1CB]/10 flex items-center gap-2.5 text-[13.5px] font-medium mt-1"
                role="status"
              >
                <CheckCircle className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
                <span>
                  Demo request received! Our team will reach out within one business day.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
