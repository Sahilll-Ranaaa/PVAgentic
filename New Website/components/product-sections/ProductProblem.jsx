"use client";

import React from "react";
import { XCircle, CheckCircle, X, Check } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Side-by-side manual process vs product assurance comparison.
 */
export default function ProductProblem({ data }) {
  return (
    <section
      id="problem"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]"
    >
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">The Operational Problem</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            {data.problemTitle}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            {data.problemSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-[#FAFAFA] rounded-3xl p-7 sm:p-9 border border-[#E2E8F0] shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 pb-5 border-b border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B1020]">
                    {data.problemTraditionalTitle}
                  </h3>
                  <p className="text-[13px] text-[#64748B]">
                    {data.problemTraditionalSub}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                {data.problemTraditionalPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[#4B5364] text-[14.5px]"
                  >
                    <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-9 border-2 border-[#2F5BFF] shadow-[0_20px_50px_-15px_rgba(47,91,255,0.15)] flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-[#2F5BFF] text-white text-[10.5px] font-bold uppercase tracking-wider px-4 py-1 rounded-bl-xl">
              Audit-Ready Standard
            </div>

            <div>
              <div className="flex items-center gap-3.5 pb-5 border-b border-[#F1F5F9]">
                <div className="w-10 h-10 rounded-xl bg-[#2F5BFF] text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B1020]">
                    {data.problemModernTitle}
                  </h3>
                  <p className="text-[13px] text-[#2F5BFF] font-semibold">
                    {data.problemModernSub}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                {data.problemModernPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[#0B1020] text-[14.5px] font-medium"
                  >
                    <Check className="w-4.5 h-4.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
