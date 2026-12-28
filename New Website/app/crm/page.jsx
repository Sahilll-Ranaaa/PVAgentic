import ProductHero from "@/components/product-sections/ProductHero";
import ProductProblem from "@/components/product-sections/ProductProblem";
import ProductFeatures from "@/components/product-sections/ProductFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import ProductRoadmap from "@/components/product-sections/ProductRoadmap";
import ProductSecurity from "@/components/product-sections/ProductSecurity";
import ProductDemo from "@/components/product-sections/ProductDemo";
import { crmData } from "@/data/products/crm";

export const metadata = {
  title: "CRM | Every Customer Interaction, Connected | The PV Hub",
  description:
    "A streamlined commercial CRM to track enterprise sales pipelines, client lifecycles, account interactions, and revenue forecasts.",
};

export default function CrmPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductHero data={crmData} />
      <ProductProblem data={crmData} />
      <ProductFeatures data={crmData} />
      <ContactSalesRibbon />
      <ProductRoadmap data={crmData} />
      <ProductSecurity data={crmData} />
      <ProductDemo data={crmData} />
    </main>
  );
}
