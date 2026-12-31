import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { servicesPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Startup Solutions | Virtual CFO, Setup & Compliance Ecosystem | PVAdvisory",
  description:
    "Outsourced finance, HR, compliance, FP&A, due diligence, and investment memorandum support enabling startups and SMEs to focus on their core business.",
};

export default function StartupSolutionsPage() {
  return (
    <ServiceBusinessPage
      data={servicesPagesData["startup-solutions"]}
      variant="service"
    />
  );
}
