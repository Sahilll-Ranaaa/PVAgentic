import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata = {
  title: "Contact Us | Talk to Our Solutions Team | The PV Hub",
  description:
    "Reach The PV Hub team in Gurugram or schedule a conversation with a solutions lead to discuss our finance products, AI automation, and custom solutions.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <ContactPageContent />
    </main>
  );
}
