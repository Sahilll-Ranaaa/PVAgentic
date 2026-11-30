"use client";

import React from "react";
import { Check, Clock } from "lucide-react";
import { motion } from "framer-motion";

const phases = [
  {
    phase: "Weeks 1–2",
    title: "Prepare",
    subtitle: "Configure your entities & obligations.",
    desc: "We execute a stress-free one-time setup, mapping your legal entities, states, compliance laws, and statutory filing calendar into Comp-Ally.",
    items: [
      "Identify applicable Company Law, Tax, FEMA & Labour tasks",
      "Set up legal entities, operating states, and departments",
      "Configure recurring due-date frequencies automatically",
    ],
  },
  {
    phase: "Weeks 3–4",
    title: "Delegate",
    subtitle: "Assign task owners & reviewers.",
    desc: "Every statutory and internal obligation is mapped to a responsible task owner and designated reviewer with custom alert & escalation timelines.",
    items: [
      "Allocate tasks to internal leads and external consultants",
      "Configure pre-due-date alert intervals and escalation rules",
      "Verify bulk proof upload and reviewer approval flows",
    ],
  },
  {
    phase: "Weeks 5–6",
    title: "Enable",
    subtitle: "Train teams on effortless daily usage.",
    desc: "Quick role-based sessions help task owners and leadership navigate dashboards, bulk actions, and documentary proof archiving within minutes.",
    items: [
      "Walkthroughs for task owners and compliance reviewers",
      "Configure weekly automated reporting digests for leadership",
      "Introduce your Dedicated Relationship Manager",
    ],
  },
  {
    phase: "Go-Live",
    title: "Put into Practice",
    subtitle: "Real-time compliance tracking live.",
    desc: "Comp-Ally moves into full operation across your business, dispatching proactive task alerts and storing every statutory filing proof securely.",
    items: [
      "Activate automated due-date notifications and escalations",
      "Track filings in real time across entities and departments",
      "Centralize all challans, returns, and approvals in the vault",
    ],
  },
  {
    phase: "Post-Go-Live",
    title: "Embed & Support",
    subtitle: "Continuous guidance & calendar updates.",
    desc: "Your Dedicated Relationship Manager supports ongoing entity additions, statutory calendar changes, and audit evidence exports.",
    items: [
      "On-call and email support from your Relationship Manager",
      "Weekly leadership visibility with zero manual follow-ups",
      "Continuous regulatory updates across your compliance universe",
    ],
  },
];

export default function CompAllyRoadmap() {
  return (
    <section id="roadmap" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow text-[#2F5BFF]">Implementation Roadmap</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Stress-free one-time setup with continuous RM support.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Comp-Ally is cloud-hosted and quick to configure. We help map your compliance calendar, owners, and escalation paths end-to-end.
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
