"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  BellRing,
  Sparkles,
  ArrowRight,
  Download,
  MailCheck,
  FolderLock,
  Lock,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

const dashboardViews = [
  {
    id: "overview",
    label: "Overview & Risk",
    src: "/assets/comp-ally-overview.png",
    alt: "Comp-Ally Dashboard showing My Tasks, Compliance Overview, Risk Profile, By Department, and Categories",
  },
  {
    id: "locations",
    label: "Locations & Ageing",
    src: "/assets/comp-ally-locations.png",
    alt: "Comp-Ally Dashboard showing By Location, Person Performance, and Ageing Analysis",
  },
  {
    id: "register",
    label: "Compliance Register",
    src: "/assets/comp-ally-register.png",
    alt: "Comp-Ally Dashboard showing Issues Requiring Attention and Compliance Register table",
  },
];

export default function CompAllyHero() {
  const [activeView, setActiveView] = useState(dashboardViews[0].id);
  const currentView =
    dashboardViews.find((v) => v.id === activeView) || dashboardViews[0];

  return (
    <section className="relative bg-gradient-to-b from-[#040816] via-[#0A1329] to-[#F8FAFC] text-white pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2F5BFF]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="wrap relative z-10 text-center">
        {/* Top Centered Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/25 px-4 py-1.5 rounded-full mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>Cloud-Based Compliance Tracking Software</span>
        </motion.div>

        {/* Hero Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6"
        >
          Never miss a statutory deadline—automate alerts,{" "}
          <span className="ai-gradient">escalations &amp; proof storage</span>
        </motion.h1>

        {/* Hero Subtitle (Picked from Current Website Comp-Ally Page) */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-9 font-normal"
        >
          Track compliance tasks across entities and states, send automatic due-date alerts and reviewer escalations, store all documentary proofs in one vault, and share consolidated status reports with leadership.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <a
              href="#demo"
              className="btn wh font-semibold text-[15px] px-8 py-3.5 rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.2)] inline-flex items-center gap-2"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 text-[#0B1020]" />
            </a>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <a
              href="/assets/Brochures/Comp-Ally Brochure.pdf"
              download="Comp-Ally Brochure.pdf"
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-[#334155] text-white hover:border-white transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Brochure</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Trust Badges Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13.5px] text-[#94A3B8] font-medium mb-16"
        >
          <span className="flex items-center gap-2">
            <BellRing className="w-4 h-4 text-[#38BDF8]" />
            Automated Due-Date Alerts
          </span>
          <span className="flex items-center gap-2">
            <MailCheck className="w-4 h-4 text-[#10B981]" />
            Reviewer Escalation Paths
          </span>
          <span className="flex items-center gap-2">
            <FolderLock className="w-4 h-4 text-[#818CF8]" />
            Documentary Proof Repository
          </span>
          <span className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#F59E0B]" />
            GDPR &amp; ISO 27001 Governed
          </span>
        </motion.div>

        {/* ================= ACTUAL COMP-ALLY PRODUCT SHOWCASE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-6xl mx-auto group"
        >
          {/* Subtle Ambient Glow Behind Showcase Frame */}
          <div
            className="absolute -inset-4 bg-gradient-to-r from-[#2F5BFF]/20 via-[#00E5FF]/15 to-[#2F5BFF]/20 rounded-3xl blur-2xl pointer-events-none opacity-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.01]"
            aria-hidden="true"
          />

          <div className="relative rounded-2xl bg-[#070B14] border border-white/10 shadow-[0_32px_90px_-15px_rgba(4,8,22,0.65)] overflow-hidden text-left transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.01] group-hover:border-[#38BDF8]/30 group-hover:shadow-[0_42px_110px_-15px_rgba(47,91,255,0.35)]">
            {/* Top Window Chrome */}
            <div className="bg-[#070D1A] px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="ml-3 text-[12px] font-medium text-[#64748B] hidden md:inline">
                  comp-ally.thepvhub.com / dashboard
                </span>
              </div>

              {/* View Switcher Tabs inside Browser Bar */}
              <div className="flex items-center gap-1.5 bg-[#0F172A] p-1 rounded-lg border border-white/10">
                {dashboardViews.map((view) => {
                  const isActive = activeView === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveView(view.id)}
                      className={`px-2.5 sm:px-3 py-1 rounded-md text-[11.5px] font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#2F5BFF] text-white shadow-sm"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981] bg-[#10B981]/10 px-2.5 py-0.5 rounded-full border border-[#10B981]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  Enterprise Live View
                </span>
              </div>
            </div>

            {/* Actual Comp-Ally Dashboard View */}
            <div className="relative bg-white">
              <Image
                src={currentView.src}
                alt={currentView.alt}
                width={1012}
                height={510}
                className="w-full h-auto block"
                priority
                unoptimized
              />
            </div>
          </div>
        </motion.div>

        {/* 3 Metric Pillars with Themed Icon Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-14 text-slate-800">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2F5BFF] border border-blue-100 flex items-center justify-center mb-3.5">
              <BellRing className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#0B1020] block font-heading">
              Real-Time Alerts
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Upcoming &amp; Overdue Escalations
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#10B981] border border-emerald-100 flex items-center justify-center mb-3.5">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#0B1020] block font-heading">
              Centralized Proof
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Documentary Vault &amp; Leadership View
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-[#7C3AED] border border-purple-100 flex items-center justify-center mb-3.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#0B1020] block font-heading">
              100% Cloud-Based
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Simple One-Time Automated Setup
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
