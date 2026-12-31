import ServiceBusinessPage from "@/components/services/ServiceBusinessPage";
import { businessPagesData } from "@/data/servicesBusinessData";

export const metadata = {
  title: "Small-Sized Businesses | Agile & Affordable Finance Automation | PVAdvisory",
  description:
    "Low-cost, easy-to-use software, startup advisory, and rapid deployment solutions built for small businesses and growing startups.",
};

export default function SmallBusinessPage() {
  return (
    <ServiceBusinessPage
      data={businessPagesData["small-business"]}
      variant="business"
    />
  );
}
