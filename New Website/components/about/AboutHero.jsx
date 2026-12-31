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
  blue: "bg-[#FDF2F4] text-[#8A2332] border-[#F2D0D5]",
  purple: "bg-purple-50 text-[#7C3AED] border-purple-100",
  emerald: "bg-emerald-50 text-[#10B981] border-emerald-100",
};

export default function AboutHero() {
  return (
    <section className="relative bg-[#000000] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 lg:pb-24 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="wrap relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6"
        >
          {aboutPageData.headlineLead}{" "}
          <span className="text-[#8A2332]">{aboutPageData.headlineAccent}</span>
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
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
          >
            <span>Meet Our Leadership</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#values"
            className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
          >
            Vision &amp; Values
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
          {aboutPageData.heroPillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.icon] || Users2;
            return (
              <div
                key={idx}
                className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-xl border bg-[#8A2332]/15 text-[#8A2332] border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                  {pillar.title}
                </span>
                <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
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
