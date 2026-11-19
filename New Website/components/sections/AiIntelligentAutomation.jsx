"use client";

import {
  Scale,
  CreditCard,
  ShieldAlert,
  TrendingUp,
  Bot,
  Sparkles,
} from "lucide-react";
import { aiIntelligentAutomationData } from "@/data/content";
import { motion } from "framer-motion";

const iconMap = {
  Scale,
  CreditCard,
  ShieldAlert,
  TrendingUp,
  Bot,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function AiIntelligentAutomation() {
  const { eyebrow, heading, intro, solutions } = aiIntelligentAutomationData;

  return (
    <section
      id="ai-automation"
      className="py-16 md:py-24 bg-[#FFFFFF] border-t border-[#E2E8F0]"
    >
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="max-w-[760px] mb-10 md:mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#0B1020] mb-3">
            {heading}
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#4B5364] max-w-[640px]">
            {intro}
          </p>
        </motion.div>

        {/* 5 Solutions Grid: 3 cards in row 1 (span 2 each), 2 cards in row 2 (span 3 each) */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {solutions.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            // First 3 cards span 2 columns on lg, last 2 cards span 3 columns on lg
            const spanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`${spanClass} bg-white border border-[#E2E6EF] hover:border-[#BACDFF] rounded-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-200 hover:shadow-[0_10px_24px_-8px_rgba(47,91,255,0.12)] group`}
              >
                {/* Top accent line on hover */}
                <span className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#2F5BFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Top Bar: Compact Icon + Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#EEF2FF] text-[#2F5BFF] group-hover:bg-[#2F5BFF] group-hover:text-white grid place-items-center transition-colors duration-200">
                      <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-105" />
                    </div>
                    <span className="text-[10.5px] font-bold tracking-[0.04em] text-[#64748B] bg-[#F1F5F9] px-2.5 py-0.5 rounded uppercase">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[17px] sm:text-[18px] font-heading font-semibold text-[#0B1020] leading-snug mb-2 group-hover:text-[#2F5BFF] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[13.5px] leading-[1.6] text-[#4B5364] m-0">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
