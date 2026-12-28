import CompAllyHero from "@/components/comp-ally/CompAllyHero";
import CompAllyProblem from "@/components/comp-ally/CompAllyProblem";
import CompAllyFeatures from "@/components/comp-ally/CompAllyFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import CompAllyRoadmap from "@/components/comp-ally/CompAllyRoadmap";
import CompAllySecurity from "@/components/comp-ally/CompAllySecurity";
import CompAllyDemo from "@/components/comp-ally/CompAllyDemo";

export const metadata = {
  title: "Comp-Ally | Cloud-Based Compliance Tracking Software | The PV Hub",
  description:
    "Comp-Ally is a simple cloud-based compliance tracking software that tracks compliance tasks, sends automatic due-date alerts, triggers reviewer escalations, and centralizes proofs.",
};

export default function CompAllyPage() {
  return (
    <main className="min-h-screen bg-white">
      <CompAllyHero />
      <CompAllyProblem />
      <CompAllyFeatures />
      <ContactSalesRibbon />
      <CompAllyRoadmap />
      <CompAllySecurity />
      <CompAllyDemo />
    </main>
  );
}
