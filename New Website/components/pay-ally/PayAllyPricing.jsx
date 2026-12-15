"use client";

import React, { useState } from "react";
import { Check, X, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Standard",
    badge: "Startup & SME",
    priceMonthly: "₹1,999",
    priceAnnual: "₹1,499",
    desc: "Ideal for small businesses digitizing core PO and invoice workflows.",
    features: [
      "Supports up to 3 users",
      "Basic invoice processing and PO generation",
      "Core 3-Way Matching automated engine",
      "Standard email support and knowledge base",
    ],
    buttonText: "Start My Free Trial",
    isPopular: false,
  },
  {
    name: "Professional",
    badge: "Growing Teams",
    priceMonthly: "₹3,999",
    priceAnnual: "₹2,999",
    desc: "For multi-entity businesses requiring RFQ comparison and risk detection.",
    features: [
      "Supports up to 5 users",
      "Purchase requisition, RFQ and vendor quotes",
      "AI anomaly and duplicate bank risk alerts",
      "Works with Tally Prime and Zoho Books",
      "Priority business-day response support",
    ],
    buttonText: "Start My Free Trial",
    isPopular: true,
  },
  {
    name: "Premium",
    badge: "Enterprise Assurance",
    priceMonthly: "₹7,999",
    priceAnnual: "₹5,999",
    desc: "Comprehensive procurement control with full AI copilot and bank rails.",
    features: [
      "Supports up to 10 users",
      "Smart Alerts and AI Assistant",
      "Self-serve Vendor Portal & Advance Reconciliation",
      "SAP and direct bank payment connections",
      "Dedicated implementation lead for rollout",
    ],
    buttonText: "Start My Free Trial",
    isPopular: false,
  },
  {
    name: "Enterprise",
    badge: "Global Custom",
    priceMonthly: "Custom",
    priceAnnual: "Custom",
    desc: "Tailored multi-country architectures with bespoke ERP pipelines.",
    features: [
      "Unlimited users and multi-currency rules",
      "Bespoke ERP connectors (SAP S/4HANA, Oracle)",
      "Custom audit governance and approval matrices",
      "24/7 dedicated enterprise SLA support",
      "On-premise or dedicated private cloud deployment",
    ],
    buttonText: "Talk to Sales",
    isPopular: false,
  },
];

const comparisonSections = [
  {
    title: "Core Features",
    rows: [
      { name: "3-Way Invoice Matching Engine", values: [true, true, true, true] },
      { name: "PO & Invoice Automated Ingestion", values: [true, true, true, true] },
      { name: "Duplicate Claims Prevention", values: [true, true, true, true] },
      { name: "Supported User Seats", values: ["3 Users", "5 Users", "10 Users", "Unlimited"] },
    ],
  },
  {
    title: "Advance Features",
    rows: [
      { name: "AI OCR Smart Scanner", values: [false, true, true, true] },
      { name: "Purchase Requisition & RFQ Engine", values: [false, true, true, true] },
      { name: "AI Risk & Anomaly Score", values: [false, false, true, true] },
      { name: "Vendor Advance Reconciliations", values: [false, false, true, true] },
      { name: "Self-Serve Supplier Portal", values: [false, false, true, true] },
    ],
  },
  {
    title: "Integrations",
    rows: [
      { name: "Tally & Zoho Books Sync", values: [false, true, true, true] },
      { name: "SAP & Custom ERP Connectors", values: [false, false, true, true] },
      { name: "ICICI Bank Payout Direct Link", values: [false, false, true, true] },
    ],
  },
  {
    title: "Support",
    rows: [
      {
        name: "Support SLAs",
        values: ["Standard Email", "Priority Email", "Dedicated Lead", "24/7 White-Glove"],
      },
      { name: "Dedicated Onboarding Manager", values: [false, false, true, true] },
    ],
  },
];

export default function PayAllyPricing() {
  const [billingCycle, setBillingCycle] = useState("annual");
  const [showCompare, setShowCompare] = useState(true);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="eyebrow text-[#2F5BFF]">Transparent Pricing</span>
          <h2 className="text-[32px] sm:text-[42px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Plans built to scale with your transaction volume.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70] mb-8">
            Every plan includes our core 3-way matching engine, ISO 27001 data protection, and an unbroken audit trail.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-white text-[#0B1020] shadow-sm"
                  : "text-[#64748B] hover:text-[#0B1020]"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full text-[13.5px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-[#0B1020] text-white shadow-sm"
                  : "text-[#64748B] hover:text-[#0B1020]"
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-[#10B981] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all relative ${
                plan.isPopular
                  ? "bg-[#0B1020] text-white shadow-xl border-2 border-[#2F5BFF]"
                  : "bg-white text-[#0B1020] border border-[#E2E8F0] hover:shadow-md"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2F5BFF] text-white text-[10.5px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <span
                  className={`text-[12px] font-bold uppercase tracking-wider block mb-2 ${
                    plan.isPopular ? "text-[#38BDF8]" : "text-[#2F5BFF]"
                  }`}
                >
                  {plan.badge}
                </span>

                <h3 className="text-[22px] font-bold font-heading mb-2">
                  {plan.name}
                </h3>

                <p
                  className={`text-[13px] leading-relaxed mb-6 ${
                    plan.isPopular ? "text-[#94A3B8]" : "text-[#64748B]"
                  }`}
                >
                  {plan.desc}
                </p>

                <div className="mb-6 pb-6 border-b border-[#E2E8F0]/30">
                  <span className="text-3xl font-extrabold font-heading">
                    {billingCycle === "annual" ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  {plan.priceMonthly !== "Custom" && (
                    <span
                      className={`text-[13px] ml-1.5 ${
                        plan.isPopular ? "text-[#94A3B8]" : "text-[#64748B]"
                      }`}
                    >
                      / month / entity
                    </span>
                  )}
                </div>

                <ul className="space-y-3 list-none p-0 m-0 mb-8 text-[13px]">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.isPopular ? "text-[#38BDF8]" : "text-[#2F5BFF]"
                        }`}
                      />
                      <span className={plan.isPopular ? "text-[#CBD5E1]" : "text-[#334155]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href="#demo"
                  className={`btn w-full text-center py-3 text-[14px] font-semibold rounded-xl ${
                    plan.isPopular ? "btn wh" : "btn pri"
                  }`}
                >
                  {plan.buttonText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compare Plans Breakdown */}
        <div className="max-w-7xl mx-auto mt-14 space-y-4">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setShowCompare((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setShowCompare((prev) => !prev);
              }
            }}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#CBD5E1] border-l-4 border-l-[#0A1226] hover:border-[#1b2540] rounded-2xl px-6 py-5 shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div>
              <h3 className="text-[20px] sm:text-[24px] font-heading font-semibold text-[#0B1020]">
                Compare Plans Breakdown
              </h3>
              <p className="text-[14px] text-[#64748B] mt-1">
                Detailed feature, integration, and support comparison across all Pay-Ally editions.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#0A1226] group-hover:bg-[#1b2540] text-white text-[13.5px] font-semibold shadow-xs transition-colors shrink-0">
              <span>{showCompare ? "Hide Comparison" : "Show Comparison"}</span>
              <ChevronDown
                className={`w-4 h-4 text-white transition-transform duration-200 ${
                  showCompare ? "rotate-180" : ""
                }`}
              />
            </span>
          </div>

          {showCompare && (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B1020] text-white">
                      <th className="py-4 px-5 text-[13px] font-semibold uppercase tracking-wider w-[32%]">
                        Plan Features
                      </th>
                      {plans.map((plan) => (
                        <th
                          key={plan.name}
                          className="py-4 px-4 text-center w-[17%]"
                        >
                          <div className="text-[15px] font-bold text-white">
                            {plan.name}
                          </div>
                          <div className="text-[12px] font-medium text-[#94A3B8] mt-0.5">
                            {billingCycle === "annual"
                              ? plan.priceAnnual
                              : plan.priceMonthly}
                            {plan.priceMonthly !== "Custom" && "/ month / entity"}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonSections.map((section) => (
                      <React.Fragment key={section.title}>
                        <tr className="bg-[#F8FAFC] border-y border-[#E2E8F0]">
                          <td
                            colSpan={5}
                            className="py-3 px-5 text-[12px] font-bold uppercase tracking-wider text-[#2F5BFF]"
                          >
                            {section.title}
                          </td>
                        </tr>
                        {section.rows.map((row, rIdx) => (
                          <tr
                            key={row.name}
                            className={`border-b border-[#F1F5F9] last:border-b-0 ${
                              rIdx % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white"
                            }`}
                          >
                            <td className="py-3.5 px-5 text-[13.5px] font-medium text-[#0B1020]">
                              {row.name}
                            </td>
                            {row.values.map((val, pIdx) => (
                              <td
                                key={pIdx}
                                className="py-3.5 px-4 text-center text-[13px] font-medium text-[#334155]"
                              >
                                {typeof val === "boolean" ? (
                                  val ? (
                                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                                      <Check className="w-3.5 h-3.5" />
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50/70 border border-red-200/70 text-red-400">
                                      <X className="w-3.5 h-3.5" />
                                    </span>
                                  )
                                ) : (
                                  <span>{val}</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

