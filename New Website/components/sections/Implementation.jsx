"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { implementationData } from "@/data/content";

export default function Implementation() {
  const { eyebrow, heading, description, steps } = implementationData;

  return (
    <section
      id="implementation"
      className="py-16 md:py-24 bg-[#F8FAFD] border-t border-[#E2E8F0]"
    >
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="max-w-[760px] mb-12 md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            {heading}
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#4B5364] max-w-[680px]">
            {description}
          </p>
        </motion.div>

        {/* 4 Small, To-The-Point Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white border border-[#E2E8F0] hover:border-[#BACDFF] rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-[0_8px_20px_-6px_rgba(47,91,255,0.12)] group relative overflow-hidden"
              >
                {/* Subtle top accent bar */}
                <span className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#2F5BFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Top: Phase Pill + Step Number */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#2F5BFF] bg-[#EEF2FF] px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      <Clock className="w-3 h-3" />
                      <span>{step.phase}</span>
                    </span>
                    <span className="font-heading font-bold text-[14px] text-[#94A3B8]">
                      {step.num}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[17px] sm:text-[18px] font-heading font-semibold text-[#0B1020] mb-2 leading-snug group-hover:text-[#2F5BFF] transition-colors">
                    {step.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="text-[13.5px] leading-[1.6] text-[#4B5364] m-0">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlighted Scope & Rollout Callout */}
        <div className="mt-8 p-4 sm:p-5 bg-[#EEF2F6] border border-[#CBD5E1] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A1226] border border-[#CBD5E1] grid place-items-center shrink-0 shadow-xs">
              <Clock className="w-4 h-4 text-[#0A1226]" />
            </div>
            <p className="text-[13.5px] sm:text-[14px] text-[#0B1020] m-0 text-center sm:text-left">
              Product rollouts typically take <strong>six to ten weeks</strong>. Custom work is scoped individually.
            </p>
          </div>
          <Link
            href="#contact"
            className="btn pri inline-flex items-center gap-2 py-2.5 px-5 rounded-md text-[13.5px] font-medium whitespace-nowrap shrink-0 shadow-xs"
          >
            <span>Plan your rollout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
