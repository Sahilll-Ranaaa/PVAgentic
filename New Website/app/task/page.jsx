import ProductHero from "@/components/product-sections/ProductHero";
import ProductProblem from "@/components/product-sections/ProductProblem";
import ProductFeatures from "@/components/product-sections/ProductFeatures";
import ContactSalesRibbon from "@/components/product-sections/ContactSalesRibbon";
import ProductRoadmap from "@/components/product-sections/ProductRoadmap";
import ProductSecurity from "@/components/product-sections/ProductSecurity";
import ProductDemo from "@/components/product-sections/ProductDemo";
import { taskData } from "@/data/products/task";

export const metadata = {
  title: "Task | Organise Work & Keep Things Moving | The PV Hub",
  description:
    "Real-time visibility into cross-functional activities, clear task ownership, recurring operational checklists, and pending sign-offs.",
};

export default function TaskPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductHero data={taskData} />
      <ProductProblem data={taskData} />
      <ProductFeatures data={taskData} />
      <ContactSalesRibbon />
      <ProductRoadmap data={taskData} />
      <ProductSecurity data={taskData} />
      <ProductDemo data={taskData} />
    </main>
  );
}
