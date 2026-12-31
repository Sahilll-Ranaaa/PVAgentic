import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { servicesPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Consulting | Finance Transformation, Strategic CFO & Risk Advisory | PVAdvisory",
  description:
    "Strategic finance transformation, virtual CFO leadership, managed services, and financial risk advisory powered by implementation consulting experts.",
};

export default function ConsultingPage() {
  return <ServiceBusinessPage data={servicesPagesData.consulting} variant="service" />;
}
