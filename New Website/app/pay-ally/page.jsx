import PayAllyHero from "@/components/pay-ally/PayAllyHero";
import PayAllyProblem from "@/components/pay-ally/PayAllyProblem";
import PayAllyFeatures from "@/components/pay-ally/PayAllyFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import PayAllyIntegrations from "@/components/pay-ally/PayAllyIntegrations";
import PayAllyRoadmap from "@/components/pay-ally/PayAllyRoadmap";
import PayAllySecurity from "@/components/pay-ally/PayAllySecurity";
import PayAllyPricing from "@/components/pay-ally/PayAllyPricing";
import PayAllyDemo from "@/components/pay-ally/PayAllyDemo";

export const metadata = {
  title: "Pay-Ally | Realtime Audit-Ready Procure-to-Pay Platform | The PV Hub",
  description:
    "India's first real-time audit ready Procure-to-Pay platform. Eliminate payment leakage, automate 3-way matching, and enforce pre-disbursement compliance with Pay-Ally.",
};

export default function PayAllyPage() {
  return (
    <main className="min-h-screen bg-white">
      <PayAllyHero />
      <PayAllyProblem />
      <PayAllyFeatures />
      <ContactSalesRibbon />
      <PayAllyIntegrations />
      <PayAllyRoadmap />
      <PayAllySecurity />
      <PayAllyPricing />
      <PayAllyDemo />
    </main>
  );
}

