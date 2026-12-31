"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Layers,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { selectedWorkData } from "@/data/content";

export default function CaseStudiesContent() {
  const { eyebrow, heading, intro, projects } = selectedWorkData;
  const [activeId, setActiveId] = useState(projects[0].id);
  const currentProject =
    projects.find((p) => p.id === activeId) || projects[0];

  return (
    <>
      {/* Hero Section */}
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
            Measurable finance &amp; operational{" "}
            <span className="text-[#8A2332]">transformation in production</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-10 font-normal"
          >
            {intro}
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              <span>Discuss Your Use Case</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#engagements"
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
            >
              Browse Case Studies
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                Up to 85%
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                Faster Approval &amp; Close Cycles
              </span>
            </div>

            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                4–10 Weeks
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                From Requirement to Live Deployment
              </span>
            </div>

            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                100% Verified
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                Unbroken Audit Trails Across Entities
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2-Column Case Study Showcase (Matches New Website Product Workspace Pattern) */}
      <section
        id="engagements"
        className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]"
      >
        <div className="wrap">
          <div className="max-w-3xl mb-12">
            <span className="eyebrow text-[#8A2332]">{heading}</span>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
              Select an engagement to explore impact &amp; architecture.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#4B5364]">
              Click through our enterprise implementations across procure-to-pay, AI finance copilots, cash application, manufacturing intelligence, and statutory governance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 lg:gap-8 items-start">
            {/* Left Engagement Selector List */}
            <nav
              aria-label="Case study selector"
              className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-3 space-y-1.5"
            >
              {projects.map((proj, idx) => {
                const isActive = activeId === proj.id;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveId(proj.id)}
                    className={`w-full text-left p-3.5 rounded-xl transition-all flex items-center gap-3.5 relative cursor-pointer ${
                      isActive
                        ? "bg-white border border-[#D8E2F0] shadow-[0_8px_22px_-6px_rgba(138,35,50,0.16)]"
                        : "border border-transparent hover:bg-white/70"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] bg-[#8A2332] rounded-r" />
                    )}

                    <span
                      className={`w-8 h-8 rounded-lg font-heading text-[12.5px] font-bold grid place-items-center shrink-0 ${
                        isActive
                          ? "bg-[#FDF2F4] text-[#8A2332]"
                          : "bg-white border border-[#E5E5E5] text-[#64748B]"
                      }`}
                    >
                      {num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <strong
                        className={`block text-[14px] font-semibold truncate ${
                          isActive ? "text-[#8A2332]" : "text-[#1C1A19]"
                        }`}
                      >
                        {proj.tab}
                      </strong>
                      <span className="block text-[11.5px] text-[#64748B] truncate">
                        {proj.sector}
                      </span>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive
                          ? "text-[#8A2332] translate-x-0.5"
                          : "text-[#94A3B8] opacity-60"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right Active Engagement Stage */}
            <div className="bg-white border border-[#E5E5E5] rounded-3xl p-6 sm:p-9 lg:p-10 shadow-[0_16px_40px_-16px_rgba(11,16,32,0.08)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-8"
                >
                  {/* Top Header */}
                  <div className="space-y-4">
                    <h3 className="text-[28px] sm:text-[36px] font-heading font-semibold tracking-tight text-[#1C1A19] leading-tight">
                      {currentProject.title}
                    </h3>

                    <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#4B5364]">
                      {currentProject.description}
                    </p>
                  </div>

                  {/* Measured Outcome Highlight */}
                  <div className="flex items-start gap-3 text-[14px] font-medium text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] p-4 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>
                      <strong>Measured Outcome:</strong>{" "}
                      {currentProject.resultLine}
                    </span>
                  </div>

                  {/* 3 Metric KPI Tiles */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {currentProject.stats.map((stat, sIdx) => (
                      <div
                        key={sIdx}
                        className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E5E5E5]"
                      >
                        <span className="block font-heading font-bold text-[28px] sm:text-[32px] text-[#8A2332] leading-none mb-2">
                          {stat.value}
                        </span>
                        <span className="block text-[13px] font-medium text-[#555E70]">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 3-Stage Architecture Pipeline */}
                  <div className="pt-2 border-t border-[#E5E5E5] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#1C1A19]">
                        <Layers className="w-4 h-4 text-[#8A2332]" />
                        Solution Architecture Flow
                      </span>
                      <span className="text-[12px] font-medium text-[#64748B]">
                        3-Stage Live Execution
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentProject.pipeline.map((step, stIdx) => (
                        <div
                          key={stIdx}
                          className="bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 border border-[#E5E5E5] flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-[11px] font-semibold tracking-wide text-[#8A2332]">
                                {step.num}
                              </span>
                              <span className="text-[10px] font-semibold bg-white border border-[#E5E5E5] text-[#059669] px-2 py-0.5 rounded-full">
                                {step.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-[15px] text-[#1C1A19]">
                              {step.title}
                            </h4>
                            <p className="text-[13px] text-[#555E70] leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
