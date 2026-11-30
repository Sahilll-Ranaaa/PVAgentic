"use client";

import React from "react";
import Image from "next/image";
import { Users2, CheckCheck, Globe2 } from "lucide-react";
import { motion } from "framer-motion";
import { aboutPageData } from "@/data/aboutData";

export default function AboutWhoWeAre() {
  return (
    <section
      id="who-we-are"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]"
    >
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow text-[#2F5BFF]">Who We Are</span>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-heading font-medium tracking-tight text-[#0B1020] mb-6 leading-[1.15]">
            Built by finance leaders who own implementation end to end.
          </h2>

          <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#4B5364] mb-7">
            {aboutPageData.whoWeAreParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <ul className="flex flex-col gap-3 p-0 m-0 list-none">
            <li className="flex items-center gap-3.5 text-[15px] text-[#262C3C] font-medium">
              <Users2 className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>Leadership drawn from Big 4 finance and technology practices</span>
            </li>
            <li className="flex items-center gap-3.5 text-[15px] text-[#262C3C] font-medium">
              <CheckCheck className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>Implementation owned end to end, not subcontracted</span>
            </li>
            <li className="flex items-center gap-3.5 text-[15px] text-[#262C3C] font-medium">
              <Globe2 className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>Operating across Asia, the Middle East and Europe</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[580px] lg:justify-self-end rounded-3xl overflow-hidden bg-[#F1F5F9] shadow-[0_20px_48px_-16px_rgba(11,16,32,0.12)] border border-[#E2E8F0] group"
        >
          <Image
            src="/about-team.png"
            alt="The PV Hub finance and technology leadership team"
            width={580}
            height={580}
            className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105 block"
          />
        </motion.div>
      </div>
    </section>
  );
}
