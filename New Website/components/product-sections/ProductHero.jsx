"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, Bot } from "lucide-react";
import { motion } from "framer-motion";
import {
  getProductIcon,
  metricToneClasses,
  statusToneClasses,
  pillarToneClasses,
} from "./productIcons";
import ProductBreadcrumb from "./ProductBreadcrumb";

/**
 * Hero section with dark-to-light gradient, live SaaS cockpit, and 3 metric pillars.
 */
export default function ProductHero({ data }) {
  return (
    <>
      <ProductBreadcrumb name={data.name} />
      <section className="relative bg-gradient-to-b from-[#000000] via-[#0B0B0B] to-[#FFFFFF] text-white pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-24 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8A2332]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="wrap relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6"
        >
          {data.headlineLead}{" "}
          <span className="text-[#8A2332]">{data.headlineAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-9 font-normal"
        >
          {data.subtitle}
        </motion.p>

        {data.uatNotice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-amber-200 bg-amber-500/10 border border-amber-400/30 px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
            <span>{data.uatNotice}</span>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <a
              href="#features"
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
            >
              Explore Capabilities
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13.5px] text-[#94A3B8] font-medium mb-16"
        >
          {data.trustBadges.map((item, idx) => {
            const Icon = getProductIcon(item.icon);
            return (
              <span key={idx} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#E6687A]" />
                {item.label}
              </span>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-6xl mx-auto group"
        >
          <div
            className="absolute -inset-4 bg-gradient-to-r from-[#8A2332]/20 via-[#8A2332]/10 to-[#8A2332]/20 rounded-3xl blur-2xl pointer-events-none opacity-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.01]"
            aria-hidden="true"
          />

          <div className="relative rounded-2xl bg-[#0A0A0A] border border-white/10 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.7)] overflow-hidden text-left transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.01] group-hover:border-[#8A2332]/40 group-hover:shadow-[0_42px_110px_-15px_rgba(138,35,50,0.35)]">
            <div className="bg-[#0A0A0A] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="ml-3 text-[12px] font-medium text-[#64748B] hidden sm:inline">
                  {data.browserUrl}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981] bg-[#10B981]/10 px-2.5 py-0.5 rounded-full border border-[#10B981]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                {data.browserStatus}
              </span>
            </div>

            {data.dashboardImage ? (
              <div className="relative bg-white aspect-[16/9] overflow-hidden">
                <Image
                  src={data.dashboardImage}
                  alt={data.dashboardAlt || `${data.name} dashboard preview`}
                  width={data.dashboardWidth || 1012}
                  height={data.dashboardHeight || 526}
                  className="w-full h-full object-cover object-top block"
                  priority
                  unoptimized
                />
              </div>
            ) : (
              <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {data.cockpitMetrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="bg-[#262321] p-4 rounded-xl border border-[#383330]"
                    >
                      <span className="text-[11.5px] font-bold text-[#64748B] uppercase tracking-wider block mb-1">
                        {m.label}
                      </span>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span
                          className={`text-2xl font-bold tracking-tight ${
                            metricToneClasses[m.tone] || "text-white"
                          }`}
                        >
                          {m.value}
                        </span>
                        <span className="text-[11px] font-semibold text-[#94A3B8]">
                          {m.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-8 bg-[#262321] rounded-xl border border-[#383330] overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#383330] flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[#E2E8F0]">
                        {data.cockpitTitle}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#64748B]">
                        {data.cockpitSubtitle}
                      </span>
                    </div>

                    <div className="overflow-x-auto no-scrollbar">
                      <table className="w-full text-left text-[13px] text-[#94A3B8]">
                        <thead className="bg-[#090E1A] text-[11px] font-bold uppercase text-[#64748B] tracking-wider border-b border-[#383330]">
                          <tr>
                            {data.cockpitColumns.map((col, idx) => (
                              <th key={idx} className="py-2.5 px-4">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#383330]/70 font-sans">
                          {data.cockpitRows.map((row, idx) => (
                            <tr
                              key={idx}
                              className="hover:bg-[#383330]/40 transition-colors"
                            >
                              <td className="py-3 px-4 font-medium text-white">
                                {row.col1}
                              </td>
                              <td className="py-3 px-4 text-[#E2E8F0]">
                                {row.col2}
                              </td>
                              <td className="py-3 px-4 text-[#CBD5E1]">
                                {row.col3}
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded border ${
                                    statusToneClasses[row.statusTone] ||
                                    statusToneClasses.emerald
                                  }`}
                                >
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-gradient-to-br from-[#1E1B4B] via-[#262321] to-[#0A0F1D] p-5 rounded-xl border border-[#3730A3]/60 shadow-xl space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-[#6366F1] flex items-center justify-center text-white shadow-sm">
                          <Bot className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-bold text-white">
                          {data.name} AI Core
                        </span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6687A] bg-[#E6687A]/15 px-2 py-0.5 rounded">
                        Realtime Check
                      </span>
                    </div>

                    <div className="p-3 bg-[#0B0F19]/80 rounded-lg border border-[#3730A3]/40 text-[12.5px] leading-relaxed text-[#CBD5E1]">
                      <strong className="text-white block mb-1">
                        {data.cockpitAlertTitle}
                      </strong>
                      {data.cockpitAlertBody}
                    </div>

                    <div className="pt-1 flex items-center justify-between text-[11.5px]">
                      <span className="text-[#94A3B8]">
                        {data.cockpitAlertMeta}
                      </span>
                      <a
                        href="#features"
                        className="text-[#E6687A] font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {data.cockpitFootnote && (
                  <p className="text-[11.5px] text-[#94A3B8] text-left pt-1 border-t border-[#383330]/70">
                    {data.cockpitFootnote}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-14 text-slate-800">
          {data.heroPillars.map((pillar, idx) => {
            const Icon = getProductIcon(pillar.icon);
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-3.5 ${
                    pillarToneClasses[pillar.tone] || pillarToneClasses.blue
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-[#1C1A19] block font-heading">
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
    </>
  );
}
