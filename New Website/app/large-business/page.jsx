import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { businessPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Large-Sized Businesses | Global Enterprise Finance & AI Scale | PVAdvisory",
  description:
    "Adaptable enterprise software, multi-entity compliance, shared services, and intelligent automation built for large-scale organizations.",
};

export default function LargeBusinessPage() {
  return (
    <ServiceBusinessPage
      data={businessPagesData["large-business"]}
      variant="business"
    />
  );
}
