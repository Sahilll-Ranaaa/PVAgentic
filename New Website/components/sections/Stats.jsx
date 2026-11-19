"use client";

import { useEffect, useState, useRef } from "react";
import { statsData } from "@/data/content";
import { motion } from "framer-motion";

function CountUpNumber({ target, duration = 1400 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;

          const step = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            // Cubic ease out
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * easeOut));

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={elementRef}>{count}</span>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Stats() {
  return (
    <motion.section
      className="dk bg-[#04070F] text-white pt-14 pb-24 md:pb-28 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="wrap">
        <motion.h2
          variants={itemVariants}
          className="mb-14 text-[28px] md:text-[38px] font-heading font-medium tracking-tight"
        >
          The PV Hub in numbers
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="lg:border-l border-[#2A2F3B] px-0 lg:px-9 min-h-[130px] flex flex-col justify-center"
            >
              <div className="font-heading font-medium text-[44px] sm:text-[52px] lg:text-[62px] leading-none tracking-[-0.04em] mb-3 text-white">
                {stat.prefix && (
                  <sup className="text-[0.4em] align-top relative top-[0.15em] mr-1">
                    {stat.prefix}
                  </sup>
                )}
                <CountUpNumber target={stat.number} />
                <span>{stat.suffix}</span>
              </div>
              <span className="text-[17px] text-[#A6AFBF] leading-[1.55] max-w-[280px]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
