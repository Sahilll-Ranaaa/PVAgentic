import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Subtle inline Contact Sales strip placed after product feature sections.
 */
export default function ContactSalesRibbon() {
  return (
    <div className="bg-[#FAFAFA] border-b border-[#E5E5E5] py-5">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-center gap-3 text-center text-[14.5px] font-medium text-[#1C1A19]">
          <span>Have questions about how this fits your workflow?</span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-semibold text-white bg-[#1C1A19] hover:bg-[#6E1B27] px-4 py-1.5 rounded-full shadow-2xs transition-colors"
          >
            <span>Contact Sales</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
