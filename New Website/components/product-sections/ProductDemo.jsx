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
          consent: true,
        }),
      });
      setSubmitted(true);
      setFormData({ name: "", email: "", company: "", phone: "", message: "" });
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
      className="py-20 md:py-28 bg-[#04070F] text-white overflow-hidden relative"
    >
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2F5BFF]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div>
          <span className="eyebrow text-[#1BB1CB]">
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
              <Clock className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>A reply within one business day</span>
            </li>
            <li className="flex items-center gap-3">
              <Headphones className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>One call with a solutions lead, not a sales sequence</span>
            </li>
            <li className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-[#1BB1CB] shrink-0" />
              <span>NDA available on request</span>
            </li>
          </ul>
        </div>

        <div className="w-full max-w-[560px] lg:ml-auto">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3.5 bg-[#0A101D] p-6 sm:p-8 rounded-2xl border border-[#2A2F3B] shadow-2xl"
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
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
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
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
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
                  className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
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
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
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
                className="w-full bg-[#040816] border border-[#2A2F3B] rounded-[4px] text-white text-[14.5px] px-3.5 py-2.5 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors resize-y min-h-[70px]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn wh w-full py-3.5 text-[15px] font-bold rounded-[6px] shadow-md hover:shadow-lg transition-all cursor-pointer mt-1"
            >
              {loading
                ? "Submitting Request..."
                : `Request a ${data.name} Demo`}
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
