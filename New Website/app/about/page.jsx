import AboutHero from "@/components/about/AboutHero";
import AboutWhoWeAre from "@/components/about/AboutWhoWeAre";
import AboutVisionValues from "@/components/about/AboutVisionValues";
import AboutPeople from "@/components/about/AboutPeople";
import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "About Us | The PV Hub – Panchavaktra Advisory LLP",
  description:
    "Learn who we are, our vision, mission, core values, end-to-end implementation ownership, and leadership drawn from Big 4 finance and technology practices.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <AboutHero />
      <AboutWhoWeAre />
      <AboutVisionValues />
      <AboutPeople />
      <Contact />
    </main>
  );
}
