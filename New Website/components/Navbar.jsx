"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  CreditCard,
  FileText,
  Receipt,
  Box,
  ShieldCheck,
  Building2,
  CheckSquare,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setProductsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const productGroups = [
    {
      category: "Finance & P2P",
      items: [
        {
          name: "Pay-Ally",
          tagline: "Procure-to-Pay workflows",
          href: "/pay-ally",
          icon: CreditCard,
        },
        {
          name: "AP Automation",
          tagline: "Invoice OCR & matching",
          href: "/ap-automation",
          icon: FileText,
        },
        {
          name: "Expense Hub",
          tagline: "Claims & policy controls",
          href: "/expense",
          icon: Receipt,
        },
      ],
    },
    {
      category: "Assets & Compliance",
      items: [
        {
          name: "Fam-Ally",
          tagline: "Fixed asset lifecycle",
          href: "/fam-ally",
          icon: Box,
        },
        {
          name: "Comp-Ally",
          tagline: "Statutory compliance register",
          href: "/comp-ally",
          icon: ShieldCheck,
        },
      ],
    },
    {
      category: "Operations",
      items: [
        {
          name: "Vendor Portal",
          tagline: "Supplier onboarding & bills",
          href: "/vendor-portal",
          icon: Building2,
        },
        {
          name: "Task Automation",
          tagline: "Cross-team SLA workflows",
          href: "/task",
          icon: CheckSquare,
        },
        {
          name: "CRM",
          tagline: "Pipeline & client tracking",
          href: "/crm",
          icon: Users,
        },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F8F8F8] border-b border-[#1d1d1d]">
      <nav
        className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center h-[88px] w-[min(1800px,calc(100%-40px))] md:w-[min(1800px,calc(100%-96px))] mx-auto gap-4 md:gap-8 relative"
        aria-label="Main"
      >
        {/* Brand Logo */}
        <div className="flex items-center shrink-0">
          <Link
            href="/#top"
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
          <li>
            <Link
              href="/#top"
              className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
            >
              Home
            </Link>
          </li>

          {/* Products Mega-Menu Dropdown Trigger */}
          <li
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setProductsOpen(!productsOpen)}
              className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none ${
                productsOpen ? "text-[#2F5BFF]" : "text-[#0B1020] hover:text-[#2F5BFF]"
              }`}
              aria-expanded={productsOpen}
              aria-haspopup="true"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  productsOpen ? "rotate-180 text-[#2F5BFF]" : "text-[#64748B]"
                }`}
              />
            </button>

            {/* Desktop Grouped Minimal Dropdown */}
            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.99 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-[92vw] max-w-[780px] bg-white rounded-lg shadow-[0_18px_42px_-12px_rgba(11,16,32,0.12)] border border-[#D6D9E0] p-6 z-50 text-left pointer-events-auto"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {productGroups.map((group) => (
                      <div key={group.category} className="flex flex-col">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B] pb-2.5 mb-2.5 border-b border-[#E2E8F0]">
                          {group.category}
                        </div>
                        <div className="flex flex-col gap-1">
                          {group.items.map((prod) => {
                            const Icon = prod.icon;
                            return (
                              <Link
                                key={prod.name}
                                href={prod.href}
                                onClick={() => setProductsOpen(false)}
                                className="group flex items-start gap-2.5 px-2.5 py-2 -mx-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors"
                              >
                                <div className="w-7 h-7 rounded-md border border-[#E2E8F0] bg-[#FAFAFA] flex items-center justify-center shrink-0 text-[#475569] group-hover:border-[#2F5BFF]/35 group-hover:bg-[#2F5BFF]/[0.05] group-hover:text-[#2F5BFF] transition-colors mt-0.5">
                                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-[14px] font-semibold text-[#0B1020] group-hover:text-[#2F5BFF] transition-colors leading-tight">
                                    {prod.name}
                                  </div>
                                  <p className="text-[12px] text-[#64748B] leading-snug mt-0.5">
                                    {prod.tagline}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between">
                    <Link
                      href="/#products"
                      onClick={() => setProductsOpen(false)}
                      className="text-[13px] font-medium text-[#2F5BFF] hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>View all products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex items-center justify-center px-3 py-1.5 text-[12.5px] font-medium text-white bg-[#0B1020] hover:bg-[#2F5BFF] rounded-[4px] transition-colors"
                    >
                      Book a demo
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link
              href="/#ai-automation"
              className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
            >
              AI &amp; Automation
            </Link>
          </li>
          <li>
            <Link
              href="/case-studies"
              className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
            >
              Case Studies
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="text-[#0B1020] hover:text-[#2F5BFF] transition-colors whitespace-nowrap"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* CTA Button & Mobile Hamburger */}
        <div className="flex items-center justify-end gap-4 shrink-0">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/contact"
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
            className="md:hidden bg-[#F8F8F8] border-b border-[#D6D9E0] px-6 py-6 overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <ul className="flex flex-col gap-3 text-base font-medium list-none p-0 m-0 mb-6">
              <li>
                <Link
                  href="/#top"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                >
                  Home
                </Link>
              </li>

              {/* Mobile Products Accordion */}
              <li className="border-y border-[#E2E8F0] py-2">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="flex items-center justify-between w-full py-1 text-[#0B1020] font-semibold text-left"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileProductsOpen ? "rotate-180 text-[#2F5BFF]" : "text-[#64748B]"
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-2 pt-3 pl-2"
                    >
                      {productGroups.map((group) => (
                        <div key={group.category} className="pt-2 first:pt-0">
                          <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#64748B] mb-1.5">
                            {group.category}
                          </div>
                          <div className="flex flex-col gap-1">
                            {group.items.map((prod) => {
                              const Icon = prod.icon;
                              return (
                                <Link
                                  key={prod.name}
                                  href={prod.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center gap-2.5 py-1.5 text-sm text-[#0B1020] hover:text-[#2F5BFF]"
                                >
                                  <div className="w-6 h-6 rounded border border-[#E2E8F0] bg-white flex items-center justify-center shrink-0 text-[#475569]">
                                    <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                                  </div>
                                  <div>
                                    <div className="font-medium leading-tight">{prod.name}</div>
                                    <div className="text-xs text-[#64748B]">{prod.tagline}</div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/#ai-automation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                >
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-[#0B1020] hover:text-[#2F5BFF] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn pri w-full text-center block py-3"
              >
                Discuss a Business Challenge
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
