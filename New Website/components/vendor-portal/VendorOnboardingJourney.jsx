"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
  Clock,
  Building2,
  Layers,
} from "lucide-react";

/**
 * Digital Vendor Onboarding (4-step flow) and 2-sided Vendor vs Pay-Ally Journey.
 */
export default function VendorOnboardingJourney({ data }) {
  const { onboardingFlow, vendorJourney } = data;
  if (!onboardingFlow || !vendorJourney) return null;

  const pillarIcons = [ShieldCheck, MessageSquare, Clock];

  return (
    <>
      {/* 4-Step Digital Vendor Onboarding Flow */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="eyebrow text-[#2F5BFF]">
              {onboardingFlow.eyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
              {onboardingFlow.title}
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
              {onboardingFlow.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {onboardingFlow.steps.map((item, idx) => (
              <div
                key={item.step}
                className="relative bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2F5BFF] bg-[#2F5BFF]/10 border border-[#2F5BFF]/20 px-2.5 py-1 rounded-full">
                      {item.step}
                    </span>
                    {idx < onboardingFlow.steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#94A3B8] hidden lg:block" />
                    )}
                  </div>
                  <h3 className="text-[18px] font-bold text-[#0B1020] font-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#555E70] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Sided Vendor Journey & Compliance / Support Pillars */}
      <section className="py-20 md:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="eyebrow text-[#2F5BFF]">
              {vendorJourney.eyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
              {vendorJourney.title}
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
              {vendorJourney.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 max-w-6xl mx-auto mb-10">
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#F1F5F9]">
                <div className="w-10 h-10 rounded-xl bg-[#2F5BFF]/10 text-[#2F5BFF] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-[19px] font-bold text-[#0B1020] font-heading">
                  {vendorJourney.vendorSideTitle}
                </h3>
              </div>
              <ul className="space-y-3 list-none p-0 m-0">
                {vendorJourney.vendorSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[14px] text-[#334155]"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#2F5BFF] mt-0.5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0B1020] text-white rounded-2xl p-7 border border-[#1E293B] shadow-md">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#1E293B]">
                <div className="w-10 h-10 rounded-xl bg-[#2F5BFF] text-white flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-[19px] font-bold text-white font-heading">
                  {vendorJourney.payAllySideTitle}
                </h3>
              </div>
              <ul className="space-y-3 list-none p-0 m-0">
                {vendorJourney.payAllySteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[14px] text-[#CBD5E1]"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#38BDF8] mt-0.5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {vendorJourney.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#2F5BFF] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-[16px] font-bold text-[#0B1020] mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-[13.5px] text-[#555E70] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
