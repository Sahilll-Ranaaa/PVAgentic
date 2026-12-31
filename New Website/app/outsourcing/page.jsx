import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { servicesPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Outsourcing | Global F&A, Assurance, Analytics & IT Delivery | PVAdvisory",
  description:
    "Managed Finance & Accounts, SOX assurance, data analytics, technology development, and back-office outsourcing delivered globally from India.",
};

export default function OutsourcingPage() {
  return <ServiceBusinessPage data={servicesPagesData.outsourcing} variant="service" />;
}
