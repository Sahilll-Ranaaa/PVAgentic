import Link from "next/link";
import { ArrowRight, Cpu, ShieldCheck, Zap } from "lucide-react";
import AiIntelligentAutomation from "@/components/sections/AiIntelligentAutomation";
import AiArchitecture from "@/components/sections/AiArchitecture";
import CustomTechnology from "@/components/sections/CustomTechnology";
import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "AI & Automation | Intelligent Enterprise Workflows | PVAdvisory",
  description:
    "Neural AI OCR, automated 3-way matching, proactive fraud detection, conversational co-pilot, and custom workflow automation for finance and operations.",
};

export default function AiAutomationPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <section className="relative bg-[#000000] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 lg:pb-24 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="wrap relative z-10 text-center">
          <h1 className="text-[34px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-5xl mx-auto mb-6">
            Intelligent automation built around{" "}
            <span className="text-[#8A2332]">real enterprise workflows.</span>
          </h1>
          <p className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto mb-10 font-normal">
            From neural document extraction and automated 3-way matching to
            custom AI agents and ERP integrations—eliminate repetitive manual
            work while keeping every step audit-ready.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-8 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              <span>Discuss an Automation Use Case</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#ai-intelligence"
              className="btn out font-semibold text-[15px] px-8 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
            >
              Explore AI Architecture
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                99%+ Precision
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                Neural Document &amp; Line-Item Extraction
              </span>
            </div>

            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                Sub-Second Checks
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                Automated 3-Way Matching &amp; Reconciliation
              </span>
            </div>

            <div className="bg-[#0B0B0B]/90 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#8A2332]/50 transition-colors text-center flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-[#8A2332]/15 text-[#8A2332] border border-[#8A2332]/30 flex items-center justify-center mb-3.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white block font-heading">
                100% Audit-Ready
              </span>
              <span className="text-sm text-[#A6AFBF] font-medium mt-1.5 block">
                Human-in-the-Loop Governance &amp; Controls
              </span>
            </div>
          </div>
        </div>
      </section>

      <AiIntelligentAutomation bgClass="bg-[#FFFFFF]" />
      <AiArchitecture bgClass="bg-[#F6F6F7]" />
      <CustomTechnology bgClass="bg-[#FFFFFF]" />
      <Contact />
    </main>
  );
}
