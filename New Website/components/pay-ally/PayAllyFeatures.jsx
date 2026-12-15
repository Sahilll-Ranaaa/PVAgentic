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
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SmartInsightsPreview,
  AIAssistantPreview,
  OCRInboxPreview,
  ThreeWayMatchPreview,
  AdvanceAdjustmentPreview,
  VendorPortalPreview,
  ApprovalsPreview,
  ErpBankLinksPreview,
} from "./PayAllyFeaturePreviews";

const features = [
  {
    id: "risk",
    title: "Smart Insights",
    tag: "Real-Time Risk Prevention",
    icon: Sparkles,
    color: "text-[#2F5BFF]",
    desc: "Autonomous anomaly scoring and risk detection before payment execution. Detect duplicate bank accounts, unverified GSTINs, and non-compliant MSME vendor claims before a single rupee leaves the account.",
    bullets: [
      "Duplicate bank IFSC and account detection across vendor masters",
      "Real-time GSTIN and MSME Udyam status validation via live APIs",
      "Late delivery tracking and SLA breach alerts based on PO commitment dates",
    ],
    preview: <SmartInsightsPreview />,
  },
  {
    id: "copilot",
    title: "AI Assistant",
    tag: "Conversational Intelligence",
    icon: Bot,
    color: "text-[#6366F1]",
    desc: "Natural language query interface for CFOs and finance teams. Ask questions about your procurement pipeline, pending approval bottlenecks, vendor exposure, or contract terms and get instant verified answers.",
    bullets: [
      "Natural language queries across thousands of invoices and contracts",
      "Instant summary of vendor spend by department, project, or legal entity",
      "Proactive notifications for approvals approaching SLA limits",
    ],
    preview: <AIAssistantPreview />,
  },
  {
    id: "ocr",
    title: "OCR Inbox",
    tag: "Intelligent Extraction",
    icon: ScanText,
    color: "text-[#06B6D4]",
    desc: "Sub-second neural OCR that extracts line items, quantities, HSN codes, GSTIN numbers, and tax calculations from PDF and paper invoices with 99%+ accuracy.",
    bullets: [
      "Automated extraction from structured and unstructured vendor invoices",
      "Automatic HSN and tax rate validation against master rate books",
      "Zero manual data entry, cutting invoice processing cycle by 80%",
    ],
    preview: <OCRInboxPreview />,
  },
  {
    id: "match",
    title: "3-Way Match",
    tag: "Sub-Second PO-GRN-Invoice Verification",
    icon: GitCompare,
    color: "text-[#10B981]",
    desc: "Instant reconciliation across the Purchase Order, Goods Receipt Note (GRN), and Vendor Invoice. Any variance in unit price, ordered quantity, or tax calculation triggers an immediate rule-based workflow.",
    bullets: [
      "Sub-second comparison across Purchase Order, Goods Receipt Note & Invoice",
      "Configurable tolerance thresholds for freight, weight, and price deviations",
      "Straight-through processing for 100% matched transactions without human delay",
    ],
    preview: <ThreeWayMatchPreview />,
  },
  {
    id: "advance",
    title: "Advance Adjustment",
    tag: "Advance Reconciliation",
    icon: Wallet,
    color: "text-[#F59E0B]",
    desc: "Eliminate payment leakage caused by forgotten vendor advances. Pay-Ally links advance payments directly to the PO and deducts them automatically before final invoice disbursement.",
    bullets: [
      "Full ledger visibility of unadjusted advances per vendor and PO",
      "Automatic deduction from milestone invoices before disbursal sign-off",
      "Zero duplicate payout risk across high-value contracts and capital projects",
    ],
    preview: <AdvanceAdjustmentPreview />,
  },
  {
    id: "portal",
    title: "Vendor Portal",
    tag: "Supplier Engagement",
    icon: Users,
    color: "text-[#0284C7]",
    desc: "Give vendors a dedicated portal to self-onboard, upload compliance documents, submit electronic invoices, and track payment status in real time without calling your accounts team.",
    bullets: [
      "Self-service vendor profile setup, bank proof upload & GSTIN verification",
      "Real-time visibility into PO status, approval stages & estimated payout date",
      "Reduces accounts payable email queries by up to 90%",
    ],
    preview: <VendorPortalPreview />,
  },
  {
    id: "approvals",
    title: "Approvals",
    tag: "Governance & Controls",
    icon: FileCheck2,
    color: "text-[#8B5CF6]",
    desc: "Configure role-based approval hierarchies, entity thresholds, delegation of authority (DOA), and multi-currency signing matrices that adapt to your exact organization structure.",
    bullets: [
      "Threshold-based routing (e.g. Manager > HOD > VP > CFO)",
      "Automated escalation if an approval lingers past the SLA threshold",
      "One-click secure approval via mobile, email, or portal",
    ],
    preview: <ApprovalsPreview />,
  },
  {
    id: "erp",
    title: "ERP & Bank Links",
    tag: "Bidirectional Integration",
    icon: RefreshCw,
    color: "text-[#2F5BFF]",
    desc: "Connect seamlessly to your ERP and your corporate banks. Push cleared payments directly to bank payment gateways and synchronize accounting vouchers without manual re-keying.",
    bullets: [
      "Ready connectors for SAP (S/4HANA & ECC), Oracle, NetSuite, Tally & Zoho",
      "Direct API integration with ICICI Bank and major corporate payment rails",
      "Bi-directional sync ensures ledgers and audit records match to the penny",
    ],
    preview: <ErpBankLinksPreview />,
  },
];

export default function PayAllyFeatures() {
  const [activeTab, setActiveTab] = useState(features[0].id);
  const activeFeature = features.find((f) => f.id === activeTab) || features[0];

  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Platform Capabilities</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Everything your finance &amp; procurement teams need.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Explore Pay-Ally&apos;s modular capabilities designed to automate
            routine transactions and shield your business from payment risks.
          </p>
        </div>

        {/* Aesthetic Centered Pill Grid */}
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
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-[#38BDF8]" : feat.color
                  }`}
                />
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
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14px] text-[#262C3C]"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Interactive Preview */}
              <div className="lg:col-span-6 bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 border border-[#E2E8F0] shadow-xs">
                {activeFeature.preview}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
