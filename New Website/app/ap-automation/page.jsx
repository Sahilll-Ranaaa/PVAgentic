import ProductHero from "@/components/product-sections/ProductHero";
import ProductProblem from "@/components/product-sections/ProductProblem";
import ProductFeatures from "@/components/product-sections/ProductFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import ProductRoadmap from "@/components/product-sections/ProductRoadmap";
import ProductSecurity from "@/components/product-sections/ProductSecurity";
import ProductDemo from "@/components/product-sections/ProductDemo";
import { apAutomationData } from "@/data/products/apAutomation";

export const metadata = {
  title: "AP automation | Effortless AI Accounts Payable | PVAdvisory",
  description:
    "Automated invoice ingestion, neural AI OCR reading, sub-second 3-way matching, and direct bank payout settlement for finance teams.",
};

export default function ApAutomationPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductHero data={apAutomationData} />
      <ProductProblem data={apAutomationData} />
      <ProductFeatures data={apAutomationData} />
      <ContactSalesRibbon />
      <ProductRoadmap data={apAutomationData} />
      <ProductSecurity data={apAutomationData} />
      <ProductDemo data={apAutomationData} />
    </main>
  );
}
