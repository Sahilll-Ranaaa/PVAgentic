"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  Clock,
  Wallet,
  Users,
  FileCheck2,
  GitCompare,
  Send,
  Receipt,
  FileText,
  FileImage,
  Search,
  Inbox,
  MessageSquare,
  PanelLeft,
  Maximize2,
  X,
  ThumbsUp,
  ThumbsDown,
  Mic,
  User,
  LayoutDashboard,
  UserCheck,
  CreditCard,
} from "lucide-react";

/**
 * Interactive preview for Smart Insights risk & anomaly detection.
 */
export function SmartInsightsPreview() {
  const [activeInsight, setActiveInsight] = useState(null);

  const insights = [
    {
      id: 1,
      title: "Duplicate Bank Account Found",
      description:
        "Vendor 'Om Global' shares bank details with 'Om Enterprise' — possible duplicate entity.",
      icon: ShieldAlert,
      bgColor: "bg-red-50/90 border-red-200/80",
      iconColor: "text-red-600",
      badgeText: "High Risk",
      badgeColor: "bg-red-100 text-red-800",
    },
    {
      id: 2,
      title: "Missing MSME Certificate",
      description:
        "MSME status claimed in invoice but no valid Udyam certificate on record.",
      icon: AlertTriangle,
      bgColor: "bg-amber-50/90 border-amber-200/80",
      iconColor: "text-amber-600",
      badgeText: "Action Needed",
      badgeColor: "bg-amber-100 text-amber-800",
    },
    {
      id: 3,
      title: "Late Delivery Detection",
      description:
        "Goods received on or before committed delivery date — vendor has a satisfactory record.",
      icon: Clock,
      bgColor: "bg-emerald-50/90 border-emerald-200/80",
      iconColor: "text-emerald-600",
      badgeText: "Satisfactory",
      badgeColor: "bg-emerald-100 text-emerald-800",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-3.5 border border-[#E5E5E5] shadow-sm space-y-2.5 text-left">
      <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#8A2332]/10 text-[#8A2332] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#1C1A19] text-xs sm:text-sm">
            Smart Insights
          </span>
        </div>
        <span className="bg-[#FFFFFF] text-[#475569] text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E5E5E5] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A2332] animate-pulse" />
          3 found
        </span>
      </div>

      <div className="space-y-2">
        {insights.map((item) => {
          const IconComponent = item.icon;
          const isHovered = activeInsight === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveInsight(item.id)}
              onMouseLeave={() => setActiveInsight(null)}
              className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-2.5 ${
                item.bgColor
              } ${
                isHovered
                  ? "shadow-md -translate-y-0.5 border-[#8A2332]/40 bg-white"
                  : ""
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs ${item.iconColor}`}
              >
                <IconComponent className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] flex-1">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-bold text-[#1C1A19] text-[11.5px]">
                    {item.title}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor}`}
                  >
                    {item.badgeText}
                  </span>
                </div>
                <p className="text-[#475569] leading-snug text-[11px]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive preview for Pay-Ally AI Assistant chat workflow.
 */
export function AIAssistantPreview() {
  const [feedback, setFeedback] = useState({});

  const toggleFeedback = (id, type) => {
    setFeedback((prev) => ({ ...prev, [id]: type }));
  };

  return (
    <div className="bg-white rounded-2xl p-3.5 border border-[#E5E5E5] shadow-sm space-y-2.5 text-left">
      <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-[#FFFFFF] border border-[#E5E5E5] text-[#1C1A19]">
            <PanelLeft className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#1C1A19] text-xs sm:text-sm">
            Pay-Ally AI
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#94A3B8]">
          <Maximize2 className="w-3.5 h-3.5 hover:text-[#1C1A19] cursor-pointer transition-colors" />
          <X className="w-3.5 h-3.5 hover:text-[#1C1A19] cursor-pointer transition-colors" />
        </div>
      </div>

      <div className="space-y-2 text-[11px]">
        <div className="flex justify-end">
          <div className="bg-[#1C1A19] text-white rounded-xl rounded-tr-xs px-3 py-1.5 text-[10.5px] font-medium shadow-xs">
            List all pending Non-PO invoices above 10,000
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="w-5 h-5 rounded-full bg-[#8A2332]/10 border border-[#8A2332]/20 flex items-center justify-center text-[#8A2332] shrink-0 mt-0.5">
            <Sparkles className="w-3 h-3" />
          </div>
          <div className="space-y-1 flex-1">
            <p className="text-[#1C1A19] text-[10.5px] leading-snug">
              Found 6 pending non-PO invoices above ₹10,000, totaling ₹3,84,200.
              Largest: <strong className="font-semibold">INV-9931</strong>{" "}
              (₹1,12,000).
            </p>
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <button
                type="button"
                onClick={() => toggleFeedback(1, "up")}
                className={`hover:text-[#1C1A19] transition ${
                  feedback[1] === "up" ? "text-[#8A2332]" : ""
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => toggleFeedback(1, "down")}
                className={`hover:text-[#1C1A19] transition ${
                  feedback[1] === "down" ? "text-red-500" : ""
                }`}
              >
                <ThumbsDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="bg-[#1C1A19] text-white rounded-xl rounded-tr-xs px-3 py-1.5 text-[10.5px] font-medium shadow-xs">
            Vendor advances paid this month?
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="w-5 h-5 rounded-full bg-[#8A2332]/10 border border-[#8A2332]/20 flex items-center justify-center text-[#8A2332] shrink-0 mt-0.5">
            <Sparkles className="w-3 h-3" />
          </div>
          <div className="space-y-1 flex-1">
            <p className="text-[#1C1A19] text-[10.5px] leading-snug">
              <strong className="font-semibold">₹8,40,000</strong> paid across 5
              vendors. 2 remain unsettled past 30 days.
            </p>
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <button
                type="button"
                onClick={() => toggleFeedback(2, "up")}
                className={`hover:text-[#1C1A19] transition ${
                  feedback[2] === "up" ? "text-[#8A2332]" : ""
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => toggleFeedback(2, "down")}
                className={`hover:text-[#1C1A19] transition ${
                  feedback[2] === "down" ? "text-red-500" : ""
                }`}
              >
                <ThumbsDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-1.5 border-t border-[#F1F5F9] space-y-1">
        <div className="border border-[#D4D4D8] rounded-xl px-3 py-1.5 bg-[#FFFFFF] text-[10.5px] flex items-center justify-between">
          <span className="text-[#94A3B8]">Ask about spend, POs, or vendors...</span>
          <div className="w-5 h-5 rounded-full bg-[#8A2332] text-white flex items-center justify-center">
            <Mic className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive preview for OCR Inbox document extraction flow.
 */
export function OCRInboxPreview() {
  const [isScanning, setIsScanning] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsScanning(true)}
      onMouseLeave={() => setIsScanning(false)}
      className="bg-gradient-to-br from-[#FDF2F4] via-[#F8FAFC] to-[#ECFEFF] rounded-2xl p-4 sm:p-5 border border-[#DBEAFE] shadow-sm relative overflow-hidden min-h-[280px] flex items-center justify-center cursor-pointer select-none group text-left"
    >
      <div className="absolute top-3 left-3 bg-white/95 shadow-xs rounded-xl p-2 text-[10px] max-w-[175px] border border-[#E5E5E5] transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 space-y-0.5">
        <div className="flex items-center justify-between text-[#64748B] font-bold">
          <span className="flex items-center gap-1 text-[#1C1A19]">
            <Inbox className="w-3 h-3 text-[#8A2332]" /> Inbox
          </span>
          <span className="text-amber-600 font-semibold text-[9px]">
            2h ago
          </span>
        </div>
        <p className="text-[#475569] font-semibold truncate text-[10px]">
          Incoming Vendor Invoices
        </p>
      </div>

      <div className="absolute top-3 right-4 bg-white/95 shadow-xs rounded-full px-2.5 py-1 text-[10px] text-[#475569] flex items-center gap-1.5 border border-[#E5E5E5]">
        <MessageSquare className="w-3 h-3 text-[#8A2332]" />
        <span className="font-bold text-[#1C1A19]">99.4%</span>
      </div>

      <div className="absolute bottom-3 left-4 bg-white/95 shadow-xs rounded-xl px-2.5 py-1 text-[10px] font-bold text-[#4A4441] border border-[#E5E5E5]">
        Invoice_8812.pdf
      </div>

      <div className="absolute bottom-3 right-4 bg-white/95 shadow-xs rounded-xl p-2 text-[10px] font-bold text-[#475569] border border-[#E5E5E5] flex flex-col items-center gap-0.5">
        <FileText className="w-4 h-4 text-[#8A2332]" />
        <span className="text-[9px]">PDF</span>
      </div>

      <div className="bg-[#1C1A19] text-white rounded-2xl p-3.5 sm:p-4 shadow-xl relative z-10 w-full max-w-md border border-[#383330] transform transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="grid grid-cols-3 gap-2.5 items-center">
          <div className="bg-white rounded-xl p-2.5 text-center flex flex-col items-center justify-center space-y-1.5 shadow-sm text-[#1C1A19]">
            <div className="w-9 h-9 rounded-lg bg-[#F5F5F6] flex items-center justify-center text-[#64748B]">
              <FileImage className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
              JPEG / PDF
            </span>
          </div>

          <div className="bg-white rounded-xl p-2.5 text-center space-y-1.5 shadow-md text-[#1C1A19] relative overflow-hidden border-2 border-[#8A2332]/50">
            <div className="text-[10px] font-bold text-[#1C1A19] border-b border-[#E5E5E5] pb-1">
              Upload Invoice
            </div>
            <div
              className={`relative py-1.5 rounded border border-dashed border-[#93C5FD] overflow-hidden ${
                isScanning ? "bg-[#FDF2F4]" : "bg-[#FFFFFF]"
              }`}
            >
              {isScanning && (
                <div className="absolute inset-x-0 h-0.5 bg-[#8A2332] shadow-[0_0_8px_#8A2332] animate-pulse top-1/2 -translate-y-1/2" />
              )}
              <span className="font-bold text-[10.5px] text-[#1C1A19] block">
                INV-09021
              </span>
            </div>
            <div className="flex items-center justify-center gap-1 text-[8.5px] font-semibold text-[#475569] pt-0.5">
              <Search className="w-2.5 h-2.5 text-[#8A2332]" />
              <span>AI OCR Scan</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-2.5 shadow-sm text-[#1C1A19] space-y-1 relative">
            <div className="text-[9px] font-bold text-[#64748B] tracking-wider uppercase border-b border-[#F1F5F9] pb-0.5">
              Processed
            </div>
            <div className="space-y-0.5 text-[9.5px] text-[#475569]">
              <div className="font-bold text-[#1C1A19] text-[10px]">
                INV-09021
              </div>
              <div>GSTIN Verified</div>
              <div className="text-emerald-600 font-semibold">₹14,20,000</div>
            </div>
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs absolute -bottom-1 -right-1 ring-2 ring-white">
              ✓
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive preview for 3-Way Match across PO, GRN, and Invoice.
 */
export function ThreeWayMatchPreview() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cards = [
    {
      id: 1,
      title: "Purchase Order",
      numberBadge: "PO/KC/GM/109",
      detailLabel: "PO Details",
      goodsTag: "GOODS",
      qty: "12 Nos",
      totalPrice: "₹ 18,00,000",
    },
    {
      id: 2,
      title: "GRN",
      numberBadge: "GRN/711",
      detailLabel: "GRN Details",
      goodsTag: null,
      qty: "7 Nos",
      totalPrice: "₹ 10,50,000",
    },
    {
      id: 3,
      title: "Invoice",
      numberBadge: "INV-67",
      detailLabel: "Invoice Details",
      goodsTag: "GOODS",
      qty: "7 Nos",
      totalPrice: "₹ 10,50,000",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E5E5] shadow-sm space-y-3 text-left">
      <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold text-xs">
            ✓
          </div>
          <span className="font-bold text-[#1C1A19] text-sm">
            Automated 3-Way Match
          </span>
        </div>
        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          100% Matched
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        {cards.map((card) => {
          const isHovered = hoveredCard === card.id;
          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`bg-[#FFFFFF] rounded-xl p-2.5 sm:p-3 border border-[#E5E5E5] transition-all duration-200 flex flex-col justify-between cursor-pointer space-y-2 ${
                isHovered ? "bg-white shadow-md -translate-y-0.5 border-emerald-400" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <div>
                  <h4 className="font-bold text-[#1C1A19] text-xs sm:text-[13px] leading-tight">
                    {card.title}
                  </h4>
                  <div className="flex flex-wrap gap-1 items-center mt-1">
                    <span className="bg-[#E2E8F0]/70 text-[#475569] text-[9px] font-semibold px-1.5 py-0.5 rounded">
                      {card.detailLabel}
                    </span>
                    <span className="bg-[#E2E8F0]/70 text-[#1C1A19] text-[9px] font-bold px-1.5 py-0.5 rounded">
                      {card.numberBadge}
                    </span>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </div>
              </div>

              {card.goodsTag ? (
                <div>
                  <span className="bg-[#D95367] text-white text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wider">
                    {card.goodsTag}
                  </span>
                </div>
              ) : (
                <div className="h-4" />
              )}

              <div className="border border-[#E5E5E5] rounded-lg overflow-hidden text-[10px] bg-white">
                <div className="grid grid-cols-2 bg-[#F5F5F6] text-[#64748B] font-semibold p-1 border-b border-[#E5E5E5] text-center text-[9px]">
                  <span>Quantity</span>
                  <span>Total Price</span>
                </div>
                <div className="grid grid-cols-2 p-1.5 text-center font-bold text-[#1C1A19] text-[10px]">
                  <span className="text-[#4A4441]">{card.qty}</span>
                  <span className="text-emerald-700 font-bold">
                    {card.totalPrice}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive preview for Advance Adjustment reconciliation workflow.
 */
export function AdvanceAdjustmentPreview() {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="bg-white rounded-2xl p-3.5 border border-[#E5E5E5] shadow-sm space-y-2.5 text-left">
      <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
            <Wallet className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#1C1A19] text-xs sm:text-sm">
            Advance Adjustment
          </span>
        </div>
        <span className="bg-[#FFFFFF] text-[#1C1A19] text-[9.5px] font-bold px-2 py-0.5 rounded-full border border-[#E5E5E5] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A2332] animate-pulse" />
          Auto Reconciled
        </span>
      </div>

      <div className="space-y-1">
        <div className="font-bold text-[#1C1A19] text-[11px] flex items-center justify-between">
          <span>Advance Raised</span>
          <span className="text-[9.5px] text-[#64748B] font-medium">
            Step 1 of 2
          </span>
        </div>
        <div
          onMouseEnter={() => setHoveredStep(1)}
          onMouseLeave={() => setHoveredStep(null)}
          className={`bg-[#FFFFFF] rounded-xl p-2.5 border border-[#E5E5E5] space-y-1.5 transition-all duration-200 cursor-pointer ${
            hoveredStep === 1 ? "bg-white shadow-md border-[#8A2332]/40" : ""
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <h5 className="font-bold text-[#1C1A19] text-[11.5px]">
                Purchase Order
              </h5>
              <div className="text-[10px] text-[#64748B]">
                Vendor:{" "}
                <span className="font-semibold text-[#1C1A19]">
                  Om Global Ltd
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="bg-[#1C1A19] text-white font-bold text-[8px] px-1.5 py-0.5 rounded uppercase tracking-wider">
                ADVANCE PAYMENT ISSUED
              </span>
              <span className="bg-[#E2E8F0] text-[#1C1A19] text-[8.5px] font-semibold px-1.5 py-0.5 rounded">
                PO-04567
              </span>
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-1 space-y-0.5 text-[10.5px]">
            <div className="flex justify-between text-[#475569]">
              <span>Order Amount</span>
              <span className="font-bold text-[#1C1A19]">₹ 75,000</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Advance Paid</span>
              <span className="font-bold text-[#1C1A19]">₹ 25,000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="font-bold text-[#1C1A19] text-[11px] flex items-center justify-between">
          <span>Auto Adjust Balance Due</span>
          <span className="text-[9.5px] text-emerald-600 font-bold">
            Step 2 of 2
          </span>
        </div>
        <div
          onMouseEnter={() => setHoveredStep(2)}
          onMouseLeave={() => setHoveredStep(null)}
          className={`bg-[#FFFFFF] rounded-xl p-2.5 border border-[#E5E5E5] space-y-1.5 transition-all duration-200 cursor-pointer ${
            hoveredStep === 2 ? "bg-white shadow-md border-emerald-400" : ""
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <h5 className="font-bold text-[#1C1A19] text-[11.5px]">
                Final Invoice
              </h5>
              <div className="text-[10px] text-[#64748B]">
                Vendor:{" "}
                <span className="font-semibold text-[#1C1A19]">
                  Om Global Ltd
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="bg-emerald-600 text-white font-bold text-[8px] px-1.5 py-0.5 rounded uppercase tracking-wider">
                ADVANCE ADJUSTED
              </span>
              <span className="bg-[#E2E8F0] text-[#1C1A19] text-[8.5px] font-semibold px-1.5 py-0.5 rounded">
                INV-00924
              </span>
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-1 space-y-1 text-[10.5px]">
            <div className="flex justify-between items-center text-[#1C1A19] font-bold">
              <span>Net Payable Amount</span>
              <span className="text-emerald-700 text-xs sm:text-sm font-bold">
                ₹ 50,000
              </span>
            </div>
            <div className="bg-[#F5F5F6] border border-[#E5E5E5] rounded-lg p-1 text-[9.5px] text-[#475569] text-center font-medium">
              No manual entries. Advance reconciled automatically.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive preview for Self-Serve Vendor Portal directory.
 */
export function VendorPortalPreview() {
  const [hoveredRow, setHoveredRow] = useState(null);

  const vendors = [
    {
      id: 1,
      name: "Sarah Green",
      email: "sarah@vendor.com",
      verified: "Yes",
      requests: 2,
      status: "Approved",
      badgeColor: "bg-emerald-100 text-emerald-800",
      avatarBg: "bg-blue-100 text-[#8A2332]",
    },
    {
      id: 2,
      name: "Adam Lee",
      email: "adam@vendor.com",
      verified: "Yes",
      requests: 5,
      status: "Pending",
      badgeColor: "bg-[#F5F5F6] text-[#475569]",
      avatarBg: "bg-cyan-100 text-cyan-700",
    },
    {
      id: 3,
      name: "Emily White",
      email: "emily@vendor.com",
      verified: "Yes",
      requests: 1,
      status: "Approved",
      badgeColor: "bg-emerald-100 text-emerald-800",
      avatarBg: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden flex flex-col text-left">
      <div className="bg-[#1C1A19] text-white px-4 py-2.5 flex items-center justify-between">
        <span className="font-bold text-xs sm:text-sm tracking-wide">
          Vendor Portal
        </span>
        <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-white">
          <User className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="flex flex-1 min-h-[225px]">
        <div className="bg-[#262321] text-[#94A3B8] p-3 space-y-2.5 text-[11px] w-32 sm:w-36 border-r border-[#383330] shrink-0 hidden sm:block">
          <div className="flex items-center gap-2 px-2 py-1 rounded text-[#94A3B8]">
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded text-[#94A3B8]">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Onboarding</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded bg-[#383330] text-white font-semibold">
            <Users className="w-3.5 h-3.5 text-[#D95367]" />
            <span>Vendors</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded text-[#94A3B8]">
            <FileText className="w-3.5 h-3.5" />
            <span>Invoices</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded text-[#94A3B8]">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Payments</span>
          </div>
        </div>

        <div className="p-3.5 flex-1 bg-white space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-[#1C1A19] text-sm">Vendors</h4>
            <span className="bg-[#8A2332] text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
              Invite Vendor
            </span>
          </div>

          <div className="relative max-w-[160px]">
            <Search className="w-3 h-3 text-[#94A3B8] absolute left-2 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              readOnly
              placeholder="Search vendors..."
              className="w-full bg-[#FFFFFF] border border-[#E5E5E5] rounded-md pl-6 pr-2 py-1 text-[10px] text-[#64748B] focus:outline-none"
            />
          </div>

          <div className="border border-[#E5E5E5] rounded-lg overflow-hidden text-[10px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFFFFF] text-[#64748B] font-bold border-b border-[#E5E5E5] text-[9.5px]">
                  <th className="p-1.5">Vendor</th>
                  <th className="p-1.5 text-center">GSTIN</th>
                  <th className="p-1.5 text-center">POs</th>
                  <th className="p-1.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((v) => (
                  <tr
                    key={v.id}
                    onMouseEnter={() => setHoveredRow(v.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`border-b border-[#F1F5F9] last:border-b-0 transition-colors cursor-pointer ${
                      hoveredRow === v.id ? "bg-[#FFFFFF]" : "bg-white"
                    }`}
                  >
                    <td className="p-1.5">
                      <div className="flex items-center gap-1.5">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${v.avatarBg}`}
                        >
                          {v.name.charAt(0)}
                        </div>
                        <div className="leading-tight">
                          <div className="font-bold text-[#1C1A19] text-[10px]">
                            {v.name}
                          </div>
                          <div className="text-[8.5px] text-[#64748B]">
                            {v.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-1.5 text-center font-medium text-[#4A4441]">
                      {v.verified}
                    </td>
                    <td className="p-1.5 text-center font-medium text-[#4A4441]">
                      {v.requests}
                    </td>
                    <td className="p-1.5 text-right">
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${v.badgeColor}`}
                      >
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive preview for Multi-Tier Approval Workflows.
 */
export function ApprovalsPreview() {
  const [activeStep, setActiveStep] = useState(3);

  const approvalRules = [
    {
      level: "Level 1",
      role: "Department HOD",
      condition: "Amount > ₹50,000",
      status: "Approved",
      color: "bg-emerald-100 text-emerald-800",
    },
    {
      level: "Level 2",
      role: "Finance Controller",
      condition: "Amount > ₹2,00,000",
      status: "In Review",
      color: "bg-blue-100 text-[#8A2332]",
    },
  ];

  const steps = [
    { id: 1, label: "PR", icon: FileText, tone: "bg-[#8A2332]" },
    { id: 2, label: "Compare", icon: GitCompare, tone: "bg-[#D95367]" },
    { id: 3, label: "RFQ", icon: Send, tone: "bg-[#1C1A19]" },
    { id: 4, label: "PO", icon: FileCheck2, tone: "bg-[#8A2332]" },
    { id: 5, label: "Invoice", icon: Receipt, tone: "bg-emerald-600" },
  ];

  return (
    <div className="bg-gradient-to-br from-[#FDF2F4] via-[#F8FAFC] to-[#ECFEFF] rounded-2xl p-4 sm:p-5 border border-[#DBEAFE] shadow-sm space-y-4 flex flex-col justify-between min-h-[260px] text-left">
      <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-[#E5E5E5] space-y-2.5">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
              ✓
            </div>
            <span className="font-bold text-[#1C1A19] text-xs sm:text-sm">
              Automated Approval Matrix
            </span>
          </div>
          <span className="bg-[#FDF2F4] text-[#8A2332] text-[9.5px] font-bold px-2 py-0.5 rounded-full border border-[#DBEAFE]">
            Role &amp; Value Based
          </span>
        </div>

        <div className="space-y-1.5">
          {approvalRules.map((rule, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-[10.5px] bg-[#FFFFFF] p-2 rounded-xl border border-[#E5E5E5]"
            >
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#8A2332] bg-[#FDF2F4] px-1.5 py-0.5 rounded text-[9.5px]">
                  {rule.level}
                </span>
                <span className="font-bold text-[#1C1A19]">{rule.role}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9.5px] text-[#64748B] hidden sm:inline">
                  {rule.condition}
                </span>
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${rule.color}`}
                >
                  {rule.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="relative flex items-center justify-between px-2 sm:px-4 py-1">
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-[#CBD5E1] rounded-full" />
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                className="flex flex-col items-center gap-1 z-10 cursor-pointer group"
              >
                <span className="text-[9px] font-bold text-[#4A4441] bg-white px-2 py-0.5 rounded-full border border-[#E5E5E5] shadow-xs">
                  {step.label}
                </span>
                <div
                  className={`w-7 h-7 rounded-full ${
                    step.tone
                  } text-white flex items-center justify-center shadow-sm transition-transform ring-2 ring-white ${
                    activeStep === step.id ? "scale-110 ring-[#8A2332]" : ""
                  }`}
                >
                  <StepIcon className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        <p className="font-bold text-[#1C1A19] text-xs text-center">
          PR to RFQ Submission to Invoice
        </p>
      </div>
    </div>
  );
}

/**
 * Interactive preview for ERP & Bank Links tree with real partner logos.
 */
export function ErpBankLinksPreview() {
  return (
    <div className="bg-gradient-to-br from-[#F8FAFC] via-[#FDF2F4]/60 to-[#FFFFFF] rounded-2xl p-5 border border-[#E5E5E5] relative min-h-[260px] flex flex-col justify-between overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 80 48 C 80 95, 200 75, 200 112"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 200 48 L 200 112"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 320 48 C 320 95, 200 75, 200 112"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 200 148 L 200 212"
          stroke="#8A2332"
          strokeWidth="1.8"
          strokeDasharray="4 3"
          fill="none"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2 w-full">
        <div className="bg-white rounded-xl px-3 py-2 shadow-sm border border-[#E5E5E5] flex items-center justify-center h-11 flex-1">
          <Image
            src="/Logo/Tally Logo.png"
            alt="Tally Prime"
            width={80}
            height={28}
            className="h-6 w-auto object-contain mix-blend-multiply"
            unoptimized
          />
        </div>
        <div className="bg-white rounded-xl px-3 py-2 shadow-sm border border-[#E5E5E5] flex items-center justify-center h-11 flex-1">
          <Image
            src="/Logo/Zoho logo.png"
            alt="Zoho Books"
            width={90}
            height={28}
            className="h-6 w-auto object-contain mix-blend-multiply"
            unoptimized
          />
        </div>
        <div className="bg-white rounded-xl px-3 py-2 shadow-sm border border-[#E5E5E5] flex items-center justify-center h-11 flex-1">
          <Image
            src="/Logo/sap logo.jpg"
            alt="SAP"
            width={70}
            height={28}
            className="h-6 w-auto object-contain mix-blend-multiply rounded"
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center my-4">
        <div className="bg-white rounded-2xl px-6 py-2.5 shadow-md border-2 border-[#8A2332] flex items-center justify-center ring-4 ring-[#8A2332]/10">
          <Image
            src="/Logo/Pay-Ally Logo.png"
            alt="Pay-Ally"
            width={120}
            height={34}
            className="h-7 w-auto object-contain"
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center">
        <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-[#E5E5E5] flex items-center justify-center h-11 w-40">
          <Image
            src="/Logo/Icici bank logo.jpg"
            alt="ICICI Bank"
            width={110}
            height={28}
            className="h-6 w-auto object-contain mix-blend-multiply rounded"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
