"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const serviceItems = [
  {
    num: "01 · ADVISORY",
    name: "Consulting",
    desc: "Finance transformation, process redesign & statutory readiness.",
    cta: "Explore Consulting",
    href: "/consulting",
  },
  {
    num: "02 · GROWTH",
    name: "Startup Solutions",
    desc: "Lean controls, vCFO advisory & fast-deploying systems.",
    cta: "Explore Startup Solutions",
    href: "/startup-solutions",
  },
  {
    num: "03 · MANAGED OPS",
    name: "Outsourcing",
    desc: "Managed F&A, compliance filings & recurring operations.",
    cta: "Explore Outsourcing",
    href: "/outsourcing",
  },
];

const productGroups = [
  {
    category: "Finance & P2P",
    items: [
      {
        name: "Pay-Ally",
        tagline: "AI-Powered P2P Assurance",
        href: "/pay-ally",
      },
      {
        name: "AP Automation",
        tagline: "AI-Enabled Accounts Payable",
        href: "/ap-automation",
      },
      {
        name: "Expense",
        tagline: "Intelligent Expense Claims",
        href: "/expense",
      },
      {
        name: "Vendor Portal",
        tagline: "Seamless Vendor Collaboration",
        href: "/vendor-portal",
      },
    ],
  },
  {
    category: "Assets & Compliance",
    items: [
      {
        name: "Fam-Ally",
        tagline: "Fixed Asset Management",
        href: "/fam-ally",
      },
      {
        name: "Comp-Ally",
        tagline: "Cloud Compliance Tracking",
        href: "/comp-ally",
      },
    ],
  },
  {
    category: "Operations",
    items: [
      {
        name: "Tasks",
        tagline: "Organise & Track Work",
        href: "/task",
      },
      {
        name: "CRM",
        tagline: "Connected Customer Interactions",
        href: "/crm",
      },
    ],
  },
];

const businessItems = [
  {
    num: "01 · STARTUPS & SMALL",
    name: "Small-Sized Businesses",
    desc: "Low-cost, easy-to-use solutions for small businesses and startups. Leverage our expertise to drive growth and success.",
    cta: "Explore Small Business",
    href: "/small-business",
  },
  {
    num: "02 · MID-MARKET",
    name: "Medium-Sized Businesses",
    desc: "Efficient solutions for mid-sized businesses with complex needs. Improve efficiency and productivity.",
    cta: "Explore Medium Business",
    href: "/medium-business",
  },
  {
    num: "03 · ENTERPRISE",
    name: "Large-Sized Businesses",
    desc: "Advanced solutions for large-scale businesses with complex requirements. Optimize operations and drive growth.",
    cta: "Explore Enterprise",
    href: "/large-business",
  },
];

const resourceItems = [
  {
    num: "01 · REPOSITORY",
    name: "Knowledge Repository",
    desc: "Expert-vetted frameworks, compliance calendars, and finance checklists.",
    cta: "Explore Repository",
    href: "/resources",
  },
  {
    num: "02 · INSIGHTS",
    name: "Thought Leadership",
    desc: "Latest perspectives, AI finance trends, and consulting frameworks from PV.",
    cta: "Read Insights",
    href: "/thought-leadership",
  },
  {
    num: "03 · GUIDES",
    name: "E-Books",
    desc: "In-depth CFO playbooks, P2P guides, and transformation blueprints.",
    cta: "Browse E-Books",
    href: "/resources/e-books",
  },
  {
    num: "04 · DIAGNOSTIC",
    name: "Self Assessment",
    desc: "Finance Health Checkup across governance, visibility, process, tech, people & strategy.",
    cta: "Start Assessment",
    href: "/resources/self-assessment",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState(null); // "services" | "products" | "business" | null
  const [hoveredCol, setHoveredCol] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const closeTimerRef = useRef(null);

  const openMenu = (key) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (activeMenu !== key) setHoveredCol(null);
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const closeAll = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(null);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isServicesActive = serviceItems.some(
    (item) => pathname === item.href || pathname === `${item.href}/`
  );
  const isBusinessActive = businessItems.some(
    (item) => pathname === item.href || pathname === `${item.href}/`
  );
  const isResourcesActive =
    pathname?.startsWith("/resources") ||
    pathname?.startsWith("/thought-leadership");

  const isFullSubOpen =
    activeMenu === "services" ||
    activeMenu === "products" ||
    activeMenu === "business" ||
    activeMenu === "resources";

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white border-b border-[#E5E0DD] shadow-[0_2px_12px_rgba(28,26,25,0.03)]"
        onMouseLeave={scheduleClose}
      >
        <nav
          className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center h-[92px] w-[calc(100%-32px)] md:w-[calc(100%-64px)] max-w-[1920px] mx-auto gap-4 md:gap-10 relative"
          aria-label="Main"
        >
          {/* Brand PV Logo (Top Left) */}
          <div className="flex items-center shrink-0">
            <Link
              href="/#top"
              onClick={closeAll}
              className="inline-flex items-center focus:outline-none"
              aria-label="PVAdvisory home"
            >
              <Image
                src="/pv-logo.png"
                alt="PV"
                width={52}
                height={42}
                className="h-[42px] w-auto object-contain"
                priority
                unoptimized
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center justify-center gap-4 lg:gap-8 xl:gap-10 font-medium text-[16.5px] lg:text-[17.5px] list-none m-0 p-0 h-full">
            {/* Services (Full-width hover sub-header) */}
            <li
              className="h-full flex items-center"
              onMouseEnter={() => openMenu("services")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "services" ? null : "services")
                }
                aria-expanded={activeMenu === "services"}
                className={`group relative h-full px-2.5 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
                  activeMenu === "services" || isServicesActive
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  Services
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      activeMenu === "services" || isServicesActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "services"
                      ? "rotate-180 text-[#8A2332]"
                      : "text-[#8A2332]/75 group-hover:text-[#8A2332]"
                  }`}
                />
              </button>
            </li>

            {/* Products (Full-width hover sub-header) */}
            <li
              className="h-full flex items-center"
              onMouseEnter={() => openMenu("products")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "products" ? null : "products")
                }
                aria-expanded={activeMenu === "products"}
                className={`group relative h-full px-2.5 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
                  activeMenu === "products"
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  Products
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      activeMenu === "products"
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "products"
                      ? "rotate-180 text-[#8A2332]"
                      : "text-[#8A2332]/75 group-hover:text-[#8A2332]"
                  }`}
                />
              </button>
            </li>

            {/* AI & Automation */}
            <li
              className="h-full flex items-center"
              onMouseEnter={closeAll}
            >
              <Link
                href="/ai-automation"
                className={`group relative h-full px-2.5 inline-flex items-center transition-colors whitespace-nowrap ${
                  pathname === "/ai-automation"
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  AI &amp; Automation
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      pathname === "/ai-automation"
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            </li>

            {/* Business (Full-width hover sub-header) */}
            <li
              className="h-full flex items-center"
              onMouseEnter={() => openMenu("business")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "business" ? null : "business")
                }
                aria-expanded={activeMenu === "business"}
                className={`group relative h-full px-2.5 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
                  activeMenu === "business" || isBusinessActive
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  Business
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      activeMenu === "business" || isBusinessActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "business"
                      ? "rotate-180 text-[#8A2332]"
                      : "text-[#8A2332]/75 group-hover:text-[#8A2332]"
                  }`}
                />
              </button>
            </li>

            {/* Case Studies */}
            <li
              className="h-full flex items-center"
              onMouseEnter={closeAll}
            >
              <Link
                href="/case-studies"
                className={`group relative h-full px-2.5 inline-flex items-center transition-colors whitespace-nowrap ${
                  pathname === "/case-studies"
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  Case Studies
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      pathname === "/case-studies"
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            </li>

            {/* Resources (Full-width hover sub-header) */}
            <li
              className="h-full flex items-center"
              onMouseEnter={() => openMenu("resources")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "resources" ? null : "resources")
                }
                aria-expanded={activeMenu === "resources"}
                className={`group relative h-full px-2.5 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
                  activeMenu === "resources" || isResourcesActive
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  Resources
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      activeMenu === "resources" || isResourcesActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeMenu === "resources"
                      ? "rotate-180 text-[#8A2332]"
                      : "text-[#8A2332]/75 group-hover:text-[#8A2332]"
                  }`}
                />
              </button>
            </li>

            {/* About Us */}
            <li
              className="h-full flex items-center"
              onMouseEnter={closeAll}
            >
              <Link
                href="/about"
                className={`group relative h-full px-2.5 inline-flex items-center transition-colors whitespace-nowrap ${
                  pathname === "/about"
                    ? "text-[#8A2332] font-semibold"
                    : "text-[#1C1A19] hover:text-[#8A2332]"
                }`}
              >
                <span className="relative py-1.5">
                  About Us
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#8A2332] transition-transform duration-200 origin-left ${
                      pathname === "/about"
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            </li>
          </ul>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center justify-end gap-4 shrink-0">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/contact"
                onClick={closeAll}
                className="hidden sm:inline-flex items-center justify-center bg-[#8A2332] hover:bg-[#6E1B27] text-white text-[15px] lg:text-[15.5px] py-2.5 px-6 rounded-md whitespace-nowrap font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </motion.div>

            <button
              type="button"
              className="md:hidden p-2 rounded text-[#1C1A19] hover:bg-[#FFFFFF] transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Full-Width Hover Sub-Header for Services & Business */}
        <AnimatePresence>
          {isFullSubOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onMouseEnter={() => openMenu(activeMenu)}
              className="hidden md:block absolute left-0 right-0 top-full bg-white border-t border-[#EDE9E6] border-b-[5px] border-b-[#8A2332] shadow-[0_32px_70px_-15px_rgba(28,26,25,0.22)] py-8 lg:py-9 z-50"
            >
              <div className="w-[calc(100%-64px)] max-w-[1920px] mx-auto">
                {(activeMenu === "services" ||
                  activeMenu === "business" ||
                  activeMenu === "resources") && (
                  <div
                    className={`grid gap-8 ${
                      activeMenu === "resources"
                        ? "grid-cols-4"
                        : "grid-cols-3"
                    }`}
                  >
                    {(activeMenu === "services"
                      ? serviceItems
                      : activeMenu === "business"
                      ? businessItems
                      : resourceItems
                    ).map((item) => (
                      <div key={item.name} className="flex flex-col">
                        <div className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5C5552] pb-2.5 mb-3 border-b border-[#E5E0DD]">
                          {item.num.replace(/^\d+\s*·\s*/, "")}
                        </div>
                        <div className="flex flex-col gap-1">
                          <Link
                            href={item.href}
                            onClick={closeAll}
                            className="group block -mx-3 px-3 py-2.5 rounded-xl hover:bg-[#FDF2F4] transition-colors text-left"
                          >
                            <div className="text-[15.5px] font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug">
                              {item.name}
                            </div>
                            <p className="text-[12.5px] text-[#5C5552] leading-snug mt-0.5 m-0">
                              {item.desc}
                            </p>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeMenu === "products" && (
                  <div className="grid grid-cols-3 gap-8">
                    {productGroups.map((group) => (
                      <div key={group.category} className="flex flex-col">
                        <div className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5C5552] pb-2.5 mb-3 border-b border-[#E5E0DD]">
                          {group.category}
                        </div>
                        <div className="flex flex-col gap-1">
                          {group.items.map((prod) => (
                            <Link
                              key={prod.name}
                              href={prod.href}
                              onClick={closeAll}
                              className="group block -mx-3 px-3 py-2.5 rounded-xl hover:bg-[#FDF2F4] transition-colors text-left"
                            >
                              <div className="text-[15.5px] font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug">
                                {prod.name}
                              </div>
                              <p className="text-[12.5px] text-[#5C5552] leading-snug mt-0.5 m-0">
                                {prod.tagline}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="md:hidden bg-white border-b border-[#E5E0DD] px-6 py-5 overflow-hidden max-h-[85vh] overflow-y-auto"
            >
              <ul className="flex flex-col gap-2 text-base font-medium list-none p-0 m-0 mb-5">
                {/* Mobile Services */}
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === "services" ? null : "services"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-[#1C1A19]"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSection === "services"
                          ? "rotate-180 text-[#8A2332]"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileSection === "services" && (
                    <div className="pl-3 pb-2 space-y-1.5 border-l-2 border-[#8A2332]/25 ml-1">
                      {serviceItems.map((svc) => (
                        <Link
                          key={svc.name}
                          href={svc.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-[14.5px] text-[#5C5552] hover:text-[#8A2332]"
                        >
                          {svc.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                {/* Mobile Products */}
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === "products" ? null : "products"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-[#1C1A19]"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSection === "products"
                          ? "rotate-180 text-[#8A2332]"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileSection === "products" && (
                    <div className="pl-3 pb-2 space-y-3 border-l-2 border-[#8A2332]/25 ml-1">
                      {productGroups.map((group) => (
                        <div key={group.category}>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332] mb-1">
                            {group.category}
                          </div>
                          {group.items.map((prod) => (
                            <Link
                              key={prod.name}
                              href={prod.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1 text-[14px] text-[#5C5552] hover:text-[#8A2332]"
                            >
                              {prod.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </li>

                {/* Mobile AI & Automation */}
                <li>
                  <Link
                    href="/ai-automation"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-[#1C1A19] hover:text-[#8A2332]"
                  >
                    AI &amp; Automation
                  </Link>
                </li>

                {/* Mobile Business */}
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === "business" ? null : "business"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-[#1C1A19]"
                  >
                    <span>Business</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSection === "business"
                          ? "rotate-180 text-[#8A2332]"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileSection === "business" && (
                    <div className="pl-3 pb-2 space-y-1.5 border-l-2 border-[#8A2332]/25 ml-1">
                      {businessItems.map((biz) => (
                        <Link
                          key={biz.name}
                          href={biz.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-[14.5px] text-[#5C5552] hover:text-[#8A2332]"
                        >
                          {biz.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                <li>
                  <Link
                    href="/case-studies"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-[#1C1A19] hover:text-[#8A2332]"
                  >
                    Case Studies
                  </Link>
                </li>

                {/* Mobile Resources */}
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === "resources" ? null : "resources"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-[#1C1A19]"
                  >
                    <span>Resources</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSection === "resources"
                          ? "rotate-180 text-[#8A2332]"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileSection === "resources" && (
                    <div className="pl-3 pb-2 space-y-1.5 border-l-2 border-[#8A2332]/25 ml-1">
                      {resourceItems.map((res) => (
                        <Link
                          key={res.name}
                          href={res.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-[14.5px] text-[#5C5552] hover:text-[#8A2332]"
                        >
                          {res.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
                <li>
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-[#1C1A19] hover:text-[#8A2332]"
                  >
                    About Us
                  </Link>
                </li>
              </ul>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center bg-[#8A2332] hover:bg-[#6E1B27] text-white text-sm font-semibold py-3 px-5 rounded-md"
              >
                Contact Us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Dimmed Backdrop for Full-Width Hover Sub-Headers */}
      <AnimatePresence>
        {isFullSubOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onMouseEnter={closeAll}
            onClick={closeAll}
            className="hidden md:block fixed inset-0 top-[92px] bg-[#1C1A19]/25 backdrop-blur-[2px] z-40"
          />
        )}
      </AnimatePresence>
    </>
  );
}
