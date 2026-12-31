import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProductBreadcrumb({ name }) {
  return (
    <div className="bg-[#000000] border-b border-white/10">
      <div className="wrap py-3.5 flex items-center gap-2 text-[13px] text-[#94A3B8]">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
        <span>Products</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
        <span className="text-white/90 font-medium">{name}</span>
      </div>
    </div>
  );
}
