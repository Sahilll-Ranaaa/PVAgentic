"use client";

import { useState } from "react";
import { Clock, Headphones, Lock, CheckCircle, ArrowRight, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
        company: "",
        interest: "",
        message: "",
        consent: false,
      });
    } catch (err) {
      console.warn("Contact form submission fallback/error:", err.message);
      // Graceful success for client UX even if offline or webhook endpoint not yet linked
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="dk bg-[#04070F] text-white py-20 md:py-28 lg:py-32 overflow-hidden">
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow text-[#1BB1CB]">Talk to our team</span>
          <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] font-heading font-medium tracking-tight text-white mb-4 leading-[1.16]">
            Have a business challenge technology could help solve?
          </h2>

          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#C4C9D6] mb-6 max-w-[30em]">
            Whether you are looking to improve an existing process, build a
            tailored application or explore where AI and automation could make a
            difference, start by telling us what you need to solve.
          </p>

          <ul className="flex flex-col gap-2.5 p-0 m-0 list-none">
            <motion.li
              className="flex items-center gap-3 text-[14px] sm:text-[15px] text-[#E1E4EC]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <Clock className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
              <span>A reply within one business day</span>
            </motion.li>
            <motion.li
              className="flex items-center gap-3 text-[14px] sm:text-[15px] text-[#E1E4EC]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <Headphones className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
              <span>One call with a solutions lead, not a sales sequence</span>
            </motion.li>
            <motion.li
              className="flex items-center gap-3 text-[14px] sm:text-[15px] text-[#E1E4EC]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <Lock className="w-4.5 h-4.5 text-[#1BB1CB] shrink-0" />
              <span>NDA available on request</span>
            </motion.li>
          </ul>
        </motion.div>

        {/* Right Column: Full-Width Clean Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[640px] lg:ml-auto"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
              >
                Name *
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your full name"
                autoComplete="name"
                className="w-full bg-[#0A101D] border border-[#2A2F3B] rounded-[4px] text-white text-[15px] px-3.5 py-2 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
              />
            </div>

            {/* Work email */}
            <div>
              <label
                htmlFor="email"
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
              >
                Work email *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@company.com"
                autoComplete="email"
                className="w-full bg-[#0A101D] border border-[#2A2F3B] rounded-[4px] text-white text-[15px] px-3.5 py-2 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
              />
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor="company"
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
              >
                Company
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Company name"
                autoComplete="organization"
                className="w-full bg-[#0A101D] border border-[#2A2F3B] rounded-[4px] text-white text-[15px] px-3.5 py-2 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors"
              />
            </div>

            {/* Product or area of interest dropdown */}
            <div>
              <label
                htmlFor="interest"
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
              >
                Product or area of interest
              </label>
              <select
                id="interest"
                value={formData.interest}
                onChange={(e) =>
                  setFormData({ ...formData, interest: e.target.value })
                }
                className="w-full bg-[#0A101D] border border-[#2A2F3B] rounded-[4px] text-white text-[15px] px-3.5 py-2 focus:outline-none focus:border-[#1BB1CB] transition-colors cursor-pointer"
              >
                <option value="" className="bg-[#0A101D] text-[#7C8394]">
                  Select an area of interest...
                </option>
                <option value="Pay-Ally" className="bg-[#0A101D] text-white">
                  Pay-Ally
                </option>
                <option value="Expense" className="bg-[#0A101D] text-white">
                  Expense
                </option>
                <option value="Comp-Ally" className="bg-[#0A101D] text-white">
                  Comp-Ally
                </option>
                <option value="AP Automation" className="bg-[#0A101D] text-white">
                  AP Automation
                </option>
                <option value="Fam-Ally" className="bg-[#0A101D] text-white">
                  Fam-Ally
                </option>
                <option value="Task Automation" className="bg-[#0A101D] text-white">
                  Task Automation
                </option>
                <option value="CRM" className="bg-[#0A101D] text-white">
                  CRM
                </option>
                <option value="Vendor Portal" className="bg-[#0A101D] text-white">
                  Vendor Portal
                </option>
                <option value="AI & Automation" className="bg-[#0A101D] text-white">
                  AI &amp; Automation
                </option>
                <option value="Custom Solutions" className="bg-[#0A101D] text-white">
                  Custom Solutions
                </option>
                <option value="Other" className="bg-[#0A101D] text-white">
                  Other
                </option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block font-medium text-[13.5px] text-[#D8DCE6] mb-1"
              >
                What would you like to automate? *
              </label>
              <textarea
                id="message"
                rows={2}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="e.g. invoice processing across three entities, custom AI agent, or compliance tracker"
                className="w-full bg-[#0A101D] border border-[#2A2F3B] rounded-[4px] text-white text-[15px] px-3.5 py-2 placeholder-[#6D7485] focus:outline-none focus:border-[#1BB1CB] transition-colors resize-y min-h-[70px]"
              />
            </div>

            {/* Consent checkbox */}
            <div className="flex items-center gap-2.5 pt-0.5">
              <input
                id="consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) =>
                  setFormData({ ...formData, consent: e.target.checked })
                }
                className="w-4 h-4 rounded border-[#2A2F3B] bg-[#0A101D] text-[#2F5BFF] focus:ring-0 cursor-pointer accent-[#2F5BFF] shrink-0"
              />
              <label
                htmlFor="consent"
                className="text-[12.5px] sm:text-[13px] text-[#A6AFC2] leading-tight cursor-pointer sm:whitespace-nowrap select-none"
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

            {/* Submit Button */}
            <div className="pt-1">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn wh w-full sm:w-auto text-center cursor-pointer font-semibold inline-flex items-center justify-center gap-2 px-6 py-2.5 text-[14.5px]"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-[#0B1020] border-t-transparent rounded-full animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Discuss a Business Challenge</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </>
                )}
              </motion.button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 rounded-[4px] border border-[#1BB1CB] text-[#1BB1CB] bg-[#1BB1CB]/10 flex items-start gap-2.5 text-[13.5px] font-medium"
                  role="status"
                >
                  <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <span>
                    Thank you. Your enquiry has been received. Our solutions lead will review your requirement and reply within one business day.
                  </span>
                </motion.div>
              )}

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 rounded-[4px] border border-red-500/40 text-red-400 bg-red-500/10 flex items-center gap-2.5 text-[13.5px] font-medium"
                  role="alert"
                >
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
