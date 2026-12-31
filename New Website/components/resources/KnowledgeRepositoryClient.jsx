"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  FileCheck,
  FileText,
  Filter,
  Rocket,
  Search,
  Settings,
  X,
} from "lucide-react";
import {
  STATIC_RESOURCES,
  RESOURCE_CATEGORIES,
} from "@/data/resourcesData";
import Contact from "@/components/sections/Contact";

const getCategoryIcon = (category) => {
  const cat = (category || "").toLowerCase();
  if (cat.includes("business")) return Settings;
  if (cat.includes("assessment")) return Rocket;
  if (cat.includes("compliance")) return Calendar;
  if (cat.includes("reporting")) return FileCheck;
  return FileText;
};

export default function KnowledgeRepositoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedResource, setSelectedResource] = useState(null);
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    companyName: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredResources = useMemo(() => {
    return STATIC_RESOURCES.filter((resource) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        resource.title.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === "All" ||
        resource.category.toLowerCase() === activeCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const openModal = (resource) => {
    setSelectedResource(resource);
    setIsSuccess(false);
    setFormState({ fullName: "", email: "", companyName: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Pure Black + Maroon Blend Hero */}
      <section className="relative bg-[#000000] text-white pt-24 sm:pt-28 lg:pt-32 pb-20 lg:pb-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="wrap relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[36px] sm:text-[48px] lg:text-[60px] font-heading font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-4xl mx-auto mb-5"
          >
            Knowledge <span className="text-[#8A2332]">Repository</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[16px] sm:text-[18px] leading-[1.65] text-[#CBD5E1] max-w-2xl mx-auto mb-10"
          >
            Expert-vetted frameworks, automated tools, and strategic guides
            designed to scale your finance operations with precision.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/thought-leadership"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[14.5px] px-7 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.65)] transition-colors"
            >
              Thought Leadership
            </Link>
            <Link
              href="/resources/e-books"
              className="btn out font-semibold text-[14.5px] px-7 py-3.5 rounded-xl border-white/25 text-white hover:border-white hover:bg-white/[0.06] transition-colors"
            >
              Browse E-Books
            </Link>
          </div>
        </div>
      </section>

      {/* Main Repository Explorer */}
      <section className="py-12 md:py-16 bg-[#FFFFFF]">
        <div className="wrap">
          <div className="flex flex-col lg:grid lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
            {/* Sidebar Categories */}
            <aside className="space-y-4">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-[#E5E5E5]">
                <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-[0.14em]">
                  Categories
                </h3>
                <Filter className="w-3.5 h-3.5 text-[#94A3B8]" />
              </div>

              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {RESOURCE_CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#8A2332] text-white shadow-sm"
                          : "text-[#4B5364] hover:bg-[#F6F6F7] hover:text-[#1C1A19]"
                      }`}
                    >
                      <span>{category}</span>
                      {active && <ChevronRight className="w-4 h-4 hidden lg:block" />}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Resource Cards & Top Search */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
                <div>
                  <h2 className="text-[24px] sm:text-[28px] font-heading font-semibold text-[#1C1A19] tracking-tight">
                    {activeCategory === "All" ? "All Resources" : activeCategory}
                  </h2>
                  <p className="text-[13px] font-medium text-[#64748B] mt-1">
                    {filteredResources.length}{" "}
                    {filteredResources.length === 1 ? "resource" : "resources"} available
                  </p>
                </div>

                <div className="relative w-full sm:w-[320px]">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-9 h-11 bg-white border border-[#D4D4D8] rounded-xl text-[14px] text-[#1C1A19] placeholder-[#64748B] focus:outline-none focus:border-[#8A2332] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1C1A19] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {filteredResources.map((resource) => {
                  const Icon = getCategoryIcon(resource.category);
                  return (
                    <motion.div
                      key={resource.id}
                      whileHover={{ y: -4 }}
                      onClick={() => openModal(resource)}
                      className="group bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-6 transition-all hover:shadow-[0_12px_28px_-8px_rgba(138,35,50,0.12)] cursor-pointer flex flex-col justify-between min-h-[220px]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332]">
                            {resource.category}
                          </span>
                          <Icon className="w-4 h-4 text-[#8A2332]/70" />
                        </div>

                        <h3 className="text-[17px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug mb-2.5">
                          {resource.title}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-[#5C5552] mb-5">
                          {resource.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#F1F1F2] text-[13px] font-semibold text-[#8A2332]">
                        <span>Download {resource.type}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </motion.div>
                  );
                })}

                {filteredResources.length === 0 && (
                  <div className="col-span-full py-16 text-center text-[#64748B] border border-dashed border-[#E5E5E5] rounded-2xl">
                    No resources found matching your filter.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Lead-Gate Modal UI */}
      <AnimatePresence>
        {selectedResource && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedResource(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] rounded-2xl overflow-hidden bg-white shadow-2xl grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] relative"
            >
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-[#F6F6F7] hover:bg-[#E5E5E5] text-[#4B5364] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Dark Context Panel */}
              <div className="bg-[#000000] text-white p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-white p-2 flex items-center justify-center mb-7">
                    <Image
                      src="/pv-logo.png"
                      alt="PV Logo"
                      width={36}
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A2332] mb-2">
                    {selectedResource.category}
                  </span>
                  <h3 className="text-[21px] font-heading font-semibold text-white leading-snug mb-3">
                    {selectedResource.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#A6AFBF]">
                    {selectedResource.description}
                  </p>
                </div>
                <span className="text-[11px] text-[#7A8294] pt-6">
                  PV Advisory · Knowledge Repository
                </span>
              </div>

              {/* Right Form Panel */}
              <div className="p-7 sm:p-8 bg-white">
                {isSuccess ? (
                  <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center space-y-3">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-[20px] font-heading font-semibold text-[#1C1A19]">
                      Request Received
                    </h4>
                    <p className="text-[13.5px] text-[#5C5552] max-w-xs">
                      Your details have been recorded for{" "}
                      <strong className="text-[#1C1A19]">
                        {selectedResource.title}
                      </strong>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h4 className="text-[22px] font-heading font-semibold text-[#1C1A19]">
                        Download Resource
                      </h4>
                      <p className="text-[13px] text-[#5C5552] mt-1">
                        Provide your professional details to receive the guide.
                      </p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        placeholder="Your Name"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14px] text-[#1C1A19] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14px] text-[#1C1A19] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.companyName}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            companyName: e.target.value,
                          })
                        }
                        placeholder="Your Company"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14px] text-[#1C1A19] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 mt-2 rounded-xl bg-[#8A2332] hover:bg-[#6E1B27] text-white font-semibold text-[14.5px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Template</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Contact />
    </main>
  );
}
