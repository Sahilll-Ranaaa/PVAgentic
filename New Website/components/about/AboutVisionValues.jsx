"use client";

import React from "react";
import { Eye, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { aboutPageData } from "@/data/aboutData";

export default function AboutVisionValues() {
  return (
    <section
      id="values"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]"
    >
      <div className="wrap space-y-16">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {aboutPageData.visionMission.map((item, idx) => {
            const Icon = idx === 0 ? Eye : Compass;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-[#E5E5E5] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FDF2F4] text-[#8A2332] border border-[#F2D0D5] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[24px] font-heading font-semibold text-[#1C1A19] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.7] text-[#4B5364]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Core Values Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow text-[#8A2332]">Our Values</span>
            <h2 className="text-[30px] sm:text-[38px] font-heading font-medium tracking-tight text-[#1C1A19]">
              Principles that guide every engagement.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutPageData.values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white rounded-2xl p-6 border border-[#E5E5E5] shadow-xs flex items-start gap-4 hover:shadow-md transition-all"
              >
                <div
                  className="w-1.5 h-12 rounded-full shrink-0 mt-0.5"
                  style={{ backgroundColor: val.accent }}
                />
                <div>
                  <h3 className="text-[18px] font-heading font-semibold text-[#1C1A19] mb-1">
                    {val.title}
                  </h3>
                  <p className="text-[14px] text-[#555E70] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
