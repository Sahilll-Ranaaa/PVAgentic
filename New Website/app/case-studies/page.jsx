import CaseStudiesContent from "@/components/case-studies/CaseStudiesContent";
import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "Case Studies | Proven Finance & Operational Impact | The PV Hub",
  description:
    "Representative enterprise engagements demonstrating how The PV Hub platforms, AI agents, and custom automation transform finance and procurement operations.",
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-white">
      <CaseStudiesContent />
      <Contact />
    </main>
  );
}
