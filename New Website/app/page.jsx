"use client";

import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Products from "@/components/sections/Products";
import AiIntelligentAutomation from "@/components/sections/AiIntelligentAutomation";
import CustomTechnology from "@/components/sections/CustomTechnology";
import AiArchitecture from "@/components/sections/AiArchitecture";
import WhyWorkWithUs from "@/components/sections/WhyWorkWithUs";
import SelectedWork from "@/components/sections/SelectedWork";
import Implementation from "@/components/sections/Implementation";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Products />
      <AiIntelligentAutomation />
      <CustomTechnology />
      <AiArchitecture />
      <WhyWorkWithUs />
      <SelectedWork />
      <Implementation />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
