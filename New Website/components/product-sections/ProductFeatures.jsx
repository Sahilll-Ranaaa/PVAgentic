"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProductIcon, previewBadgeToneClasses } from "./productIcons";

/**
 * Interactive pill-tab capability showcase section.
 */
export default function ProductFeatures({ data }) {
  const [activeTab, setActiveTab] = useState(data.features[0].id);
  const activeFeature =
    data.features.find((f) => f.id === activeTab) || data.features[0];

  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Platform Capabilities</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            {data.featuresHeading}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            {data.featuresSubheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-5xl mx-auto mb-10">
          {data.features.map((feat) => {
            const Icon = getProductIcon(feat.icon);
            const isActive = activeTab === feat.id;

            return (
              <motion.button
                key={feat.id}
                onClick={() => setActiveTab(feat.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-[13.5px] transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? "bg-[#0B1020] text-white border-[#0B1020] shadow-md ring-2 ring-[#2F5BFF]/30"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0B1020] hover:bg-[#F8FAFC]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-[#38BDF8]" : feat.color
                  }`}
                />
                <span>{feat.title}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-6 space-y-5 text-left">
                <span className="inline-block text-[11.5px] font-bold uppercase tracking-wider text-[#2F5BFF] bg-[#2F5BFF]/10 px-3 py-1 rounded-full border border-[#2F5BFF]/20">
                  {activeFeature.tag}
                </span>

                <h3 className="text-[26px] sm:text-[32px] font-heading font-medium tracking-tight text-[#0B1020] leading-snug">
                  {activeFeature.title}
                </h3>

                <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#555E70]">
                  {activeFeature.desc}
                </p>

                <ul className="space-y-3 pt-2 list-none p-0 m-0">
                  {activeFeature.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14px] text-[#262C3C]"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs">
                <div className="bg-white rounded-xl p-5 border border-slate-200 text-left space-y-3.5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-[11.5px] font-bold text-[#2F5BFF] uppercase tracking-wider">
                      {activeFeature.previewTitle}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        previewBadgeToneClasses[
                          activeFeature.previewBadgeTone
                        ] || previewBadgeToneClasses.blue
                      }`}
                    >
                      {activeFeature.previewBadge}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {activeFeature.previewRows.map((r, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-[12.5px]"
                      >
                        <span className="text-slate-600 font-medium">
                          {r.label}
                        </span>
                        <span className="font-bold text-slate-900 text-right">
                          {r.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
