import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { businessPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Medium-Sized Businesses | Integrated Mid-Market Controls | PVAdvisory",
  description:
    "Efficient, customizable platforms and consulting for mid-sized businesses seeking seamless ERP integration and stronger finance controls.",
};

export default function MediumBusinessPage() {
  return (
    <ServiceBusinessPage
      data={businessPagesData["medium-business"]}
      variant="business"
    />
  );
}
