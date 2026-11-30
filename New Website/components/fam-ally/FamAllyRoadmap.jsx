"use client";

import React from "react";
import { Check, Clock } from "lucide-react";
import { motion } from "framer-motion";

const phases = [
  {
    phase: "Weeks 1–4",
    title: "Prepare",
    subtitle: "Map your asset master & locations.",
    desc: "We align on your asset groups, legal entities, custodian hierarchy, and tagging conventions, configuring Fam-Ally around your statutory register.",
    items: [
      "Audit and clean your existing Fixed Asset Register (FAR)",
      "Configure entity, branch, department, and asset group structure",
      "Define barcode, QR Code, or RFID numbering logic",
    ],
  },
  {
    phase: "Weeks 5–8",
    title: "Validate",
    subtitle: "Verify tagging & workflows before launch.",
    desc: "Your finance and IT teams test asset commissioning, physical tag scanning, movement approvals, and disposal flows in a live sandbox.",
    items: [
      "Generate sample Barcode/QR tags and test mobile scanning",
      "Validate inter-entity and departmental movement approvals",
      "Confirm reconciliation reports and document archival structure",
    ],
  },
  {
    phase: "Weeks 9–10",
    title: "Enable",
    subtitle: "Equip custodians and field auditors.",
    desc: "Role-based onboarding trains operations staff, custodians, and audit teams to use both the web register and mobile scanning app.",
    items: [
      "Hands-on mobile audit app training for verification teams",
      "Walkthroughs for movement management and disposal requests",
      "Custodian sign-off across operating branches",
    ],
  },
  {
    phase: "Go-Live",
    title: "Put into Practice",
    subtitle: "Move to live digital asset governance.",
    desc: "With tagging live and custodians mapped, Fam-Ally takes over full asset tracking, document storage, and lifecycle approvals.",
    items: [
      "Launch centralized cloud FAR across all entities",
      "Roll out mobile physical verification cycles",
      "Activate approval-driven transfers and disposals",
    ],
  },
  {
    phase: "Post-Go-Live",
    title: "Embed & Improve",
    subtitle: "Continuous audit readiness all year.",
    desc: "Our team stays beside you through initial physical audit cycles, ensuring clean reconciliation reports and effortless statutory sign-offs.",
    items: [
      "Support during first quarterly and annual asset audits",
      "Refinement of reporting templates and approval matrices",
      "Ongoing guidance as new locations and assets are added",
    ],
  },
];

export default function FamAllyRoadmap() {
  return (
    <section id="roadmap" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow text-[#2F5BFF]">Implementation Roadmap</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            From asset register cleanup to mobile audits in 6 to 10 weeks.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            We handle onboarding ourselves end-to-end, ensuring every asset record, custodian, and physical tag aligns cleanly with your statutory books.
          </p>
        </div>

        {/* 5-Phase Horizontal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {phases.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#FAFAFA] rounded-2xl p-5 sm:p-6 border border-[#E2E8F0] shadow-xs hover:border-[#2F5BFF]/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2F5BFF] bg-[#2F5BFF]/10 px-2.5 py-1 rounded-full mb-3">
                  <Clock className="w-3 h-3" />
                  <span>{p.phase}</span>
                </div>

                <h3 className="text-[19px] font-bold text-[#0B1020] mb-1 font-heading">
                  {p.title}
                </h3>
                <p className="text-[12.5px] font-semibold text-[#2F5BFF] mb-3">
                  {p.subtitle}
                </p>

                <p className="text-[13px] text-[#555E70] leading-relaxed mb-4">
                  {p.desc}
                </p>

                <ul className="space-y-2 list-none p-0 m-0 border-t border-[#E2E8F0] pt-3 text-[12px] text-[#262C3C]">
                  {p.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
