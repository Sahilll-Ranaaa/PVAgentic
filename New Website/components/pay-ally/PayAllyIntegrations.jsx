"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function PayAllyIntegrations() {
  return (
    <section id="integrations" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E5E5E5] font-sans">
      <div className="wrap">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Card Visual - Tree Diagram with Logo Cards */}
          <div className="lg:col-span-6 bg-[#F7F7F8]/90 sm:bg-sky-50/70 rounded-3xl p-6 sm:p-8 border border-sky-100 relative overflow-hidden flex flex-col items-center justify-between h-[380px] min-h-[380px] shadow-sm">
          {/* Concentric Background Circles */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
            <div className="w-64 h-64 rounded-full border border-sky-200/80" />
            <div className="w-96 h-96 rounded-full border border-sky-200/50" />
          </div>

          {/* Dashed Connecting Lines SVG Overlay */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 400 370"
            preserveAspectRatio="none"
          >
            {/* Dots under top logos */}
            <circle cx="70" cy="54" r="3.5" fill="#1e293b" />
            <circle cx="200" cy="54" r="3.5" fill="#1e293b" />
            <circle cx="330" cy="54" r="3.5" fill="#1e293b" />

            {/* Left Branch (Tally -> Pay-Ally) */}
            <path
              d="M 70 54 L 70 88 Q 70 108 105 108 L 175 108 Q 200 108 200 124 L 200 152"
              stroke="#1e293b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              fill="none"
            />

            {/* Center Branch (Zoho Books -> Pay-Ally) */}
            <path
              d="M 200 54 L 200 152"
              stroke="#1e293b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              fill="none"
            />

            {/* Right Branch (SAP -> Pay-Ally) */}
            <path
              d="M 330 54 L 330 88 Q 330 108 295 108 L 225 108 Q 200 108 200 124 L 200 152"
              stroke="#1e293b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              fill="none"
            />

            {/* Dot at top of Pay-Ally */}
            <circle cx="200" cy="152" r="3.5" fill="#1e293b" />

            {/* Dot at bottom of Pay-Ally */}
            <circle cx="200" cy="208" r="3.5" fill="#1e293b" />

            {/* Bottom Line (Pay-Ally -> ICICI Bank) */}
            <path
              d="M 200 208 L 200 316"
              stroke="#1e293b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              fill="none"
            />

            {/* Dot above ICICI Bank */}
            <circle cx="200" cy="316" r="3.5" fill="#1e293b" />
          </svg>

          {/* Logo Badges Tree Layout */}
          <div className="relative z-10 w-full flex flex-col items-center justify-between h-full">
            {/* Top Row: Tally | Zoho Books | SAP */}
            <div className="flex items-center justify-between w-full max-w-md px-1 pt-0.5">
              {/* Tally Card */}
              <div className="bg-white rounded-xl px-3 py-2 shadow-md border border-slate-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer h-11 w-24 sm:w-28">
                <Image
                  src="/Logo/Tally Logo.png"
                  alt="Tally Prime Logo"
                  width={80}
                  height={28}
                  className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply"
                  unoptimized
                />
              </div>

              {/* Zoho Books Card */}
              <div className="bg-white rounded-xl px-3 py-2 shadow-md border border-slate-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer h-11 w-24 sm:w-28">
                <Image
                  src="/Logo/Zoho logo.png"
                  alt="Zoho Books Logo"
                  width={90}
                  height={28}
                  className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply"
                  unoptimized
                />
              </div>

              {/* SAP Card */}
              <div className="bg-white rounded-xl px-3 py-2 shadow-md border border-slate-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer h-11 w-24 sm:w-28">
                <Image
                  src="/Logo/sap logo.jpg"
                  alt="SAP Logo"
                  width={70}
                  height={28}
                  className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply rounded"
                  unoptimized
                />
              </div>
            </div>

            {/* Middle Row: Pay-Ally (Central Hero Node) */}
            <div className="flex items-center justify-center w-full my-auto">
              <div className="bg-white rounded-2xl px-6 py-2.5 shadow-xl border-2 border-[#8A2332] flex items-center justify-center ring-4 ring-[#8A2332]/15 hover:scale-105 transition-transform cursor-pointer h-[54px] min-w-[170px]">
                <Image
                  src="/Logo/Pay-Ally Logo.png"
                  alt="Pay-Ally Logo"
                  width={130}
                  height={38}
                  className="h-7 sm:h-8 w-auto object-contain"
                  unoptimized
                />
              </div>
            </div>

            {/* Bottom Row: ICICI Bank (Single Centered Node) */}
            <div className="flex items-center justify-center w-full pb-0.5">
              <div className="bg-white rounded-xl px-4 py-2 shadow-md border border-slate-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer h-11 w-36 sm:w-44">
                <Image
                  src="/Logo/Icici bank logo.jpg"
                  alt="ICICI Bank Logo"
                  width={115}
                  height={28}
                  className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply rounded"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-6 space-y-5 text-left">
          <span className="eyebrow text-[#8A2332]">Connected Ecosystem</span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-heading font-medium tracking-tight text-[#1C1A19] leading-[1.18]">
            Real-Time ERP and Banking Integrations
          </h2>

          <ul className="space-y-4 text-[15px] sm:text-[16px] text-[#4B5364] leading-relaxed list-none p-0 m-0">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Connect seamlessly with your ERP and banking systems, allowing information and payments to flow without duplicate effort.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Integrate with your existing systems seamlessly via APIs and flat-file connections.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Bi-directional payment &amp; ledger syncing with direct bank payout integration.
              </span>
            </li>
          </ul>

          <div className="pt-2">
            <a
              href="#demo"
              className="btn pri inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-[#8A2332] hover:bg-[#1d45e0] rounded-xl shadow-md shadow-[#8A2332]/25 hover:shadow-lg hover:shadow-[#8A2332]/35 hover:-translate-y-0.5 transition-all group cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

