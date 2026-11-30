"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Lock, FileLock2, KeyRound } from "lucide-react";
import { motion } from "framer-motion";

export default function PayAllySecurity() {
  return (
    <section id="security" className="py-20 md:py-24 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="eyebrow text-[#2F5BFF]">Security &amp; Governance</span>
          <h2 className="text-[32px] sm:text-[42px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
            Enterprise assurance by design.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#555E70]">
            Your financial data, bank account masters, and supplier contracts are protected by bank-grade security standards and tamper-evident audit trails.
          </p>
        </div>

        {/* 4 Security Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Card 1: GDPR */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs text-left">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2F5BFF] flex items-center justify-center mb-4 border border-blue-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[16px] text-[#0B1020] mb-1.5">GDPR Compliant</h3>
            <p className="text-[13px] text-[#555E70] leading-relaxed">
              Strict adherence to international data protection, privacy controls, and consent governance.
            </p>
          </div>

          {/* Card 2: ISO 27001 */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs text-left">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-100">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[16px] text-[#0B1020] mb-1.5">ISO 27001 Certified</h3>
            <p className="text-[13px] text-[#555E70] leading-relaxed">
              Governed by rigorous information security management standards across infrastructure and code.
            </p>
          </div>

          {/* Card 3: Role-Based RBAC */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs text-left">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 border border-purple-100">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[16px] text-[#0B1020] mb-1.5">Role-Based Access</h3>
            <p className="text-[13px] text-[#555E70] leading-relaxed">
              Granular permission matrices ensure users and auditors see only what their function authorizes.
            </p>
          </div>

          {/* Card 4: Immutable Audit Trail */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 border border-amber-100">
              <FileLock2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[16px] text-[#0B1020] mb-1.5">Tamper-Evident Trail</h3>
            <p className="text-[13px] text-[#555E70] leading-relaxed">
              Every workflow step, modification, and payment authorization is stamped into an immutable audit log.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

