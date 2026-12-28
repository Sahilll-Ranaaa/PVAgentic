import ProductHero from "@/components/product-sections/ProductHero";
import ProductProblem from "@/components/product-sections/ProductProblem";
import ProductFeatures from "@/components/product-sections/ProductFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import ProductRoadmap from "@/components/product-sections/ProductRoadmap";
import ProductSecurity from "@/components/product-sections/ProductSecurity";
import ProductDemo from "@/components/product-sections/ProductDemo";
import { expenseData } from "@/data/products/expense";

export const metadata = {
  title: "Expense | Intelligent Expense Claims & Policy Control | The PV Hub",
  description:
    "Digital employee reimbursement and corporate spend tracking with AI Optical Receipt OCR and automated policy threshold enforcement.",
};

export default function ExpensePage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductHero data={expenseData} />
      <ProductProblem data={expenseData} />
      <ProductFeatures data={expenseData} />
      <ContactSalesRibbon />
      <ProductRoadmap data={expenseData} />
      <ProductSecurity data={expenseData} />
      <ProductDemo data={expenseData} />
    </main>
  );
}
