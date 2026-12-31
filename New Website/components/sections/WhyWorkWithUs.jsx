"use client";

import { motion } from "framer-motion";
import { Users, Compass, Layers, CheckCircle2 } from "lucide-react";
import { whyWorkWithUsData } from "@/data/content";

const iconMap = {
  Users,
  Compass,
  Layers,
  CheckCircle2,
};

export default function WhyWorkWithUs({ bgClass = "bg-[#FFFFFF]" }) {
  const { eyebrow, heading, intro, points } = whyWorkWithUsData;

  return (
    <section
      id="why-us"
      className={`py-16 md:py-24 ${bgClass} border-t border-[#E5E5E5]`}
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
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            {heading}
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#4B5364] max-w-[680px]">
            {intro}
          </p>
        </motion.div>

        {/* 4 Simple, Elegant Step Cards in a single row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((p, idx) => {
            const Icon = iconMap[p.icon] || CheckCircle2;

            return (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-[0_12px_28px_-8px_rgba(138,35,50,0.12)] group relative overflow-hidden"
              >
                {/* Subtle top accent line on hover */}
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#8A2332] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Top: Icon + Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF2F4] text-[#8A2332] group-hover:bg-[#8A2332] group-hover:text-white grid place-items-center transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-heading font-bold text-[18px] text-[#94A3B8]">
                      {p.num}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[18px] sm:text-[19px] font-heading font-semibold text-[#1C1A19] leading-snug mb-2.5 group-hover:text-[#8A2332] transition-colors">
                    {p.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] leading-[1.6] text-[#4B5364] m-0">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
