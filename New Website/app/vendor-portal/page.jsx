import ProductHero from "@/components/product-sections/ProductHero";
import ProductProblem from "@/components/product-sections/ProductProblem";
import ProductFeatures from "@/components/product-sections/ProductFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import VendorOnboardingJourney from "@/components/vendor-portal/VendorOnboardingJourney";
import ProductRoadmap from "@/components/product-sections/ProductRoadmap";
import ProductSecurity from "@/components/product-sections/ProductSecurity";
import ProductDemo from "@/components/product-sections/ProductDemo";
import { vendorPortalData } from "@/data/products/vendorPortal";

export const metadata = {
  title: "Vendor portal | Supplier Onboarding & Self-Serve Portal | PVAdvisory",
  description:
    "A single secure portal for supplier KYC onboarding, PO tracking, digital invoice submission, and real-time payment visibility.",
};

export default function VendorPortalPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductHero data={vendorPortalData} />
      <ProductProblem data={vendorPortalData} />
      <ProductFeatures data={vendorPortalData} />
      <ContactSalesRibbon />
      <VendorOnboardingJourney data={vendorPortalData} />
      <ProductRoadmap data={vendorPortalData} />
      <ProductSecurity data={vendorPortalData} />
      <ProductDemo data={vendorPortalData} />
    </main>
  );
}
