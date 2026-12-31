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

export default function AiIntelligentAutomation({ bgClass = "bg-[#FFFFFF]" }) {
  const { eyebrow, heading, intro, solutions } = aiIntelligentAutomationData;

  return (
    <section
      id="ai-automation"
      className={`py-16 md:py-24 ${bgClass} border-t border-[#E5E5E5]`}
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
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#1C1A19] mb-3">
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
                className={`${spanClass} bg-white border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-200 hover:shadow-[0_10px_24px_-8px_rgba(138,35,50,0.12)] group`}
              >
                {/* Top accent line on hover */}
                <span className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#8A2332] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Top Bar: Compact Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#FDF2F4] text-[#8A2332] group-hover:bg-[#8A2332] group-hover:text-white grid place-items-center transition-colors duration-200">
                      <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-105" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-[17px] sm:text-[18px] font-heading font-semibold text-[#1C1A19] leading-snug mb-2 group-hover:text-[#8A2332] transition-colors">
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
