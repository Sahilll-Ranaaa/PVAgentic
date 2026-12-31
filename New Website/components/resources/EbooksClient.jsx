"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Search,
  X,
} from "lucide-react";
import { EBOOKS_DATA } from "@/data/resourcesData";
import Contact from "@/components/sections/Contact";

export default function EbooksClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEbook, setSelectedEbook] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", mobile: "" });
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredEbooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return EBOOKS_DATA;
    return EBOOKS_DATA.filter(
      (eb) =>
        eb.title.toLowerCase().includes(q) ||
        eb.description.toLowerCase().includes(q) ||
        eb.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const openModal = (ebook) => {
    setSelectedEbook(ebook);
    setIsSuccess(false);
    setFormState({ name: "", email: "", mobile: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Dark Breadcrumb Bar */}
      <div className="bg-[#000000] border-b border-white/10">
        <div className="wrap py-3.5 flex items-center gap-2 text-[13px] text-[#94A3B8]">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          <span>Resources</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          <span className="text-white/90 font-medium">E-Books</span>
        </div>
      </div>

      {/* Compact Pure-Black + Maroon Blend Header Banner */}
      <section className="relative bg-[#000000] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="wrap py-16 sm:py-20 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-left max-w-3xl"
          >
            <span className="block w-11 h-[4px] bg-[#8A2332] mb-5" />
            <h1 className="text-[40px] sm:text-[52px] lg:text-[62px] font-heading font-semibold tracking-[-0.03em] leading-[1.08] text-white mb-5">
              Exclusive E-Books
            </h1>
            <p className="text-[18px] sm:text-[21px] leading-[1.5] text-[#CBD5E1] max-w-[600px] font-normal m-0">
              Deep-dive into strategic financial insights and procurement
              frameworks with our curated library of professional e-books.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Bar & Grid */}
      <section className="py-12 md:py-16 bg-[#FFFFFF]">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 mb-10 border-b border-[#E5E5E5]">
            <div className="relative w-full sm:w-[400px]">
              <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search our e-books library..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 h-12 bg-[#F6F6F7] border border-[#E5E5E5] rounded-full text-[14px] text-[#1C1A19] placeholder-[#64748B] focus:bg-white focus:border-[#8A2332] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1C1A19] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="text-[14px] font-medium text-[#64748B]">
              Showing {filteredEbooks.length} E-books
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEbooks.map((ebook) => (
              <motion.div
                key={ebook.id}
                whileHover={{ y: -5 }}
                onClick={() => openModal(ebook)}
                className="group bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-7 flex flex-col justify-between transition-all hover:shadow-[0_14px_30px_-10px_rgba(138,35,50,0.14)] cursor-pointer min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#FDF2F4] border border-[#F2D0D5] text-[#8A2332] group-hover:bg-[#8A2332] group-hover:text-white flex items-center justify-center transition-colors">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332]">
                        {ebook.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#94A3B8]">
                        {ebook.size}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-[19px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug mb-3">
                    {ebook.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#5C5552] mb-6">
                    {ebook.description}
                  </p>
                </div>

                <div className="w-full py-3 rounded-xl border border-[#8A2332]/25 text-[#8A2332] group-hover:bg-[#8A2332] group-hover:text-white group-hover:border-[#8A2332] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors">
                  <span>Read E-book</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}

            {filteredEbooks.length === 0 && (
              <div className="col-span-full py-16 text-center text-[#64748B] border border-dashed border-[#E5E5E5] rounded-2xl">
                No e-books matched your search.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lead-Gate Modal UI */}
      <AnimatePresence>
        {selectedEbook && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedEbook(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] rounded-2xl bg-white p-7 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedEbook(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F6F6F7] hover:bg-[#E5E5E5] text-[#4B5364] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {isSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-[20px] font-heading font-semibold text-[#1C1A19]">
                    Request Submitted
                  </h4>
                  <p className="text-[14px] text-[#5C5552]">
                    Your request for{" "}
                    <strong className="text-[#1C1A19]">
                      {selectedEbook.title}
                    </strong>{" "}
                    has been captured.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332]">
                      {selectedEbook.category} · {selectedEbook.size}
                    </span>
                    <h4 className="text-[22px] font-heading font-semibold text-[#1C1A19] mt-1">
                      {selectedEbook.title}
                    </h4>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Your Name"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14px] text-[#1C1A19] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                      Business Email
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
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.mobile}
                      onChange={(e) =>
                        setFormState({ ...formState, mobile: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14px] text-[#1C1A19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#8A2332] hover:bg-[#6E1B27] text-white font-semibold text-[14.5px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Access E-Book</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Contact />
    </main>
  );
}
