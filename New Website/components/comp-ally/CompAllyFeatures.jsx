"use client";

import React, { useState } from "react";
import {
  Settings,
  MousePointerClick,
  Layers,
  Newspaper,
  Send,
  BellRing,
  CloudCog,
  Users,
  CheckCircle2,
  FileCheck2,
  MailWarning,
  Headphones,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: "setup",
    title: "Simple one-time setup",
    tag: "Automated Cloud Onboarding",
    icon: Settings,
    color: "text-[#2F5BFF]",
    desc: "Execute a cloud hosted, stress-free, automated set up for your tasks.",
    bullets: [
      "Pre-mapped compliance applicability across Direct Tax, Indirect Tax, Company Law, FEMA & Labour Laws",
      "Cloud-hosted workspace configured once with zero heavy IT infrastructure",
      "Automated recurring task generation for monthly, quarterly, and annual filings",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <span className="text-[11.5px] font-bold text-[#2F5BFF] uppercase">CLOUD SETUP WIZARD</span>
          <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            Ready in 1 Setup
          </span>
        </div>
        <div className="space-y-2 text-[12px]">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <span className="font-medium text-slate-800">1. Legal Entities &amp; States Mapped</span>
            <span className="text-emerald-600 font-bold">Done ✓</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <span className="font-medium text-slate-800">2. Statutory Categories Imported</span>
            <span className="text-emerald-600 font-bold">Done ✓</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <span className="font-medium text-slate-800">3. Recurring Due Dates Scheduled</span>
            <span className="text-blue-600 font-bold">Automated ✓</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "easy",
    title: "Easy to use",
    tag: "Bulk Upload & Approval",
    icon: MousePointerClick,
    color: "text-[#10B981]",
    desc: "Now upload, update, and approve compliances in bulk within clicks.",
    bullets: [
      "Bulk upload documentary proofs, returns, and payment challans at once",
      "One-click batch status updates and reviewer sign-offs across multiple filings",
      "Zero steep learning curve for finance, legal, and regional compliance teams",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between text-[12px] pb-2 border-b border-slate-200">
          <span className="font-bold text-slate-900">14 Selected Compliances</span>
          <span className="bg-[#2F5BFF] text-white text-[11px] font-semibold px-3 py-1 rounded-md">
            Approve Selected (14)
          </span>
        </div>
        <div className="space-y-2 text-[12px]">
          <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-medium text-slate-800">GSTR-3B · Maharashtra &amp; Goa</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5" /> Challan Uploaded
            </span>
          </div>
          <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-medium text-slate-800">TDS Payment · Q3 Statutory</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5" /> Proof Attached
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "dashboards",
    title: "Interactive dashboards",
    tag: "Real-Time Data Insights",
    icon: Layers,
    color: "text-[#6366F1]",
    desc: "Easily monitor your compliance objectives! Leverage real time, data-driven insights for a simplified overview.",
    bullets: [
      "Visual compliance breakdown by State, Compliance Category, Entity, and Department",
      "Instant status counters for Complied, Pending Approval, Upcoming, and Overdue",
      "Drill down directly from executive charts into individual compliance records",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-[12px]">
          <span className="font-bold text-slate-900">Compliance Health Overview</span>
          <span className="text-[#2F5BFF] font-semibold">Live Metrics</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
            <span className="text-lg font-bold text-emerald-700 block">436</span>
            <span className="text-[10.5px] text-emerald-800 font-medium">Complied</span>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
            <span className="text-lg font-bold text-amber-700 block">54</span>
            <span className="text-[10.5px] text-amber-800 font-medium">Upcoming</span>
          </div>
          <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
            <span className="text-lg font-bold text-red-700 block">3</span>
            <span className="text-[10.5px] text-red-800 font-medium">Overdue</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[10.5px] text-slate-600 pt-1">
          <span className="bg-slate-100 px-2 py-0.5 rounded">Company Law</span>
          <span className="bg-slate-100 px-2 py-0.5 rounded">Direct Tax</span>
          <span className="bg-slate-100 px-2 py-0.5 rounded">FEMA</span>
          <span className="bg-slate-100 px-2 py-0.5 rounded">Indirect Tax</span>
          <span className="bg-slate-100 px-2 py-0.5 rounded">Labour Laws</span>
        </div>
      </div>
    ),
  },
  {
    id: "reporting",
    title: "Automatic reporting",
    tag: "Executive Weekly Digests",
    icon: Newspaper,
    color: "text-[#06B6D4]",
    desc: "Receive weekly updates on the status of the assigned compliance tasks directly to leadership.",
    bullets: [
      "Automated weekly summary reports consolidated across entities and departments",
      "Leadership visibility without manually compiling status sheets from task owners",
      "Highlights completed filings, pending reviewer sign-offs, and overdue risks",
    ],
    preview: (
      <div className="bg-[#0F172A] rounded-xl border border-[#334155] p-4 text-left text-white space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#334155] text-[12px]">
          <span className="font-semibold text-slate-200">Weekly Leadership Digest</span>
          <span className="text-[10.5px] font-semibold text-[#38BDF8] bg-[#38BDF8]/15 px-2 py-0.5 rounded">
            Every Monday 9:00 AM
          </span>
        </div>
        <div className="bg-[#1E293B] p-3 rounded-lg space-y-1.5 text-[12px]">
          <p className="font-bold text-white">Consolidated Status Report</p>
          <p className="text-slate-300">• 94% on-time completion across 12 entities</p>
          <p className="text-slate-300">• 6 documentary proofs pending reviewer sign-off</p>
          <p className="text-emerald-400 font-semibold">• Audit trail PDF &amp; Excel snapshot attached</p>
        </div>
      </div>
    ),
  },
  {
    id: "delegation",
    title: "Task allocation & delegation",
    tag: "Clear Ownership & Review",
    icon: Send,
    color: "text-[#8B5CF6]",
    desc: "Allocate and delegate compliances to task owners and reviewers and track your progress.",
    bullets: [
      "Assign dedicated preparers (task owners) and reviewers per compliance obligation",
      "Seamless re-allocation or temporary delegation when team members are away",
      "Full visibility into task progress across internal finance and external consultants",
    ],
    preview: (
      <div className="bg-white rounded-xl p-4 border border-slate-200 text-left space-y-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
          Responsibility Matrix
        </span>
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-[12px]">
          <div>
            <strong className="text-slate-900 block">MSME Form-1 Filing</strong>
            <span className="text-slate-500">Owner: Finance Executive</span>
          </div>
          <span className="text-[#2F5BFF] font-bold">Reviewer: CS Lead</span>
        </div>
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-[12px]">
          <div>
            <strong className="text-slate-900 block">PF &amp; ESIC Monthly Remittance</strong>
            <span className="text-slate-500">Owner: HR Payroll Lead</span>
          </div>
          <span className="text-emerald-600 font-bold">Reviewer: VP Finance</span>
        </div>
      </div>
    ),
  },
  {
    id: "alerts",
    title: "Task Alerts",
    tag: "Proactive Due-Date Reminders",
    icon: BellRing,
    color: "text-[#F59E0B]",
    desc: "Get real-time notifications and take necessary actions whenever a task is upcoming or overdue.",
    bullets: [
      "Automated pre-due-date reminders sent ahead of statutory filing deadlines",
      "Instant notifications when new compliances are assigned or returned for proof",
      "Prevents last-minute scrambles, interest charges, and non-compliance penalties",
    ],
    preview: (
      <div className="space-y-2.5 text-left">
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <BellRing className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[13px] text-amber-950 block">Due in 3 Days: GSTR-1 Return</span>
            <p className="text-[11.5px] text-amber-800 mt-0.5">
              Automated reminder dispatched to Indirect Tax Owner (Goa &amp; Karnataka Entities).
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#2F5BFF] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[13px] text-slate-900 block">Real-Time Action Ready</span>
            <p className="text-[11.5px] text-slate-600 mt-0.5">
              Direct link in alert opens the filing record for instant proof upload.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "escalations",
    title: "Automatic escalations",
    tag: "Zero-Miss Governance",
    icon: CloudCog,
    color: "text-[#F43F5E]",
    desc: "Receive escalation mails if the task has not been actioned in the tool beyond a specific date.",
    bullets: [
      "Configurable escalation thresholds trigger alerts automatically when due dates slip",
      "Multi-tier escalation notifies reviewers and department leadership promptly",
      "Creates full accountability so critical statutory filings never fall through the cracks",
    ],
    preview: (
      <div className="space-y-2.5 text-left">
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
          <MailWarning className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[13px] text-red-950 block">Level-2 Escalation Triggered</span>
            <p className="text-[12px] text-red-800 leading-snug mt-0.5">
              FEMA FLA Return passed T-0 action threshold without proof upload. Escalation email sent to Reviewer &amp; CFO.
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-[12px]">
          <span className="text-slate-600 font-medium">Escalation Audit Log</span>
          <span className="text-slate-900 font-bold">Timestamped &amp; Recorded</span>
        </div>
      </div>
    ),
  },
  {
    id: "rm",
    title: "Dedicated Relationship manager",
    tag: "Guided Onboarding & Support",
    icon: Users,
    color: "text-[#0EA5E9]",
    desc: "Reach out through on-call and email support with our team of dedicated relationship managers.",
    bullets: [
      "Direct on-call and email access to your assigned Compliance Relationship Manager",
      "Proactive assistance with entity onboarding, calendar updates, and regulatory shifts",
      "Fast turnaround for bulk user changes, audit exports, and reporting tweaks",
    ],
    preview: (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left space-y-3">
        <div className="flex items-center gap-3 pb-2.5 border-b border-slate-200">
          <div className="w-10 h-10 rounded-full bg-[#2F5BFF] text-white flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-[13.5px] text-slate-900 block">Dedicated Relationship Manager</span>
            <span className="text-[11.5px] text-emerald-600 font-semibold">On-Call &amp; Priority Email Support</span>
          </div>
        </div>
        <div className="text-[12px] text-slate-600 space-y-1.5">
          <p className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5BFF]" />
            <span>Same-day assistance for compliance calendar updates</span>
          </p>
          <p className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5BFF]" />
            <span>Guided setup for new branches &amp; subsidiaries</span>
          </p>
        </div>
      </div>
    ),
  },
];

export default function CompAllyFeatures() {
  const [activeTab, setActiveTab] = useState(features[0].id);
  const activeFeature = features.find((f) => f.id === activeTab) || features[0];

  return (
    <section id="features" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Platform Features</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Everything needed to stay ahead of every compliance.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Explore Comp-Ally&apos;s capabilities engineered for effortless tracking, clear delegation, automated escalations, and executive reporting.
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
