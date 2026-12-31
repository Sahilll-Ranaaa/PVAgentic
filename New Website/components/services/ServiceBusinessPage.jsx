"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  FileText,
  Globe,
  Headphones,
  Landmark,
  Layers,
  LifeBuoy,
  PieChart,
  PlugZap,
  Puzzle,
  Rocket,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Wallet,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { ddimMethodology } from "@/data/servicesBusinessData";
import Contact from "@/components/sections/Contact";

const iconMap = {
  BarChart3,
  Brain,
  Briefcase,
  Code2,
  Compass,
  FileCheck2,
  FileText,
  Globe,
  Headphones,
  Landmark,
  Layers,
  LifeBuoy,
  PieChart,
  PlugZap,
  Puzzle,
  Rocket,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Wallet,
  Workflow,
};

/**
 * Shared editorial layout matching the New Website black / maroon / white theme
 * for Services (Consulting, Startup Solutions, Outsourcing) and Business scale pages.
 */
export default function ServiceBusinessPage({ data, variant = "service" }) {
  const isFourCol = data.offerings.length === 8 || variant === "business";
  const gridColsClass =
    data.offerings.length === 8
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : variant === "business"
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      : data.offerings.length === 5
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Pure Black + Maroon Blend Hero */}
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
            {data.heroTitleLead}{" "}
            <span className="text-[#8A2332]">{data.heroTitleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-9 font-normal"
          >
            {data.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-14"
          >
            <Link
              href={data.primaryCta.href}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              <span>{data.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={data.secondaryCta.href}
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
            >
              {data.secondaryCta.label}
            </a>
          </motion.div>

          {/* 3 Dark-Themed Highlight Cards Blended Into the Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
            {data.heroHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-xl border bg-[#8A2332]/15 text-[#8A2332] border-[#8A2332]/30 flex items-center justify-center mb-3.5 font-heading font-bold text-[14px]">
                  0{idx + 1}
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                  {item.label}
                </span>
                <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E5E5E5]">
        <div className="wrap">
          {data.overviewImage ? (
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
              <div>
                <span className="eyebrow">Overview</span>
                <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-heading font-medium tracking-tight text-[#1C1A19] mb-6 leading-[1.16]">
                  {data.overviewTitle}
                </h2>
                <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#4B5364]">
                  {data.overviewParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.12)] aspect-[4/3] bg-[#F7F7F8]">
                <Image
                  src={data.overviewImage}
                  alt={data.overviewImageAlt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-start">
              <div>
                <span className="eyebrow">Overview</span>
                <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-heading font-medium tracking-tight text-[#1C1A19] leading-[1.16]">
                  {data.overviewTitle}
                </h2>
              </div>

              <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#4B5364]">
                {data.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Offerings / Capabilities */}
      <section
        id="offerings"
        className="py-16 md:py-24 bg-[#F6F6F7] border-b border-[#E5E5E5]"
      >
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">{data.offeringsEyebrow}</span>
            <h2 className="text-[30px] sm:text-[40px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4 leading-[1.16]">
              {data.offeringsHeading}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#5C5552]">
              {data.offeringsIntro}
            </p>
          </div>

          <div className={`grid gap-6 ${gridColsClass}`}>
            {data.offerings.map((card, idx) => {
              const Icon = iconMap[card.icon] || Layers;
              return (
                <div
                  key={idx}
                  className="group bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:shadow-[0_14px_32px_-10px_rgba(138,35,50,0.12)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#FDF2F4] text-[#8A2332] border border-[#F2D0D5] group-hover:bg-[#8A2332] group-hover:text-white group-hover:border-[#8A2332] flex items-center justify-center transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      {isFourCol && (
                        <span className="text-[12px] font-bold tracking-wider text-[#94A3B8]">
                          0{idx + 1}
                        </span>
                      )}
                    </div>

                    <h3 className="text-[20px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors mb-3">
                      {card.title}
                    </h3>

                    {card.summary && (
                      <p className="text-[14.5px] leading-[1.65] text-[#5C5552]">
                        {card.summary}
                      </p>
                    )}

                    {card.items && (
                      <ul className="space-y-2.5 p-0 m-0 list-none mt-4">
                        {card.items.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[14.5px] leading-snug text-[#4B5364]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#8A2332] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DDIM Methodology */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E5E5E5]">
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">Our Methodology · DDIM</span>
            <h2 className="text-[30px] sm:text-[38px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4 leading-[1.16]">
              Execution discipline from diagnosis to measurement.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#5C5552]">
              At each stage, we collaborate with your teams so objectives are
              understood, adopted smoothly, and sustained over time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ddimMethodology.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6"
              >
                <span className="inline-block text-[11px] font-bold tracking-[0.12em] uppercase text-[#8A2332] mb-3">
                  {stage.step} · STAGE
                </span>
                <h3 className="text-[19px] font-heading font-semibold text-[#1C1A19] mb-2.5">
                  {stage.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#5C5552]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Platforms & Cross-Links */}
      <section className="py-16 md:py-20 bg-[#F6F6F7]">
        <div className="wrap">
          <h3 className="text-[20px] sm:text-[24px] font-heading font-semibold text-[#1C1A19] mb-6">
            {data.relatedHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.relatedLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] hover:bg-[#FDF2F4] hover:border-[#E8C5CA] p-5 transition-all"
              >
                <div>
                  <strong className="block text-[16px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors mb-1">
                    {item.name}
                  </strong>
                  <span className="block text-[13.5px] text-[#5C5552] mb-3">
                    {item.tagline}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8A2332]">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
