"use client";

import React from "react";
import Image from "next/image";
import { XCircle, X, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function PayAllyProblem() {
  return (
    <section id="problem" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#8A2332]">The Operational Problem</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#1C1A19]">
            Delayed visibility leaves room for financial leakage
          </h2>
        </div>

        {/* Side by Side Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Traditional P2P Card */}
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
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1C1A19]">Manual Process Today</h3>
                  <p className="text-[13px] text-[#64748B]">Reactive, slow, error-prone manual checking</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Mistakes found months later, during audit</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>POs, receipts and invoices matched by hand</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Vendor GST and MSME details kept in spreadsheets</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Waiting days for reports</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Advances not adjusted, leading to double or extra payments</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5364] text-[14.5px]">
                  <X className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                  <span>Same data typed again into accounting software and bank portals</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* With Pay-Ally Card */}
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
                      src="/Logo/Pay-Ally Logo.png"
                      alt="Pay-Ally"
                      width={140}
                      height={36}
                      className="h-[24px] sm:h-[26px] w-auto object-contain translate-y-[2px]"
                      unoptimized
                    />
                  </div>
                  <p className="text-[13px] text-[#8A2332] font-semibold mt-1">Proactive, automated, real-time assurance</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 list-none p-0 m-0">
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Duplicates and errors flagged before payment</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Matching done automatically (quantity, rate, tax)</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>GST and MSME status checked live</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Instant answers from the AI Assistant</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Advances adjusted automatically</span>
                </li>
                <li className="flex items-start gap-3 text-[#1C1A19] text-[14.5px] font-medium">
                  <Check className="w-4.5 h-4.5 text-[#8A2332] mt-0.5 shrink-0" />
                  <span>Syncs with your accounting software and bank</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

