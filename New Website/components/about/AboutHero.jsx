"use client";

import React from "react";
import { Sparkles, Users2, CheckCheck, Globe2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { aboutPageData } from "@/data/aboutData";

const pillarIcons = {
  users: Users2,
  check: CheckCheck,
  globe: Globe2,
};

const toneStyles = {
  blue: "bg-blue-50 text-[#2F5BFF] border-blue-100",
  purple: "bg-purple-50 text-[#7C3AED] border-purple-100",
  emerald: "bg-emerald-50 text-[#10B981] border-emerald-100",
};

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-b from-[#040816] via-[#0A1329] to-[#F8FAFC] text-white pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2F5BFF]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="wrap relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/25 px-4 py-1.5 rounded-full mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>{aboutPageData.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6"
        >
          {aboutPageData.headlineLead}{" "}
          <span className="ai-gradient">{aboutPageData.headlineAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-9 font-normal"
        >
          {aboutPageData.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <a
            href="#leadership"
            className="btn wh font-semibold text-[15px] px-8 py-3.5 rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.2)] inline-flex items-center gap-2"
          >
            <span>Meet Our Leadership</span>
            <ArrowRight className="w-4 h-4 text-[#0B1020]" />
          </a>
          <a
            href="#values"
            className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-[#334155] text-white hover:border-white transition-colors"
          >
            Vision &amp; Values
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4 text-slate-800">
          {aboutPageData.heroPillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.icon] || Users2;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-3.5 ${
                    toneStyles[pillar.tone] || toneStyles.blue
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-[#0B1020] block font-heading">
                  {pillar.title}
                </span>
                <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
                  {pillar.subtitle}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
