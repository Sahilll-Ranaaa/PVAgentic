"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Briefcase,
  CheckCircle2,
  ChevronRight,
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
  const gridColsClass =
    data.offerings.length === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  const isBusiness = variant === "business";

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Clean Breadcrumb Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#EFEFEF]">
        <div className="wrap py-3.5 flex items-center gap-2 text-[13px] text-[#5C5552]">
          <Link href="/" className="hover:text-[#8A2332] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span>{isBusiness ? "Business" : "Services"}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="text-[#8A8F99] font-medium">
            {data.serviceName || data.heroTitleLead}
          </span>
        </div>
      </div>

      {/* Compact Pure-Black + Maroon Blend Header Banner */}
      <section className="relative bg-[#000000] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="wrap py-16 sm:py-20 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-left max-w-3xl"
          >
            <span className="block w-11 h-[4px] bg-[#8A2332] mb-5" />
            <h1 className="text-[40px] sm:text-[52px] lg:text-[62px] font-heading font-semibold tracking-[-0.03em] leading-[1.08] text-white mb-5">
              {data.serviceName}
            </h1>
            <p className="text-[18px] sm:text-[21px] leading-[1.5] text-[#CBD5E1] max-w-[600px] font-normal m-0">
              {data.serviceTagline || data.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section
        id="overview"
        className="scroll-mt-36 py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E5E5E5]"
      >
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

                {data.overviewBullets && (
                  <ul className="mt-6 space-y-3.5 p-0 list-none">
                    {data.overviewBullets.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#4B5364]"
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#8A2332] shrink-0 mt-1" />
                        <span>
                          <strong className="text-[#1C1A19] font-semibold">
                            {item.label}:
                          </strong>{" "}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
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
                {data.overviewBullets && (
                  <ul className="mt-5 space-y-3.5 p-0 list-none">
                    {data.overviewBullets.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#4B5364]"
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#8A2332] shrink-0 mt-1" />
                        <span>
                          <strong className="text-[#1C1A19] font-semibold">
                            {item.label}:
                          </strong>{" "}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Offerings / Capabilities */}
      <section
        id="offerings"
        className="scroll-mt-36 py-16 md:py-24 bg-[#F6F6F7] border-b border-[#E5E5E5]"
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

          <div className={`grid gap-5 ${gridColsClass}`}>
            {data.offerings.map((card, idx) => {
              const Icon = iconMap[card.icon] || Layers;
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(138,35,50,0.14)] flex flex-col"
                >
                  <span className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#8A2332] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {isBusiness ? (
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#FDF2F4] text-[#8A2332] border border-[#F2D0D5] group-hover:bg-[#8A2332] group-hover:text-white group-hover:border-[#8A2332] flex items-center justify-center transition-colors shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11.5px] font-bold tracking-wider text-[#94A3B8]">
                        0{idx + 1}
                      </span>
                    </div>
                  ) : (
                    <span className="block text-[11.5px] font-bold tracking-wider text-[#8A2332] mb-2">
                      0{idx + 1}
                    </span>
                  )}

                  <h3 className="text-[17.5px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug mb-2">
                    {card.title}
                  </h3>

                  {card.summary && (
                    <p className="text-[13.5px] leading-[1.6] text-[#5C5552] m-0">
                      {card.summary}
                    </p>
                  )}

                  {card.items && (
                    <ul className="space-y-2 p-0 m-0 list-none mt-3 pt-3 border-t border-[#F1F1F2]">
                      {card.items.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-[13.5px] leading-snug text-[#4B5364]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8A2332] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DDIM Methodology (From PVAdvisory) */}
      <section
        id="methodology"
        className="scroll-mt-24 py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E5E5E5]"
      >
        <div className="wrap">
          <div className="rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full">
              {/* Top Photographic Banner with Maroon Overlay Box */}
              <div
                className="col-span-1 md:col-span-2 lg:col-span-4 p-8 sm:p-10 lg:p-12 relative bg-cover bg-center"
                style={{
                  backgroundImage: "url(/about-our-methodology-section.webp)",
                }}
              >
                <div className="md:w-2/5 h-full bg-[#8A2332] p-6 sm:p-8 text-white space-y-4">
                  <h2 className="text-[26px] sm:text-[32px] font-heading font-semibold tracking-tight text-white leading-tight m-0">
                    Our Methodology - DDIM
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/90 m-0">
                    At each stage, we collaborate with your teams to ensure that
                    the objectives of the intervention are clearly understood
                    and successfully implemented.
                  </p>
                </div>
              </div>

              {/* 4 Alternating DDIM Columns */}
              {ddimMethodology.map((stage, idx) => (
                <div
                  key={stage.step}
                  className={`min-h-[260px] p-6 sm:p-7 space-y-3 transition-colors ${
                    idx % 2 === 0
                      ? "bg-[#F4F4F5] hover:bg-[#FAFAFA]"
                      : "bg-[#E4E4E7] hover:bg-[#ECECEF]"
                  }`}
                >
                  <h3 className="text-[20px] font-heading font-semibold text-[#8A2332] m-0">
                    {stage.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#3F3F46] m-0">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
