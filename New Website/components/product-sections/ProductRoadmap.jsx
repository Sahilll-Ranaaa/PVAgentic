"use client";

import React from "react";
import { Check, Clock } from "lucide-react";
import { motion } from "framer-motion";

/**
 * 5-phase horizontal implementation rollout roadmap.
 */
export default function ProductRoadmap({ data }) {
  return (
    <section
      id="roadmap"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]"
    >
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow text-[#8A2332]">Implementation Roadmap</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            {data.roadmapTitle}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            {data.roadmapSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {data.roadmapPhases.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#FAFAFA] rounded-2xl p-5 sm:p-6 border border-[#E5E5E5] shadow-xs hover:border-[#8A2332]/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8A2332] mb-3">
                  <Clock className="w-3 h-3" />
                  <span>{p.phase}</span>
                </div>

                <h3 className="text-[19px] font-bold text-[#1C1A19] mb-1 font-heading">
                  {p.title}
                </h3>
                <p className="text-[12.5px] font-semibold text-[#8A2332] mb-3">
                  {p.subtitle}
                </p>

                <p className="text-[13px] text-[#555E70] leading-relaxed mb-4">
                  {p.desc}
                </p>

                <ul className="space-y-2 list-none p-0 m-0 border-t border-[#E5E5E5] pt-3 text-[12px] text-[#262C3C]">
                  {p.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#8A2332] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
