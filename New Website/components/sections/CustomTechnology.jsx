"use client";

import {
  Code2,
  Workflow,
  Cpu,
  Layers,
  GitBranch,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { customTechData } from "@/data/content";
import { motion } from "framer-motion";
import Link from "next/link";

const iconMap = {
  Code2,
  Workflow,
  Cpu,
  Layers,
  GitBranch,
};

export default function CustomTechnology({ bgClass = "bg-[#FFFFFF]" }) {
  const { eyebrow, heading, intro, bullets } = customTechData;

  return (
    <section id="custom-technology" className={`py-20 md:py-28 ${bgClass} border-t border-[#E5E5E5]`}>
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Context */}
          <motion.div
            className="lg:sticky lg:top-[120px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#1C1A19] mb-5 leading-[1.18]">
              {heading}
            </h2>
            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#4B5364] mb-8 max-w-[520px]">
              {intro}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="#contact"
                className="btn pri inline-flex items-center gap-2 py-3.5 px-7 rounded-xl font-semibold text-[15px]"
              >
                <span>Discuss a Business Challenge</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick stats / trust strip */}
            <div className="mt-10 pt-8 border-t border-[#EDF2F7] grid grid-cols-2 gap-4">
              <div>
                <span className="block text-[24px] font-bold text-[#1C1A19] font-heading">
                  100%
                </span>
                <span className="text-[13px] text-[#64748B] font-medium">
                  Tailored to your architecture
                </span>
              </div>
              <div>
                <span className="block text-[24px] font-bold text-[#8A2332] font-heading">
                  Audit-Ready
                </span>
                <span className="text-[13px] text-[#64748B] font-medium">
                  Enterprise governance built-in
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 5 Solution Cards */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {bullets.map((bullet, idx) => {
              const Icon = iconMap[bullet.icon] || Workflow;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:bg-white hover:shadow-[0_12px_28px_-8px_rgba(138,35,50,0.12)] group"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* Icon Container */}
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E5E5] text-[#8A2332] group-hover:bg-[#8A2332] group-hover:text-white group-hover:border-[#8A2332] grid place-items-center shrink-0 transition-colors duration-200 shadow-xs">
                      <Icon className="w-5 h-5 transition-transform group-hover:scale-105" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-[18px] sm:text-[19px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-[1.3]">
                          {bullet.title}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 opacity-80" />
                      </div>

                      <p className="text-[14.5px] leading-[1.6] text-[#4B5364] m-0">
                        {bullet.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

