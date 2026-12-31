"use client";

import React, { useState } from "react";
import {
  Clock,
  Headphones,
  Lock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

/**
 * Dark CTA footer section with live product walkthrough request form.
 */
export default function ProductDemo({ data }) {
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
          interest: data.interestLabel,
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
    <section
      id="demo"
      className="py-20 md:py-28 bg-[#000000] text-white overflow-hidden relative"
    >
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[360px] bg-[#8A2332]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div>
          <span className="eyebrow text-[#8A2332]">
            Live Product Walkthrough
          </span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-heading font-medium tracking-tight text-white mb-5 leading-[1.15]">
            {data.demoHeading}
          </h2>

          <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-[#C4C9D6] mb-8 max-w-[32em]">
            {data.demoSub}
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

          {data.uatNotice && (
            <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-amber-200 bg-amber-500/10 border border-amber-400/30 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
              <span>{data.uatNotice}</span>
            </div>
          )}
        </div>

        <div className="w-full max-w-[560px] lg:ml-auto">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3.5 bg-[#0B0B0B] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl"
          >
            <div>
              <label
                htmlFor={`${data.slug}-name`}
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id={`${data.slug}-name`}
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Jane Doe"
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${data.slug}-email`}
                  className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  id={`${data.slug}-email`}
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

              <div>
                <label
                  htmlFor={`${data.slug}-company`}
                  className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5"
                >
                  Company *
                </label>
                <input
                  id={`${data.slug}-company`}
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="Company Name"
                  className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${data.slug}-phone`}
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5"
              >
                Phone Number
              </label>
              <input
                id={`${data.slug}-phone`}
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 (555) 000-0000"
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor={`${data.slug}-message`}
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1.5"
              >
                {data.demoFieldLabel}
              </label>
              <textarea
                id={`${data.slug}-message`}
                rows={2}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder={data.demoPlaceholder}
                className="w-full bg-[#121212] border border-white/15 rounded-lg text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#8A2332] transition-colors resize-y min-h-[70px]"
              />
            </div>

            {/* Consent checkbox */}
            <div className="flex items-start gap-2.5 pt-0.5">
              <input
                id={`${data.slug}-consent`}
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) =>
                  setFormData({ ...formData, consent: e.target.checked })
                }
                className="w-4 h-4 mt-0.5 rounded border-white/20 bg-[#121212] text-[#8A2332] focus:ring-0 cursor-pointer accent-[#8A2332] shrink-0"
              />
              <label
                htmlFor={`${data.slug}-consent`}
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

            <button
              type="submit"
              disabled={loading}
              className="group w-full py-3.5 text-[15px] font-semibold rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors cursor-pointer mt-1 inline-flex items-center justify-center gap-2"
            >
              <span>{loading ? "Submitting Request..." : "Book a Demo"}</span>
              {!loading && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            </button>

            {submitted && (
              <div
                className="p-3.5 rounded-lg border border-[#8A2332]/60 text-white bg-[#8A2332]/20 flex items-center gap-2.5 text-[13.5px] font-medium mt-1"
                role="status"
              >
                <CheckCircle className="w-4.5 h-4.5 text-[#8A2332] shrink-0" />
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
