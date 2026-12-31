"use client";

import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import ClientsRibbon from "@/components/sections/ClientsRibbon";
import Products from "@/components/sections/Products";
import CustomTechnology from "@/components/sections/CustomTechnology";
import WhyWorkWithUs from "@/components/sections/WhyWorkWithUs";
import AdvisoryServices from "@/components/sections/AdvisoryServices";
import Implementation from "@/components/sections/Implementation";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientsRibbon />
      <Products />
      <CustomTechnology bgClass="bg-[#F6F6F7]" />
      <WhyWorkWithUs bgClass="bg-[#FFFFFF]" />
      <AdvisoryServices bgClass="bg-[#F6F6F7]" />
      <Implementation bgClass="bg-[#FFFFFF]" />
      <About bgClass="bg-[#F6F6F7]" />
      <Faq bgClass="bg-[#FFFFFF]" />
      <Contact />
    </>
  );
}
