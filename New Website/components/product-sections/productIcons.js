import {
  ShieldCheck,
  Zap,
  Lock,
  Building2,
  ScanText,
  FileCheck2,
  MessageSquare,
  CheckCircle2,
  Clock,
  UserCheck,
  GitCompare,
  RefreshCw,
  Wallet,
  AlertTriangle,
  Layers,
  BellRing,
  TrendingUp,
  Users,
} from "lucide-react";

const ICON_MAP = {
  shield: ShieldCheck,
  file: FileCheck2,
  filecheck: FileCheck2,
  message: MessageSquare,
  lock: Lock,
  scan: ScanText,
  zap: Zap,
  building: Building2,
  usercheck: UserCheck,
  clock: Clock,
  gitcompare: GitCompare,
  refresh: RefreshCw,
  wallet: Wallet,
  alert: AlertTriangle,
  layers: Layers,
  bell: BellRing,
  trending: TrendingUp,
  users: Users,
  check: CheckCircle2,
};

/**
 * Resolve a Lucide icon component from its short identifier.
 */
export function getProductIcon(name) {
  return ICON_MAP[name] || CheckCircle2;
}

export const statusToneClasses = {
  emerald: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/20",
  cyan: "text-[#E6687A] bg-[#E6687A]/10 border-[#E6687A]/20",
  amber: "text-[#F59E0B] bg-[#F59E0B]/15 border-[#F59E0B]/30",
};

export const metricToneClasses = {
  emerald: "text-[#10B981]",
  cyan: "text-[#E6687A]",
  white: "text-white",
};

export const pillarToneClasses = {
  blue: "bg-[#FDF2F4] text-[#8A2332] border-[#F2D0D5]",
  purple: "bg-purple-50 text-[#7C3AED] border-purple-100",
  emerald: "bg-emerald-50 text-[#10B981] border-emerald-100",
};

export const previewBadgeToneClasses = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  blue: "bg-[#FDF2F4] text-[#8A2332] border-[#F2D0D5]",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
};
