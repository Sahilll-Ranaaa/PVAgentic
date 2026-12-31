"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const serviceCards = [
  {
    title: "Consulting",
    href: "/consulting",
    image: "/services/consulting.webp",
    imageAlt: "PVAdvisory Consulting services",
    bullets: [
      "Finance Transformation",
      "Virtual CFO",
      "Managed Services",
      "Financial Risk Advisory",
    ],
  },
  {
    title: "Startup Solutions",
    href: "/startup-solutions",
    image: "/services/startup-solutions.webp",
    imageAlt: "PVAdvisory Startup Solutions",
    bullets: [
      "Managed Services",
      "Virtual CFO",
      "Financial Planning & Analysis",
      "Due Diligence & Investment Memorandum",
    ],
  },
  {
    title: "Outsourcing",
    href: "/outsourcing",
    image: "/services/outsourcing.webp",
    imageAlt: "PVAdvisory Outsourcing services",
    bullets: [
      "Finance & Accounts",
      "Assurance & SOX Compliances",
      "Data Analytics & BI",
      "Back-Office & Managed IT Services",
    ],
  },
];

export default function AdvisoryServices({ bgClass = "bg-[#F6F6F7]" }) {
  return (
    <section
      id="services"
      className={`py-16 md:py-24 ${bgClass} border-t border-[#E5E5E5]`}
    >
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="max-w-[760px] mb-12 md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Services</span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-heading font-medium tracking-tight text-[#1C1A19] mb-4">
            Advisory and managed operations built for every stage of growth.
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#4B5364] max-w-[680px]">
            Beyond software, our ex-Big 4 practitioners partner directly with
            finance and leadership teams across consulting, startup enablement,
            and global outsourcing.
          </p>
        </motion.div>

        {/* 3 Full-Bleed Editorial Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {serviceCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                href={card.href}
                className="group relative block h-[400px] sm:h-[440px] lg:h-[460px] rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#E5E5E5] hover:border-[#8A2332]/60 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.22)] hover:shadow-[0_24px_48px_-14px_rgba(138,35,50,0.28)] transition-all duration-300"
              >
                {/* Background Photo */}
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Top + Bottom Dark Readability Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/88 group-hover:from-black/75 group-hover:via-black/45 group-hover:to-black/95 transition-all duration-300"
                  aria-hidden="true"
                />

                {/* Subtle Maroon Bottom Accent Line on Hover */}
                <span
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-[#8A2332] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20"
                  aria-hidden="true"
                />

                {/* Card Content */}
                <div className="relative z-10 h-full p-7 sm:p-8 flex flex-col justify-between">
                  {/* Top Title */}
                  <h3 className="text-[26px] sm:text-[28px] font-heading font-medium tracking-[-0.02em] text-white m-0">
                    {card.title}
                  </h3>

                  {/* Bottom Service Bullets & Link */}
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                    <ul className="space-y-2.5 p-0 m-0 mb-5 list-none">
                      {card.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[14.5px] sm:text-[15px] text-white/90 font-normal leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full border border-white/80 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-white group-hover:text-[#F2B8C0] transition-colors">
                      <span>Explore {card.title}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
