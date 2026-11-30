"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  ScanText,
  GitCompare,
  Wallet,
  Users,
  FileCheck2,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Clock,
  ArrowRight,
  Send,
  Building2,
  Receipt,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "risk",
    title: "AI Smart Insights",
    tag: "Real-Time Risk Prevention",
    icon: Sparkles,
    color: "text-[#2F5BFF]",
    desc: "Autonomous anomaly scoring and risk detection before payment execution. Detect duplicate bank accounts, unverified GSTINs, and non-compliant MSME vendor claims before a single rupee leaves the account.",
    bullets: [
      "Duplicate bank IFSC and account detection across vendor masters",
      "Real-time GSTIN and MSME Udyam status validation via live APIs",
      "Late delivery tracking and SLA breach alerts based on PO commitment dates",
    ],
    preview: (
      <div className="space-y-3.5">
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/80 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-left">
            <span className="font-bold text-[13.5px] text-red-950 block">Duplicate Bank Account Detected</span>
            <p className="text-[12px] text-red-700 leading-snug mt-0.5">
              Vendor &apos;Om Global&apos; shares bank details (HDFC000124) with &apos;Om Enterprises&apos; — potential duplicate entity. Payment disbursement paused.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-left">
            <span className="font-bold text-[13.5px] text-amber-950 block">Missing MSME Certificate</span>
            <p className="text-[12px] text-amber-700 leading-snug mt-0.5">
              MSME status claimed in invoice #8812, but no valid Udyam certificate found in repository. 45-day payment statutory rule flag activated.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-left">
            <span className="font-bold text-[13.5px] text-emerald-950 block">On-Time Vendor Delivery Record</span>
            <p className="text-[12px] text-emerald-700 leading-snug mt-0.5">
              Goods received on committed PO delivery schedule. Supplier maintains 98.4% fulfillment reliability rating.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "copilot",
    title: "Pay-Ally AI Assistant",
    tag: "Conversational Intelligence",
    icon: Bot,
    color: "text-[#6366F1]",
    desc: "Natural language query interface for CFOs and finance teams. Ask questions about your procurement pipeline, pending approval bottlenecks, vendor exposure, or contract terms and get instant verified answers.",
    bullets: [
      "Natural language queries across thousands of invoices and contracts",
      "Instant summary of vendor spend by department, project, or legal entity",
      "Proactive notifications for approvals approaching SLA limits",
    ],
    preview: (
      <div className="bg-[#0F172A] rounded-xl border border-[#334155] p-4 text-left font-sans text-white space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#334155] text-[12px] text-[#94A3B8]">
          <Bot className="w-4 h-4 text-[#818CF8]" />
          <span>Pay-Ally AI Assistant (Live Enterprise Model)</span>
        </div>
        <div className="bg-[#1E293B] p-2.5 rounded-lg text-[12.5px] text-[#E2E8F0]">
          &ldquo;Show me all pending PO approvals above ₹10 Lakhs with high-risk vendor scores.&rdquo;
        </div>
        <div className="bg-[#1E1B4B] border border-[#3730A3] p-3 rounded-lg text-[12px] text-[#CBD5E1] space-y-2">
          <p className="font-semibold text-white">Found 2 POs matching your criteria:</p>
          <ul className="list-disc pl-4 space-y-1 text-[#E2E8F0]">
            <li><strong>PO-KC-112</strong>: ₹14.5L · Om Global (Duplicate Bank Alert) · Pending CFO</li>
            <li><strong>PO-KC-104</strong>: ₹18.0L · Apex Tech (No Signed Contract) · Pending VP Finance</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "ocr",
    title: "AI OCR Document Scanner",
    tag: "Intelligent Extraction",
    icon: ScanText,
    color: "text-[#06B6D4]",
    desc: "Sub-second neural OCR that extracts line items, quantities, HSN codes, GSTIN numbers, and tax calculations from PDF and paper invoices with 99%+ accuracy.",
    bullets: [
      "Automated extraction from structured and unstructured vendor invoices",
      "Automatic HSN and tax rate validation against master rate books",
      "Zero manual data entry, cutting invoice processing cycle by 80%",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between text-[12px] text-slate-500 pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-800">INVOICE-OCR-LIVE</span>
          <span className="text-emerald-600 font-semibold bg-emerald-100 px-2 py-0.5 rounded">99.4% Confidence</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[12px]">
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">VENDOR NAME</span>
            <strong className="text-slate-900">Vertex Logistics Ltd.</strong>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">GSTIN</span>
            <strong className="text-slate-900 font-semibold">27AABCU9603R1ZM</strong>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">INVOICE TOTAL</span>
            <strong className="text-slate-900">₹14,20,000.00</strong>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">TAX MATCH</span>
            <strong className="text-emerald-600 font-semibold">18% IGST Verified</strong>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "match",
    title: "Automatic 3-Way Match",
    tag: "Sub-Second PO-GRN-Invoice Verification",
    icon: GitCompare,
    color: "text-[#10B981]",
    desc: "Instant reconciliation across the Purchase Order, Goods Receipt Note (GRN), and Vendor Invoice. Any variance in unit price, ordered quantity, or tax calculation triggers an immediate rule-based workflow.",
    bullets: [
      "Sub-second comparison across Purchase Order, Goods Receipt Note & Invoice",
      "Configurable tolerance thresholds for freight, weight, and price deviations",
      "Straight-through processing for 100% matched transactions without human delay",
    ],
    preview: (
      <div className="grid grid-cols-3 gap-2 text-center text-[12px]">
        <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
          <span className="text-[10px] font-bold text-blue-700 uppercase block">1. PO #109</span>
          <strong className="text-slate-900 block my-1">100 Units</strong>
          <span className="text-slate-600 text-[11px]">@ ₹12,000 / unit</span>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
          <span className="text-[10px] font-bold text-emerald-700 uppercase block">2. GRN #711</span>
          <strong className="text-slate-900 block my-1">100 Units</strong>
          <span className="text-slate-600 text-[11px]">Quality Accepted</span>
        </div>
        <div className="bg-purple-50 border border-purple-200 p-3 rounded-xl">
          <span className="text-[10px] font-bold text-purple-700 uppercase block">3. INV #67</span>
          <strong className="text-slate-900 block my-1">100 Units</strong>
          <span className="text-emerald-600 text-[11px] font-bold">✓ 100% Match</span>
        </div>
      </div>
    ),
  },
  {
    id: "advance",
    title: "Vendor Advance Offset",
    tag: "Advance Reconciliation",
    icon: Wallet,
    color: "text-[#F59E0B]",
    desc: "Eliminate payment leakage caused by forgotten vendor advances. Pay-Ally links advance payments directly to the PO and deducts them automatically before final invoice disbursement.",
    bullets: [
      "Full ledger visibility of unadjusted advances per vendor and PO",
      "Automatic deduction from milestone invoices before disbursal sign-off",
      "Zero duplicate payout risk across high-value contracts and capital projects",
    ],
    preview: (
      <div className="bg-white p-4 rounded-xl border border-slate-200 text-left space-y-2 text-[12.5px]">
        <div className="flex justify-between py-1 border-b border-slate-100">
          <span className="text-slate-600">Contract Total (PO-115)</span>
          <strong className="text-slate-900">₹32,00,000</strong>
        </div>
        <div className="flex justify-between py-1 border-b border-slate-100 text-amber-700">
          <span>Less: Mobilization Advance Paid (Challan #41)</span>
          <strong>- ₹6,00,000</strong>
        </div>
        <div className="flex justify-between py-1.5 font-bold text-emerald-700 bg-emerald-50 px-2 rounded">
          <span>Net Authorized for Disbursal</span>
          <span>₹26,00,000</span>
        </div>
      </div>
    ),
  },
  {
    id: "portal",
    title: "Self-Serve Vendor Portal",
    tag: "Supplier Engagement",
    icon: Users,
    color: "text-[#0284C7]",
    desc: "Give vendors a dedicated portal to self-onboard, upload compliance documents, submit electronic invoices, and track payment status in real time without calling your accounts team.",
    bullets: [
      "Self-service vendor profile setup, bank proof upload & GSTIN verification",
      "Real-time visibility into PO status, approval stages & estimated payout date",
      "Reduces accounts payable email queries by up to 90%",
    ],
    preview: (
      <div className="bg-slate-900 text-white rounded-xl p-4 text-left space-y-2 text-[12px]">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <span className="font-bold text-[#38BDF8]">Vendor Self-Service Portal</span>
          <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[11px] font-semibold">Active</span>
        </div>
        <div className="space-y-1.5 text-slate-300">
          <div className="flex justify-between">
            <span>PO-109 / Material Supply:</span>
            <span className="text-emerald-400 font-medium">Invoice Approved (Pay Date: 28 Nov)</span>
          </div>
          <div className="flex justify-between">
            <span>MSME Status:</span>
            <span className="text-slate-200 font-medium">Udyam Verified</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "approvals",
    title: "Multi-Tier Approval Workflows",
    tag: "Governance & Controls",
    icon: FileCheck2,
    color: "text-[#8B5CF6]",
    desc: "Configure role-based approval hierarchies, entity thresholds, delegation of authority (DOA), and multi-currency signing matrices that adapt to your exact organization structure.",
    bullets: [
      "Threshold-based routing (e.g. Manager &gt; HOD &gt; VP &gt; CFO)",
      "Automated escalation if an approval lingers past the SLA threshold",
      "One-click secure approval via mobile, email, or portal",
    ],
    preview: (
      <div className="space-y-2 text-left text-[12px]">
        <div className="flex items-center gap-3 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span className="font-medium text-slate-800">1. Procurement Manager (Approved)</span>
        </div>
        <div className="flex items-center gap-3 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span className="font-medium text-slate-800">2. Head of Department (Approved)</span>
        </div>
        <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg border border-blue-200 animate-pulse">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="font-medium text-blue-900">3. Chief Financial Officer (Current Pending)</span>
        </div>
      </div>
    ),
  },
  {
    id: "erp",
    title: "ERP & Banking Connectors",
    tag: "Bidirectional Integration",
    icon: RefreshCw,
    color: "text-[#2F5BFF]",
    desc: "Connect seamlessly to your ERP and your corporate banks. Push cleared payments directly to bank payment gateways and synchronize accounting vouchers without manual re-keying.",
    bullets: [
      "Ready connectors for SAP (S/4HANA & ECC), Oracle, NetSuite, Tally & Zoho",
      "Direct API integration with ICICI Bank and major corporate payment rails",
      "Bi-directional sync ensures ledgers and audit records match to the penny",
    ],
    preview: (
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
          Connected Ecosystem
        </span>
        <div className="flex flex-wrap gap-2 text-[12px]">
          <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-800 shadow-xs">
            SAP S/4HANA
          </span>
          <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-800 shadow-xs">
            Oracle NetSuite
          </span>
          <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-800 shadow-xs">
            Tally Prime
          </span>
          <span className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-800 shadow-xs">
            ICICI Bank Rails
          </span>
        </div>
      </div>
    ),
  },
];

export default function PayAllyFeatures() {
  const [activeTab, setActiveTab] = useState(features[0].id);
  const activeFeature = features.find((f) => f.id === activeTab) || features[0];

  return (
    <section id="features" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Platform Capabilities</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Everything your finance &amp; procurement teams need.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Explore Pay-Ally&apos;s modular capabilities designed to automate routine transactions and shield your business from payment risks.
          </p>
        </div>

        {/* Aesthetic Centered Pill Grid (No horizontal overflow or scrollbar) */}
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

