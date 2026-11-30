"use client";

import Image from "next/image";
import Link from "next/link";
import {
  PackageCheck,
  Cloud,
  Users,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const badges = [
  { text: "Ready-made products, tailored to you", icon: PackageCheck },
  { text: "Cloud-based, access anywhere", icon: Cloud },
  { text: "Built for finance and operations teams", icon: Users },
  { text: "AI-powered automation", icon: Sparkles },
  { text: "ISO certified", icon: ShieldCheck },
];

export default function Hero() {
  return (
    <section className="dk bg-[#04070F] text-white min-h-[calc(100vh-88px)] flex flex-col justify-center py-16 md:py-20 relative overflow-hidden">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 items-center">
        {/* Left Column */}
        <motion.div
          className="flex flex-col items-start"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Small Label */}
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1BB1CB] bg-[#1BB1CB]/10 border border-[#1BB1CB]/25 px-3.5 py-1.5 rounded-full">
              Business applications, AI and process automation
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-[34px] sm:text-[44px] lg:text-[52px] font-medium tracking-[-0.035em] leading-[1.18] text-white mb-5 font-heading"
          >
            Technology built around the{" "}
            <span className="ai-gradient">way your business works.</span>
          </motion.h1>

          {/* Text Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-[580px] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#C4C9D6] mb-7"
          >
            Ready-to-use software solutions for Procure-to-Pay, Expense Management,
            Compliance and Asset Management, complemented by AI-powered solutions
            and custom automation tailored to your unique business processes.
            Each solution works independently, allowing you to start with what
            you need and seamlessly expand as your business evolves.
          </motion.p>

          {/* Badges List (2 Columns on tablet+, 1 Column on mobile) */}
          <motion.ul
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 p-0 m-0 mb-9 list-none w-full max-w-[620px]"
          >
            {badges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <motion.li
                  key={idx}
                  className="flex items-center gap-3 text-[14.5px] text-[#E1E4EC]"
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                >
                  <Icon className="w-[18px] h-[18px] text-[#1BB1CB] shrink-0" />
                  <span>{badge.text}</span>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="#contact"
                className="btn wh w-full sm:w-auto text-center block"
              >
                Discuss a Business Challenge
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="#products"
                className="btn out w-full sm:w-auto text-center block"
              >
                Explore Our Solutions
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column: Visual Graphic with Radial Blur & Floating Animation */}
        <div className="relative flex items-center justify-center">
          {/* Animated Radial Glow Pulse */}
          <motion.div
            className="absolute -inset-8 pointer-events-none filter blur-[40px] z-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(47,91,255,0.28), rgba(6,182,212,0.16) 45%, transparent 72%)",
            }}
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          />

          {/* Floating Card Container */}
          <motion.div
            className="relative z-10 w-full max-w-[580px] rounded-[18px] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5.5,
              ease: "easeInOut",
            }}
            whileHover={{
              y: -14,
              scale: 1.015,
              transition: { duration: 0.3 },
            }}
          >
            <Image
              src="/hero-tools-ecosystem.svg"
              alt="The PV Hub Connected Enterprise Tools Ecosystem"
              width={760}
              height={600}
              className="w-full h-auto block"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
