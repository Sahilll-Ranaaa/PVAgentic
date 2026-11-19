"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqsData } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#F5F5F5] border-t border-[#E2E6EF]">
      <div className="wrap">
        <motion.div
          className="max-w-[760px] mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Frequently Asked Questions</span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[52px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            What buyers ask before the first call.
          </h2>
        </motion.div>

        <div className="max-w-[880px] divide-y divide-[#D6D9E0] border-y border-[#D6D9E0]">
          {faqsData.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-6 flex items-center justify-between text-left gap-4 font-semibold text-[17px] sm:text-[18px] text-[#0B1020] focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="group-hover:text-[#2F5BFF] transition-colors">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-[#2F5BFF]" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[15px] sm:text-[16px] text-[#4B5364] leading-[1.65] max-w-[46em]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
