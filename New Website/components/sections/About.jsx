"use client";

import Image from "next/image";
import Link from "next/link";
import { Users2, CheckCheck, Globe2 } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F5F5F5] overflow-hidden">
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">About us</span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[52px] font-heading font-medium tracking-tight text-[#0B1020] mb-6">
            Two decades inside finance, now building the tools.
          </h2>

          <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#4B5364] mb-7 max-w-[32em]">
            The PV Hub is the technology arm of Panchavaktra Advisory LLP. Our
            team has led finance transformation inside Big 4 practices and large
            enterprises, and we built these products for the work we used to do
            by hand.
          </p>

          <ul className="flex flex-col gap-3 p-0 m-0 mb-8 list-none">
            <motion.li
              className="flex items-center gap-3.5 text-[15px] sm:text-[16px] text-[#262C3C]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <Users2 className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>
                Leadership drawn from Big 4 finance and technology practices
              </span>
            </motion.li>
            <motion.li
              className="flex items-center gap-3.5 text-[15px] sm:text-[16px] text-[#262C3C]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <CheckCheck className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>Implementation owned end to end, not subcontracted</span>
            </motion.li>
            <motion.li
              className="flex items-center gap-3.5 text-[15px] sm:text-[16px] text-[#262C3C]"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <Globe2 className="w-5 h-5 text-[#2F5BFF] shrink-0" />
              <span>Operating across Asia, the Middle East and Europe</span>
            </motion.li>
          </ul>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <a
              href="https://thepvhub.com/about/"
              target="_blank"
              rel="noreferrer"
              className="btn lt inline-block"
            >
              More about us
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Aspect-ratio Team Image */}
        <motion.div
          className="w-full max-w-[580px] lg:justify-self-end rounded-2xl overflow-hidden bg-[#E8E8E8] shadow-[0_20px_48px_-16px_rgba(11,16,32,0.12)] border border-[#E2E6EF] group"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
        >
          <Image
            src="/about-team.png"
            alt="The PV Hub finance and technology leadership team collaborating"
            width={580}
            height={580}
            className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105 block"
          />
        </motion.div>
      </div>
    </section>
  );
}
