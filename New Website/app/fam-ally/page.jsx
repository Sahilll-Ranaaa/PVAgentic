import FamAllyHero from "@/components/fam-ally/FamAllyHero";
import FamAllyProblem from "@/components/fam-ally/FamAllyProblem";
import FamAllyFeatures from "@/components/fam-ally/FamAllyFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import FamAllyRoadmap from "@/components/fam-ally/FamAllyRoadmap";
import FamAllySecurity from "@/components/fam-ally/FamAllySecurity";
import FamAllyDemo from "@/components/fam-ally/FamAllyDemo";

export const metadata = {
  title: "Fam-Ally | Fixed Asset Management... Simplified! | The PV Hub",
  description:
    "A cloud-based all-inclusive Fixed Assets Management Solution that automates the entire lifecycle of fixed assets from commission to retirement with Barcode, QR & RFID audits.",
};

export default function FamAllyPage() {
  return (
    <main className="min-h-screen bg-white">
      <FamAllyHero />
      <FamAllyProblem />
      <FamAllyFeatures />
      <ContactSalesRibbon />
      <FamAllyRoadmap />
      <FamAllySecurity />
      <FamAllyDemo />
    </main>
  );
}
