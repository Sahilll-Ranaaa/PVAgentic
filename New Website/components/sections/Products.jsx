"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { productsData } from "@/data/content";
import {
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// SVG Icons matching each product
function ProductIcon({ id, className = "w-[18px] h-[18px]" }) {
  if (id === "pay-ally") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="20" r="1.4" fill="currentColor" />
        <circle cx="18" cy="20" r="1.4" fill="currentColor" />
        <path d="M3 4h2.5l2.2 10.5h10.3L20 8H7M12 8.5v3M10.5 10h3" />
      </svg>
    );
  }
  if (id === "vendor") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3.5 2 4 0 .5 2 3.5 2 4 0 .5 2 3.5 2 4 0 .5 2 4 2 4 0" />
        <path d="M9 20v-5h6v5" />
      </svg>
    );
  }
  if (id === "ap") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <rect x="8" y="7" width="8" height="10" rx="1" />
        <path d="M10 11h4M10 14h4" />
      </svg>
    );
  }
  if (id === "expense") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
      </svg>
    );
  }
  if (id === "comp-ally") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (id === "fam-ally") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="5" rx="1" />
        <path d="M5 9v10h14V9M10 13h4" />
      </svg>
    );
  }
  if (id === "task") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    );
  }
  if (id === "crm") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return null;
}

// Distinct brand color pairings and mockup canvas themes for each product
const productTheme = {
  "pay-ally": {
    activeBg: "bg-[#EFF6FF]",
    activeText: "text-[#2563EB]",
    accentBar: "bg-[#2563EB]",
    activeChevron: "text-[#2563EB]",
    canvasBg: "from-[#F8FAFC] to-[#EEF4FF] border-[#DFE6F2]",
    badgeBg: "bg-[#EEF2FF] text-[#2563EB]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#2563EB]",
  },
  vendor: {
    activeBg: "bg-[#EEF2FF]",
    activeText: "text-[#4F46E5]",
    accentBar: "bg-[#4F46E5]",
    activeChevron: "text-[#4F46E5]",
    canvasBg: "from-[#F8FAFC] to-[#EEF2FF] border-[#E0E7FF]",
    badgeBg: "bg-[#EEF2FF] text-[#4F46E5]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#4F46E5]",
  },
  ap: {
    activeBg: "bg-[#FFF1F2]",
    activeText: "text-[#E11D48]",
    accentBar: "bg-[#E11D48]",
    activeChevron: "text-[#E11D48]",
    canvasBg: "from-[#FFF8F8] to-[#FFE4E6] border-[#FECDD3]",
    badgeBg: "bg-[#FFF1F2] text-[#E11D48]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#E11D48]",
  },
  expense: {
    activeBg: "bg-[#FFFBEB]",
    activeText: "text-[#D97706]",
    accentBar: "bg-[#D97706]",
    activeChevron: "text-[#D97706]",
    canvasBg: "from-[#FFFCF3] to-[#FEF3C7] border-[#FDE68A]",
    badgeBg: "bg-[#FFFBEB] text-[#D97706]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#D97706]",
  },
  "comp-ally": {
    activeBg: "bg-[#ECFDF5]",
    activeText: "text-[#059669]",
    accentBar: "bg-[#059669]",
    activeChevron: "text-[#059669]",
    canvasBg: "from-[#F4FDF8] to-[#D1FAE5] border-[#A7F3D0]",
    badgeBg: "bg-[#ECFDF5] text-[#059669]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#059669]",
  },
  "fam-ally": {
    activeBg: "bg-[#F5F3FF]",
    activeText: "text-[#7C3AED]",
    accentBar: "bg-[#7C3AED]",
    activeChevron: "text-[#7C3AED]",
    canvasBg: "from-[#FAF7FF] to-[#EDE9FE] border-[#DDD6FE]",
    badgeBg: "bg-[#F5F3FF] text-[#7C3AED]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#7C3AED]",
  },
  task: {
    activeBg: "bg-[#ECFEFF]",
    activeText: "text-[#0891B2]",
    accentBar: "bg-[#0891B2]",
    activeChevron: "text-[#0891B2]",
    canvasBg: "from-[#F2FEFF] to-[#CCFBF1] border-[#99F6E4]",
    badgeBg: "bg-[#ECFEFF] text-[#0891B2]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#0891B2]",
  },
  crm: {
    activeBg: "bg-[#FDF2F8]",
    activeText: "text-[#DB2777]",
    accentBar: "bg-[#DB2777]",
    activeChevron: "text-[#DB2777]",
    canvasBg: "from-[#FDF4F9] to-[#FCE7F3] border-[#FBCFE8]",
    badgeBg: "bg-[#FDF2F8] text-[#DB2777]",
    collabTag: "bg-white border border-[#CBD5E1] text-[#0F172A] shadow-xs",
    tagIcon: "text-[#DB2777]",
  },
};

const productGroups = [
  {
    name: "Procure-to-pay",
    productIds: ["pay-ally", "vendor", "ap", "expense"],
  },
  {
    name: "Governance and control",
    productIds: ["comp-ally", "fam-ally"],
  },
  {
    name: "Productivity and sales",
    productIds: ["task", "crm"],
  },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState("pay-ally");
  const scrollContainerRef = useRef(null);

  const currentProduct =
    productsData.find((p) => p.id === activeTab) || productsData[0];
  const activeTheme = productTheme[activeTab] || productTheme["pay-ally"];

  const selectProduct = (id) => {
    setActiveTab(id);
    const el = document.getElementById(`tab-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % productsData.length;
      selectProduct(productsData[nextIndex].id);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex =
        (index - 1 + productsData.length) % productsData.length;
      selectProduct(productsData[prevIndex].id);
    }
  };

  return (
    <section id="products" className="pt-20 md:pt-28 pb-12 md:pb-16 bg-[#F5F5F5]">
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="max-w-[760px] mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Products &amp; solutions</span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[52px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            What we offer
          </h2>
          <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#4B5364] max-w-[620px]">
            Each product works on its own. Start with the one that solves your
            most pressing problem and add others when you need them.
          </p>
        </motion.div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8 items-start">
          {/* Left: Scalable Product Names Navigation Grouped in 3 Suites */}
          <nav
            className="flex flex-col bg-[#F8FAFD] border border-[#E2E8F0] rounded-[20px] p-3 shadow-[0_4px_20px_-8px_rgba(11,16,32,0.04)] lg:sticky lg:top-[100px]"
            role="tablist"
            aria-label="Enterprise Products"
          >
            {/* Header: Suite Count */}
            <div className="flex items-center justify-between px-2.5 pt-1.5 pb-3 border-b border-[#EBF0F7] mb-1.5 shrink-0">
              <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#64748B]">
                Enterprise Suite
              </span>
              <span className="text-[11px] font-semibold text-[#2F5BFF] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full">
                {productsData.length} Products
              </span>
            </div>

            {/* Scrollable Container: Exactly 5 products visible, smooth scroll for the rest */}
            <div
              ref={scrollContainerRef}
              className="h-[348px] overflow-y-auto custom-scrollbar flex flex-col gap-1 pr-1"
            >
              {productGroups.map((group, gIdx) => {
                const groupProducts = productsData.filter((p) =>
                  group.productIds.includes(p.id)
                );

                return (
                  <div key={gIdx} className="flex flex-col gap-1 mb-1">
                    {/* Group Label */}
                    <div className="pt-2.5 pb-1 px-2.5">
                      <span className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#64748B]">
                        {group.name}
                      </span>
                    </div>

                    {/* Group Products List */}
                    {groupProducts.map((prod) => {
                      const globalIdx = productsData.findIndex((p) => p.id === prod.id);
                      const isActive = prod.id === activeTab;
                      const theme = productTheme[prod.id] || productTheme["pay-ally"];

                      return (
                        <button
                          key={prod.id}
                          type="button"
                          role="tab"
                          id={`tab-${prod.id}`}
                          aria-selected={isActive}
                          aria-controls={`panel-${prod.id}`}
                          onClick={() => selectProduct(prod.id)}
                          onKeyDown={(e) => handleKeyDown(e, globalIdx)}
                          className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-all duration-200 relative overflow-hidden outline-none w-full ${
                            isActive
                              ? "bg-white border border-[#D8E2F0] shadow-[0_8px_22px_-4px_rgba(47,91,255,0.14),0_2px_6px_-1px_rgba(0,0,0,0.04)] translate-x-1"
                              : "bg-transparent border border-transparent hover:bg-white hover:border-[#E2E8F0] hover:translate-x-0.5 text-[#0B1020]"
                          }`}
                        >
                          {/* Smooth sliding left active accent indicator */}
                          {isActive && (
                            <motion.span
                              layoutId="productAccentIndicator"
                              className={`absolute left-0 top-2 bottom-2 w-[3.5px] ${theme.accentBar} rounded-r`}
                              transition={{ type: "spring", stiffness: 350, damping: 30 }}
                            />
                          )}

                          {/* Icon Container */}
                          <div
                            className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 transition-all duration-200 ${
                              isActive
                                ? `${theme.activeBg} ${theme.activeText} scale-105 shadow-sm`
                                : "bg-neutral-100 text-[#64748B] hover:bg-neutral-200/60 hover:text-[#475569]"
                            }`}
                          >
                            <ProductIcon id={prod.id} className="w-[18px] h-[18px]" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <strong className="block text-[14px] font-semibold text-[#0B1020] truncate">
                              {prod.name}
                            </strong>
                            <span className="block text-[11.5px] text-[#64748B] truncate">
                              {prod.subtitle}
                            </span>
                          </div>

                          <ChevronRight
                            className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                              isActive
                                ? `${theme.activeChevron} opacity-100 translate-x-0`
                                : "opacity-0 -translate-x-1"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Right: Active Product Viewport with AnimatePresence */}
          <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-6 sm:p-7 lg:p-8 shadow-[0_16px_36px_-16px_rgba(11,16,32,0.08)] overflow-hidden w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8 items-center w-full"
              >
                {/* Product Info */}
                <div className="flex flex-col">
                  <span
                    className={`inline-block text-[11.5px] font-bold uppercase tracking-[0.05em] ${activeTheme.badgeBg} px-3 py-1 rounded-full w-fit mb-3`}
                  >
                    {currentProduct.badge}
                  </span>

                  <h3 className="text-[21px] sm:text-[24px] font-heading font-semibold text-[#0B1020] leading-[1.25] mb-3">
                    {currentProduct.title}
                  </h3>

                  <p className="text-[14.5px] sm:text-[15px] leading-[1.55] text-[#4B5364] mb-5">
                    {currentProduct.description}
                  </p>

                  {/* Chips Grid */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {currentProduct.chips.map((chip, cIdx) => (
                      <motion.div
                        key={cIdx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: cIdx * 0.04, duration: 0.2 }}
                        className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#2D3748] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1.5 rounded-lg"
                      >
                        <ShieldCheck className={`w-3.5 h-3.5 ${activeTheme.tagIcon} shrink-0`} />
                        <span>{chip}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Row */}
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-block"
                    >
                      <Link
                        href={currentProduct.ctaLink}
                        className="btn pri inline-flex items-center gap-2 py-2.5 px-5 rounded-md text-[14px]"
                      >
                        <span>{currentProduct.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Product Interactive Canvas Mockup */}
                <div
                  className={`relative bg-gradient-to-br ${activeTheme.canvasBg} rounded-[16px] p-5 sm:p-6 min-h-[320px] flex flex-col justify-center items-center shadow-inner overflow-hidden border`}
                >
                  {/* Floating Collaborator Tag */}
                  <motion.div
                    className={`absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 ${activeTheme.collabTag} text-[10.5px] font-medium px-2.5 py-1 rounded-full shadow-md`}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                  >
                    <User className={`w-3.5 h-3.5 ${activeTheme.tagIcon}`} />
                    <span>{currentProduct.mockup.collaborator}</span>
                  </motion.div>

                  {/* Mockup Card Window */}
                  <motion.div
                    className="w-full max-w-[320px] bg-white border border-[#CBD5E1] rounded-[12px] shadow-[0_12px_28px_-8px_rgba(15,23,42,0.12)] overflow-hidden"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  >
                    <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-3.5 py-2 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                        <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      </div>
                      <span className="text-[9.5px] font-bold tracking-wider text-[#64748B] uppercase">
                        {currentProduct.mockup.header}
                      </span>
                    </div>

                    <div className="p-3.5 flex flex-col gap-2.5">
                      {currentProduct.mockup.rows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-center justify-between text-[12px] border-b border-neutral-100 pb-1.5 last:border-0 last:pb-0"
                        >
                          <span className="text-[#64748B] font-medium">
                            {row.label}
                          </span>

                          {row.type === "tag-success" && (
                            <span className="bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[10.5px] font-semibold px-2 py-0.5 rounded">
                              {row.value}
                            </span>
                          )}
                          {row.type === "tag-info" && (
                            <span className="bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[10.5px] font-semibold px-2 py-0.5 rounded">
                              {row.value}
                            </span>
                          )}
                          {row.type === "highlight-blue" && (
                            <span className="font-bold text-[#2F5BFF]">
                              {row.value}
                            </span>
                          )}
                          {row.type === "highlight-teal" && (
                            <span className="font-bold text-[#1BB1CB]">
                              {row.value}
                            </span>
                          )}
                          {row.type === "text" && (
                            <span className="font-semibold text-[#0B1020]">
                              {row.value}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Floating Integration Badge */}
                  <motion.div
                    className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1.5 bg-white border border-[#CBD5E1] text-[#0F172A] text-[10.5px] font-semibold px-2.5 py-1 rounded-full shadow-md"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  >
                    <span className="pulse-dot" />
                    <span>{currentProduct.mockup.footerBadge}</span>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
