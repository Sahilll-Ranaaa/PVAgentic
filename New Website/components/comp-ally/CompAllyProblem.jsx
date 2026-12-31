"use client";

import React from "react";
import Image from "next/image";
import { XCircle, X, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function CompAllyProblem() {
  return (
    <section id="problem" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#8A2332]">The Operational Problem</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            Missed filings and lost proofs should never surprise leadership.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            When statutory due dates, tax returns, and documentary proofs live in scattered spreadsheets and email threads, compliance blind spots become inevitable. Comp-Ally replaces manual follow-ups with automated visibility.
          </p>
        </div>

        {/* Side by Side Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Traditional Compliance Tracking Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-[#FAFAFA] rounded-3xl p-7 sm:p-9 border border-[#E5E5E5] shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 pb-5 min-h-[68px] border-b border-[#E5E5E5]">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1C1A19]">Manual process today</h3>
                  <p className="text-[13px] text-[#64748B]">Manual trackers, delayed alerts, hidden risk</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Complex manual spreadsheets across entities, states, and laws</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Upcoming due dates discovered too late without automated alerts</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>No automatic escalation mails to reviewers when tasks go overdue</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Challans and filing proofs buried inside individual employee inboxes</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Tedious one-by-one updates instead of bulk compliance approvals</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Hours spent chasing owners to prepare weekly leadership status decks</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* With Comp-Ally Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-9 border-2 border-[#8A2332] shadow-[0_20px_50px_-15px_rgba(138,35,50,0.15)] flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center gap-3.5 pb-5 min-h-[68px] border-b border-[#F1F5F9]">
                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1C1A19] leading-none m-0">With</h3>
                    <Image
                      src="/Logo/Comp-ally Logo.png"
                      alt="Comp-Ally"
                      width={130}
                      height={32}
                      className="h-[19px] sm:h-[21px] w-auto object-contain translate-y-[1px]"
                      unoptimized
                    />
                  </div>
                  <p className="text-[13px] text-[#8A2332] font-semibold mt-1">Automated alerts, escalations &amp; proof vault</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Simple one-time cloud-hosted automated setup for all compliance tasks</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Real-time task alerts whenever a compliance deadline is upcoming or overdue</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Automatic escalation emails to reviewers if tasks pass their cut-off date</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Stores all documentary proofs cleanly with bulk upload &amp; approval clicks</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Interactive dashboards by state, category, legal entity &amp; department</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Automatic weekly reporting &amp; dedicated relationship manager support</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
