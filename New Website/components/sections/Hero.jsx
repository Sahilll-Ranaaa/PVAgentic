"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HeroAmbientCanvas } from "./HeroOrbitVisual";

export default function Hero() {
  const sectionRef = useRef(null);
  const [ripple, setRipple] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth Accenture-inspired split exit on scroll
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.12]);

  const handleHeroClick = (e) => {
    setRipple({ x: e.clientX, y: e.clientY, id: Date.now() });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      onClick={handleHeroClick}
      className="bg-[#000000] text-white min-h-[calc(100vh-92px)] flex flex-col justify-center py-20 md:py-28 relative overflow-hidden cursor-default"
    >
      {/* Sculptural 3D Flowing Particle-Ribbon Wave Background */}
      <HeroAmbientCanvas externalRipple={ripple} />

      {/* Subtle Bottom Seamless Fade into Pure Black Stats Band */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000000 100%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="wrap relative z-10 grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-12 lg:gap-16 items-center"
      >
        {/* Left Column: Commanding Split-Line Headline */}
        <motion.div style={{ x: leftX }} className="flex flex-col items-start">
          <h1 className="text-[42px] sm:text-[54px] lg:text-[66px] xl:text-[72px] font-heading font-semibold tracking-[-0.035em] leading-[1.08] text-white m-0">
            <motion.span
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Technology built around
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              the{" "}
              <span className="text-[#8A2332]">way your business works.</span>
            </motion.span>
          </h1>
        </motion.div>

        {/* Right Column: Clean Editorial Statement & Pill CTAs */}
        <motion.div
          style={{ x: rightX }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start max-w-[460px] lg:justify-self-end"
        >
          {/* Accent Bar */}
          <span className="block w-11 h-[4px] bg-[#8A2332] mb-5" />

          <h2 className="text-[20px] sm:text-[22px] font-heading font-semibold text-white tracking-[-0.015em] mb-3">
            Built for real enterprise operations
          </h2>

          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#C8CCD6] mb-8 font-normal">
            Enterprise finance platforms, intelligent automation, and advisory
            solutions tailored around how your teams actually work.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <motion.button
              type="button"
              onClick={() => scrollToSection("products")}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#8A2332] hover:bg-[#A1293B] text-white px-7 py-3.5 text-[15px] font-medium transition-colors shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] w-full sm:w-auto cursor-pointer"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToSection("contact")}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-white/25 hover:border-white/75 hover:bg-white/[0.06] text-white px-6 py-3.5 text-[15px] font-medium transition-colors w-full sm:w-auto cursor-pointer"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
