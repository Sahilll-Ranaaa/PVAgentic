"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#top" },
    { label: "Products", href: "#products" },
    { label: "AI & Automation", href: "#ai-automation" },
    { label: "Case Studies", href: "#selected-work" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F8F8F8] border-b border-[#1d1d1d]">
      <nav
        className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center h-[88px] w-[min(1800px,calc(100%-40px))] md:w-[min(1800px,calc(100%-96px))] mx-auto gap-4 md:gap-8"
        aria-label="Main"
      >
        {/* Brand Logo */}
        <div className="flex items-center shrink-0">
          <Link
            href="#top"
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
            aria-label="The PV Hub home"
          >
            <Image
              src="/logo-pvhub.svg"
              alt="The PV Hub"
              width={160}
              height={37}
              className="h-[37px] w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center justify-center gap-6 lg:gap-8 xl:gap-9 font-medium text-[16px] lg:text-[17px] list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button & Mobile Hamburger */}
        <div className="flex items-center justify-end gap-4 shrink-0">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="#contact"
              className="hidden sm:inline-flex btn pri text-sm md:text-[15px] py-3 px-5 rounded-[4px] whitespace-nowrap font-medium"
            >
              Discuss a Business Challenge
            </Link>
          </motion.div>

          <button
            type="button"
            className="md:hidden p-2 rounded text-[#0B1020] hover:bg-neutral-200 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#F8F8F8] border-b border-[#D6D9E0] px-6 py-6 overflow-hidden"
          >
            <ul className="flex flex-col gap-4 text-base font-medium list-none p-0 m-0 mb-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn pri w-full text-center block text-sm py-3 font-medium"
            >
              Discuss a Business Challenge
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
