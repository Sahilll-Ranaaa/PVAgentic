"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { selectedWorkData } from "@/data/content";

export default function SelectedWork() {
  // Default to first item expanded
  const [expandedId, setExpandedId] = useState("p2p");
  const { heading, intro, projects } = selectedWorkData;

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="selected-work"
      className="py-16 md:py-24 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="max-w-[760px] mb-12 md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Case Studies</span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            {heading}
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#4B5364] max-w-[680px]">
            {intro}
          </p>
        </motion.div>

        {/* Minimal Interactive Directory / Ledger */}
        <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_12px_36px_-16px_rgba(11,16,32,0.06)] overflow-hidden divide-y divide-[#EBF0F8]">
          {projects.map((proj, idx) => {
            const isExpanded = expandedId === proj.id;
            const itemNum = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={proj.id}
                className={`transition-colors duration-200 ${
                  isExpanded ? "bg-[#FFFFFF]" : "hover:bg-[#FFFFFF]"
                }`}
              >
                {/* Clickable Row Header */}
                <button
                  type="button"
                  onClick={() => toggleProject(proj.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left py-4 sm:py-5 px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 outline-none group cursor-pointer"
                >
                  {/* Left: Number + Sector + Title */}
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
                    <span className="font-heading font-bold text-[14px] text-[#94A3B8] shrink-0 w-6">
                      {itemNum}
                    </span>

                    <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider text-[#64748B] bg-white border border-[#E5E5E5] px-2.5 py-1 rounded-md shrink-0">
                      {proj.sector.split("&")[0].trim()}
                    </span>

                    <h3
                      className={`text-[16.5px] sm:text-[18px] font-heading font-semibold transition-colors truncate ${
                        isExpanded
                          ? "text-[#8A2332]"
                          : "text-[#1C1A19] group-hover:text-[#8A2332]"
                      }`}
                    >
                      {proj.title}
                    </h3>
                  </div>

                  {/* Right: Key Result Pill + Chevron */}
                  <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 shrink-0 pl-10 md:pl-0">
                    <div
                      className={`inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium px-3 py-1 rounded-full transition-colors ${
                        isExpanded
                          ? "bg-[#FDF2F4] border border-[#BFDBFE] text-[#1E40AF]"
                          : "bg-[#FFFFFF] border border-[#E5E5E5] text-[#475569] group-hover:border-[#D4D4D8] group-hover:text-[#1C1A19]"
                      }`}
                    >
                      <TrendingUp className="w-3.5 h-3.5 text-[#8A2332] shrink-0" />
                      <span className="truncate max-w-[280px] sm:max-w-[420px]">
                        {proj.resultLine}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full grid place-items-center shrink-0 transition-transform duration-250 ${
                        isExpanded
                          ? "bg-[#FDF2F4] text-[#8A2332] rotate-180"
                          : "text-[#94A3B8] group-hover:text-[#8A2332] group-hover:bg-[#F5F5F6]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Smooth Expandable Context & Metrics Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={`content-${proj.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-8 pt-2 pb-6 sm:pb-7 border-t border-[#EDF2F7]">
                        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-10 items-center">
                          {/* Left: Full Sector, Narrative & Result Summary */}
                          <div>
                            <div className="flex items-center gap-2 mb-2 sm:hidden">
                              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#64748B] bg-white border border-[#E5E5E5] px-2.5 py-0.5 rounded">
                                Sector: {proj.sector}
                              </span>
                            </div>

                            <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#475569] mb-4">
                              {proj.description}
                            </p>

                            <div className="flex items-start gap-2 text-[13px] font-medium text-[#065F46] bg-[#F0FDF4] border border-[#BBF7D0] p-3 rounded-xl">
                              <Sparkles className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                              <span>
                                <strong>Impact Delivery:</strong> {proj.resultLine}
                              </span>
                            </div>
                          </div>

                          {/* Right: Key Impact Metric Blocks */}
                          <div className="grid grid-cols-3 gap-3 bg-white border border-[#E5E5E5] p-4 sm:p-5 rounded-xl shadow-xs">
                            {proj.stats.map((stat, sIdx) => (
                              <div key={sIdx} className="text-center sm:text-left">
                                <span className="block font-heading font-bold text-[20px] sm:text-[24px] text-[#8A2332] leading-none mb-1.5">
                                  {stat.value}
                                </span>
                                <span className="block text-[11px] sm:text-[11.5px] font-medium text-[#64748B] leading-tight">
                                  {stat.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
