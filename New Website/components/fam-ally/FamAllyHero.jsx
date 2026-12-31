"use client";

import React from "react";
import Image from "next/image";
import {
  QrCode,
  Sparkles,
  ArrowRight,
  Download,
  Smartphone,
  FolderCheck,
  Lock,
  ClipboardCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import ProductBreadcrumb from "@/components/product-sections/ProductBreadcrumb";

export default function FamAllyHero() {
  return (
    <>
      <ProductBreadcrumb name="Fam-Ally" />
      <section className="relative bg-gradient-to-b from-[#000000] via-[#0B0B0B] to-[#FFFFFF] text-white pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Ambient Glow matching Home Hero */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8A2332]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="wrap relative z-10 text-center">
        {/* Hero Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6"
        >
          Automate the entire lifecycle of every fixed asset from{" "}
          <span className="text-[#8A2332]">commission to retirement</span>
        </motion.h1>

        {/* Hero Subtitle (Picked from Current Website Fam-Ally Page) */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-9 font-normal"
        >
          A cloud based all-inclusive Fixed Assets Management Solution that automates the entire life cycle of a fixed asset from commission to retirement and provides complete visibility to the users.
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
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <a
              href="/assets/Brochures/Fam-Ally Brochure.pdf"
              download="Fam-Ally Brochure.pdf"
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors inline-flex items-center gap-2"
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
            <QrCode className="w-4 h-4 text-[#E6687A]" />
            Barcode, QR &amp; RFID Tagging
          </span>
          <span className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-[#10B981]" />
            Mobile App Physical Audits
          </span>
          <span className="flex items-center gap-2">
            <FolderCheck className="w-4 h-4 text-[#F2B8C0]" />
            Centralized Document Repository
          </span>
          <span className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#F59E0B]" />
            GDPR &amp; ISO 27001 Governed
          </span>
        </motion.div>

        {/* ================= ACTUAL FAM-ALLY PRODUCT SHOWCASE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-6xl mx-auto group"
        >
          {/* Subtle Ambient Glow Behind Showcase Frame */}
          <div
            className="absolute -inset-4 bg-gradient-to-r from-[#8A2332]/20 via-[#8A2332]/10 to-[#8A2332]/20 rounded-3xl blur-2xl pointer-events-none opacity-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.01]"
            aria-hidden="true"
          />

          <div className="relative rounded-2xl bg-[#0A0A0A] border border-white/10 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.7)] overflow-hidden text-left transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.01] group-hover:border-[#8A2332]/40 group-hover:shadow-[0_42px_110px_-15px_rgba(138,35,50,0.35)]">
            {/* Top Window Chrome */}
            <div className="bg-[#0A0A0A] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="ml-3 text-[12px] font-medium text-[#64748B] hidden sm:inline">
                  fam-ally.pvadvisory.in / dashboard / home
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981] bg-[#10B981]/10 px-2.5 py-0.5 rounded-full border border-[#10B981]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  Enterprise Live View
                </span>
              </div>
            </div>

            {/* Actual Fam-Ally Dashboard Screenshot */}
            <div className="relative bg-white aspect-[16/9] overflow-hidden">
              <Image
                src="/assets/fam-ally-dashboard.png"
                alt="Fam-Ally Fixed Asset Management Dashboard showing Total Assets, Gross Block, Country Map, and State Wise Assets"
                width={1024}
                height={766}
                className="w-full h-full object-cover object-top block"
                priority
                unoptimized
              />
            </div>
          </div>
        </motion.div>

        {/* 3 Metric Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-14 text-slate-800">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-[#FDF2F4] text-[#8A2332] border border-[#F2D0D5] flex items-center justify-center mb-3.5">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#1C1A19] block font-heading">
              FAR Reconciliation
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Automated Gap &amp; Exception Analysis
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-[#7C3AED] border border-purple-100 flex items-center justify-center mb-3.5">
              <QrCode className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#1C1A19] block font-heading">
              Barcode · QR · RFID
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Logic-Based Tagging &amp; Mobile Audits
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#10B981] border border-emerald-100 flex items-center justify-center mb-3.5">
              <FolderCheck className="w-5 h-5" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#1C1A19] block font-heading">
              100% Digital
            </span>
            <span className="text-sm text-[#64748B] font-medium mt-1.5 block">
              Audit-Ready Document Repository
            </span>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
