"use client";

import React from "react";
import { Check, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const phases = [
  {
    phase: "Days 1–4",
    title: "Prepare",
    subtitle: "Start with your business, not a blank system.",
    desc: "We understand your existing processes, data and approval requirements, then configure Pay-Ally around the way your teams actually work.",
    items: [
      "Map your current P2P processes and approval hierarchies",
      "Set up business entities, vendor master, and bank connections",
      "Configure automated matching rules and tolerance thresholds",
    ],
  },
  {
    phase: "Days 5–8",
    title: "Validate",
    subtitle: "Make sure it works before you go live.",
    desc: "Your team tests real workflows and transactions in a controlled sandbox, giving you the opportunity to identify gaps and refine the setup.",
    items: [
      "Test key P2P transactions with actual vendor invoices",
      "Validate approval escalations and statutory MSME flags",
      "Incorporate department feedback and lock the setup",
    ],
  },
  {
    phase: "Days 9–12",
    title: "Enable",
    subtitle: "Get your people ready for the change.",
    desc: "Role-based training helps users understand how Pay-Ally fits into their day-to-day work, making the transition seamless across departments.",
    items: [
      "Role-specific training for procurement, finance, and ops",
      "Hands-on walkthroughs with real invoice edge cases",
      "User readiness sign-off across all operating entities",
    ],
  },
  {
    phase: "Days 13–14 · Go-Live",
    title: "Put into Practice",
    subtitle: "Move from testing to real-world use.",
    desc: "With the environment validated and users prepared, Pay-Ally moves into live production across your configured procure-to-pay processes.",
    items: [
      "Activate production environment and ERP sync",
      "Move validated workflows into live operational processing",
      "Begin processing vendor invoices and automated matching",
    ],
  },
  {
    phase: "Post-Go-Live",
    title: "Embed & Improve",
    subtitle: "Keep the momentum after launch.",
    desc: "Once live, our team stays through initial cycles, resolving early questions and tuning parameters as transaction volumes settle.",
    items: [
      "Dedicated hypercare and live transaction monitoring",
      "Fast resolution of edge cases and supplier onboarding",
      "Ongoing guidance and tuning to maximize adoption",
    ],
  },
];

export default function PayAllyRoadmap() {
  return (
    <section id="roadmap" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow text-[#8A2332]">Implementation Roadmap</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            From first conversation to go-live in 2 weeks.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Implementation often decides whether software works. We run rollouts ourselves end-to-end, so the system that goes live is the one we agreed with your team.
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
              className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E5E5] shadow-xs hover:border-[#8A2332]/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8A2332] mb-3">
                  <Clock className="w-3 h-3" />
                  <span>{p.phase}</span>
                </div>

                <h3 className="text-[19px] font-bold text-[#1C1A19] mb-1 font-heading">
                  {p.title}
                </h3>
                <p className="text-[12.5px] font-semibold text-[#8A2332] mb-3">
                  {p.subtitle}
                </p>

                <p className="text-[13px] text-[#555E70] leading-relaxed mb-4">
                  {p.desc}
                </p>

                <ul className="space-y-2 list-none p-0 m-0 border-t border-[#E5E5E5] pt-3 text-[12px] text-[#262C3C]">
                  {p.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#8A2332] mt-0.5 shrink-0" />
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

