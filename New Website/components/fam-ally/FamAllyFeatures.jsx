"use client";

import React, { useState } from "react";
import {
  Layers,
  Navigation,
  Tag,
  ClipboardCheck,
  ArrowLeftRight,
  Trash2,
  CheckCircle2,
  FileText,
  MapPin,
  QrCode,
  Smartphone,
  Building2,
  UserCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "digitize",
    title: "Digitize Asset Management",
    tag: "Centralized Cloud Repository",
    icon: Layers,
    color: "text-[#2F5BFF]",
    desc: "Digitize all the records, documents, and processes and approvals across your entire fixed asset register from commissioning through retirement.",
    bullets: [
      "Unified repository for asset invoices, warranty deeds, AMC contracts & installation certificates",
      "Digitized commissioning, capitalization, and multi-tier approval records",
      "Complete visibility for finance, operations, and statutory auditors anytime",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div>
            <span className="text-[11px] font-bold text-[#2F5BFF] uppercase block">ASSET #PV-1-10001</span>
            <span className="font-bold text-[14px] text-slate-900">Dell Blade Server R750 · Server Room A</span>
          </div>
          <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            Capitalized
          </span>
        </div>
        <div className="space-y-2 text-[12px]">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
            <span className="flex items-center gap-2 font-medium text-slate-700">
              <FileText className="w-4 h-4 text-[#2F5BFF]" />
              Vendor Tax Invoice &amp; PO
            </span>
            <span className="text-emerald-600 font-semibold">Archived</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
            <span className="flex items-center gap-2 font-medium text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[#2F5BFF]" />
              Commissioning Sign-Off Approval
            </span>
            <span className="text-emerald-600 font-semibold">Verified</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
            <span className="flex items-center gap-2 font-medium text-slate-700">
              <FileText className="w-4 h-4 text-[#2F5BFF]" />
              3-Year AMC &amp; Warranty Policy
            </span>
            <span className="text-blue-600 font-semibold">Active (2028)</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "tracking",
    title: "Tracking",
    tag: "Custodian & Movement Visibility",
    icon: Navigation,
    color: "text-[#06B6D4]",
    desc: "Track the movement and custodian of the asset throughout the lifecycle of an asset so ownership, location, and accountability are never lost.",
    bullets: [
      "Real-time assignment of primary custodian by employee, department, or cost center",
      "Full chronological history of location updates and custodian handovers",
      "Instant filtering across entities, asset groups, and operational statuses",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-800">Lifecycle &amp; Custodian Trail</span>
          <span className="text-[#0284C7] font-semibold bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded">
            In Use
          </span>
        </div>
        <div className="space-y-2.5 text-[12px]">
          <div className="flex items-start gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200">
            <UserCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">Current Custodian: IT Infrastructure Lead</span>
              <span className="text-slate-500">Emerald Plaza · Floor 4 · Verified Today</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200">
            <MapPin className="w-4 h-4 text-[#2F5BFF] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">Commissioned at PV Advisory LLP</span>
              <span className="text-slate-500">Asset Group: Computers &amp; Peripherals</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "tagging",
    title: "Tagging",
    tag: "Barcode, QR & RFID Generation",
    icon: Tag,
    color: "text-[#8B5CF6]",
    desc: "Create barcodes, QR Codes, and RFIDs through the system based on predefined logics to suit your needs across multi-location asset portfolios.",
    bullets: [
      "Automated Barcode, QR Code, and RFID label creation upon asset capitalization",
      "Configurable prefix and numbering logic mapped to legal entity, group, and location",
      "Instant one-click label downloads ready for thermal and industrial tag printers",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0 p-2">
            <QrCode className="w-11 h-11 text-white" />
            <span className="text-[8px] font-semibold mt-1 text-slate-300">PV-1-10001</span>
          </div>
          <div className="space-y-1 flex-1 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 block">
              Auto-Generated Tag Logic
            </span>
            <p className="font-bold text-[14px] text-slate-900 truncate">Entity + Group + Sequence</p>
            <p className="text-[12px] text-slate-500">Supports QR Code, 1D Barcode &amp; UHF RFID</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11.5px] font-semibold">
          <div className="bg-[#EFF6FF] text-[#2563EB] border border-blue-200 py-2 px-3 rounded-lg text-center">
            Download QR Tag
          </div>
          <div className="bg-slate-50 text-slate-700 border border-slate-200 py-2 px-3 rounded-lg text-center">
            Download Barcode
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "audit",
    title: "Audit",
    tag: "Mobile Scanning & Reconciliation",
    icon: ClipboardCheck,
    color: "text-[#10B981]",
    desc: "Conduct the audits by scanning the barcode, QR Code and RFID affixed on fixed assets through a mobile application and export the reconciliation report.",
    bullets: [
      "Mobile app physical verification using Barcode, QR Code, or RFID scanning",
      "Instant variance detection flagging missing, damaged, or relocated assets",
      "One-click exportable audit reconciliation reports ready for statutory auditors",
    ],
    preview: (
      <div className="bg-[#0F172A] rounded-xl border border-[#334155] p-4 text-left text-white space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#334155]">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-200">
            <Smartphone className="w-4 h-4 text-[#38BDF8]" />
            Mobile Physical Audit · Q4 Cycle
          </span>
          <span className="text-[11px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
            98.8% Verified
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-[#1E293B] p-2.5 rounded-lg">
            <span className="text-lg font-bold text-white block">420</span>
            <span className="text-[10.5px] text-slate-400">Total Assets</span>
          </div>
          <div className="bg-[#1E293B] p-2.5 rounded-lg">
            <span className="text-lg font-bold text-emerald-400 block">415</span>
            <span className="text-[10.5px] text-slate-400">QR Scanned</span>
          </div>
          <div className="bg-[#1E293B] p-2.5 rounded-lg">
            <span className="text-lg font-bold text-amber-400 block">5</span>
            <span className="text-[10.5px] text-slate-400">Discrepancies</span>
          </div>
        </div>
        <div className="text-[11.5px] text-[#38BDF8] font-medium bg-[#1E1B4B] border border-[#3730A3] px-3 py-2 rounded-lg text-center">
          Reconciliation Report Ready for Excel / PDF Export
        </div>
      </div>
    ),
  },
  {
    id: "movement",
    title: "Movement Management",
    tag: "Cross-Entity Asset Transfers",
    icon: ArrowLeftRight,
    color: "text-[#F59E0B]",
    desc: "Facilitates the process of movement of assets between group companies, locations, and departments through comprehensive documentation and approval process.",
    bullets: [
      "Structured transfer requests between group companies, offices, and departments",
      "Automated digital gate-passes, transfer memos, and supporting compliance docs",
      "Mandatory multi-level approval and acknowledgement before register updates",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-100">
          <span className="font-bold text-slate-800">TRANSFER #TRF-204</span>
          <span className="text-amber-700 font-semibold bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
            Approved &amp; In Transit
          </span>
        </div>
        <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200 text-[12px]">
          <div>
            <span className="text-[10px] uppercase text-slate-400 block">Origin</span>
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-slate-500" /> Gurugram HQ
            </span>
          </div>
          <ArrowLeftRight className="w-4 h-4 text-[#2F5BFF]" />
          <div className="text-right">
            <span className="text-[10px] uppercase text-slate-400 block">Destination</span>
            <span className="font-bold text-slate-900 flex items-center gap-1 justify-end">
              <Building2 className="w-3.5 h-3.5 text-[#2F5BFF]" /> Bengaluru Hub
            </span>
          </div>
        </div>
        <div className="text-[11.5px] text-slate-600 flex items-center justify-between">
          <span>Gate Pass &amp; Transfer Memo</span>
          <span className="text-emerald-600 font-bold">Signed by Dept Heads ✓</span>
        </div>
      </div>
    ),
  },
  {
    id: "disposition",
    title: "Disposition",
    tag: "Controlled Asset Retirement",
    icon: Trash2,
    color: "text-[#F43F5E]",
    desc: "Manage asset disposals through the system with structured approvals, residual value capture, and complete audit trail archival.",
    bullets: [
      "Formal disposal workflows for scrapped, sold, obsolete, or damaged assets",
      "Captures sale realization, write-off approvals, and WDV depreciation closure",
      "Maintains permanent historical records for past statutory inspections",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-2.5">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-800">DISPOSAL #DSP-089</span>
          <span className="text-rose-700 font-semibold bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
            Retired from FAR
          </span>
        </div>
        <div className="space-y-1.5 text-[12px] text-slate-700">
          <div className="flex justify-between">
            <span>Asset:</span>
            <strong className="text-slate-900">Carrier Split AC 1 Ton (#PV-4)</strong>
          </div>
          <div className="flex justify-between">
            <span>Disposal Mode:</span>
            <strong className="text-slate-900">Scrap / Authorized Sale</strong>
          </div>
          <div className="flex justify-between">
            <span>Audit Evidence:</span>
            <strong className="text-emerald-600">Approval &amp; Buyer Memo Archived</strong>
          </div>
        </div>
      </div>
    ),
  },
];

export default function FamAllyFeatures() {
  const [activeTab, setActiveTab] = useState(features[0].id);
  const activeFeature = features.find((f) => f.id === activeTab) || features[0];

  return (
    <section id="features" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Platform Features</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Complete fixed asset lifecycle control in one place.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Every capability required to digitize records, tag assets, run mobile audits, govern inter-company movements, and manage disposals cleanly.
          </p>
        </div>

        {/* Centered Aesthetic Pill Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-5xl mx-auto mb-10">
          {features.map((feat) => {
            const Icon = feat.icon;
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
                <Icon className={`w-4 h-4 ${isActive ? "text-[#38BDF8]" : feat.color}`} />
                <span>{feat.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Feature Showcase Stage */}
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
              {/* Left Column: Feature Details */}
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
                    <li key={idx} className="flex items-start gap-3 text-[14px] text-[#262C3C]">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Live Mockup Preview */}
              <div className="lg:col-span-6 bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs">
                {activeFeature.preview}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
