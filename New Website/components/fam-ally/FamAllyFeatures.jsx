"use client";

import React, { useState } from "react";
import {
  Layers,
  Tag,
  ClipboardCheck,
  ArrowLeftRight,
  CheckCircle2,
  FileText,
  QrCode,
  Smartphone,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "digitize",
    title: "Asset Data Upload & Digital Register",
    tag: "Centralized Cloud Repository",
    icon: Layers,
    color: "text-[#2F5BFF]",
    desc: "Bulk-upload existing asset schedules and digitize all records, documents, processes, and approvals across your entire fixed asset register from commissioning through retirement.",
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
    id: "reconciliation",
    title: "Automated Reconciliation & Exception/Gap Analysis",
    tag: "FAR vs Physical Verification",
    icon: ClipboardCheck,
    color: "text-[#10B981]",
    desc: "Automatically reconcile scanned physical assets against your Fixed Asset Register (FAR) and isolate missing, excess, damaged, or relocated assets immediately.",
    bullets: [
      "Automated FAR-to-physical reconciliation with zero manual spreadsheet matching",
      "Exception and gap analysis highlighting missing, damaged, or unrecorded items",
      "Actionable discrepancy queues assigned directly to location custodians",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-800">FAR Gap &amp; Exception Summary</span>
          <span className="text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
            Reconciled
          </span>
        </div>
        <div className="space-y-2 text-[12px]">
          <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-medium text-slate-700">Matched to Register</span>
            <span className="font-bold text-emerald-600">415 Assets</span>
          </div>
          <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-medium text-slate-700">Relocated (Location Gap)</span>
            <span className="font-bold text-amber-600">3 Assets</span>
          </div>
          <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-medium text-slate-700">Missing / Unverified</span>
            <span className="font-bold text-rose-600">2 Assets</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "tagging",
    title: "Smart Asset Tagging (Barcode, QR & RFID)",
    tag: "Barcode, QR & RFID Generation",
    icon: Tag,
    color: "text-[#8B5CF6]",
    desc: "Generate unique barcodes, QR codes, and UHF RFID tags automatically using configurable entity, group, and location numbering logic.",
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
    title: "Mobile App Physical Verification (with Photo & Geo-Tagging)",
    tag: "Geo-Tagged Field Scanning",
    icon: Smartphone,
    color: "text-[#06B6D4]",
    desc: "Run physical verification cycles via mobile app by scanning Barcode, QR, or RFID tags—capturing live asset photos, GPS geo-tags, and condition notes on site.",
    bullets: [
      "Mobile app physical verification using Barcode, QR Code, or RFID scanning",
      "Mandatory live photo capture and GPS geo-tagging for tamper-proof proof",
      "Real-time custodian verification across offices, plants, and warehouses",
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
    title: "Movement Management & Governed Disposals",
    tag: "Cross-Entity Transfers & Retirements",
    icon: ArrowLeftRight,
    color: "text-[#F59E0B]",
    desc: "Govern inter-entity asset transfers, custodian handovers, and formal disposals with digital gate-passes, approval workflows, and permanent FAR archival.",
    bullets: [
      "Structured transfer requests and digital gate-passes across offices and entities",
      "Formal disposal workflows for scrapped, sold, obsolete, or damaged assets",
      "Mandatory multi-level approvals before updating register balances",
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
    id: "reports",
    title: "Real-Time Dashboards & Audit-Ready Reports",
    tag: "Consolidated Leadership View",
    icon: FileText,
    color: "text-[#2F5BFF]",
    desc: "Monitor country, state, entity, and department asset distribution live, and export audit-ready reconciliation, depreciation, and disposal reports in one click.",
    bullets: [
      "Live asset dashboards segmented by entity, country, state, and status",
      "Audit-ready Excel and PDF packs with linked photo & geo-tag evidence",
      "Complete historical register trails for statutory and internal auditors",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-2.5">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-800">Audit-Ready Export Pack</span>
          <span className="text-[#2F5BFF] font-semibold bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
            Live Synced
          </span>
        </div>
        <div className="space-y-1.5 text-[12px] text-slate-700">
          <div className="flex justify-between">
            <span>Gross Block Tracked:</span>
            <strong className="text-slate-900">₹8,40,04,200</strong>
          </div>
          <div className="flex justify-between">
            <span>Physical Verification Coverage:</span>
            <strong className="text-emerald-600">100% Geo-Tagged</strong>
          </div>
          <div className="flex justify-between">
            <span>Report Formats:</span>
            <strong className="text-slate-900">Excel, PDF &amp; Evidence ZIP</strong>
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
