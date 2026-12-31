"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { THOUGHT_LEADERSHIP_BLOGS } from "@/data/resourcesData";
import Contact from "@/components/sections/Contact";

const BLOGS_PER_PAGE = 6;

export default function ThoughtLeadershipClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return THOUGHT_LEADERSHIP_BLOGS;
    return THOUGHT_LEADERSHIP_BLOGS.filter(
      (blog) =>
        blog.title.toLowerCase().includes(q) ||
        blog.description.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const currentBlogs = filteredBlogs.slice(
    (safePage - 1) * BLOGS_PER_PAGE,
    safePage * BLOGS_PER_PAGE
  );

  const featuredBlogs = THOUGHT_LEADERSHIP_BLOGS.filter((b) => b.featured);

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
          <span className="text-white/90 font-medium">Thought Leadership</span>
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
              Thought Leadership
            </h1>
            <p className="text-[18px] sm:text-[21px] leading-[1.5] text-[#CBD5E1] max-w-[600px] font-normal m-0">
              Explore the latest insights, industry breakthroughs, and
              consulting frameworks from the PVAdvisory team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Feed + Featured Sidebar */}
      <section className="py-12 md:py-16 bg-[#FFFFFF]">
        <div className="wrap">
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 mb-10 border-b border-[#E5E5E5]">
            <div className="relative w-full sm:w-[400px]">
              <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-11 pr-10 h-12 bg-[#F6F6F7] border border-[#E5E5E5] rounded-full text-[14px] text-[#1C1A19] placeholder-[#64748B] focus:bg-white focus:border-[#8A2332] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1C1A19] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <span className="text-[13px] font-medium text-[#64748B]">
              Showing {filteredBlogs.length} Articles
            </span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar: Featured Insights */}
            <aside className="w-full lg:w-[290px] shrink-0 order-2 lg:order-1">
              <div className="lg:sticky lg:top-[116px] space-y-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B] pb-3 border-b border-[#E5E5E5]">
                  Featured Insights
                </h3>
                <div className="space-y-5">
                  {featuredBlogs.map((blog) => (
                    <Link
                      key={blog.id}
                      href={`/thought-leadership/post?id=${blog.id}`}
                      className="flex gap-3.5 group items-start"
                    >
                      <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden border border-[#E5E5E5] bg-[#F6F6F7]">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8A2332] mb-1">
                          {blog.category}
                        </span>
                        <h4 className="text-[13.5px] font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors line-clamp-2 leading-snug">
                          {blog.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Column: Article Grid */}
            <div className="flex-1 order-1 lg:order-2 space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
                <h2 className="text-[22px] sm:text-[26px] font-heading font-semibold text-[#1C1A19]">
                  Expert Insights
                </h2>
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#64748B]">
                  {filteredBlogs.length}{" "}
                  {filteredBlogs.length === 1 ? "Article" : "Articles"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentBlogs.map((blog) => (
                  <motion.article
                    key={blog.id}
                    whileHover={{ y: -4 }}
                    className="group bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E5E5E5] hover:border-[#E3A7B0] hover:shadow-[0_14px_32px_-10px_rgba(138,35,50,0.14)] transition-all flex flex-col"
                  >
                    <Link
                      href={`/thought-leadership/post?id=${blog.id}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F6F7] block"
                    >
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#8A2332] shadow-xs">
                        {blog.category}
                      </span>
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                          <span>{blog.date}</span>
                          <span>·</span>
                          <span>{blog.readTime}</span>
                        </div>

                        <Link href={`/thought-leadership/post?id=${blog.id}`}>
                          <h3 className="text-[17px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors leading-snug line-clamp-2 mb-2">
                            {blog.title}
                          </h3>
                        </Link>

                        <p className="text-[13.5px] leading-relaxed text-[#5C5552] line-clamp-3">
                          {blog.description}
                        </p>
                      </div>

                      <Link
                        href={`/thought-leadership/post?id=${blog.id}`}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#8A2332] pt-2"
                      >
                        <span>Read More</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.article>
                ))}

                {currentBlogs.length === 0 && (
                  <div className="col-span-full py-16 text-center text-[#64748B] border border-dashed border-[#E5E5E5] rounded-2xl">
                    No insights found matching your search.
                  </div>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pt-4 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="w-9 h-9 rounded-lg border border-[#E5E5E5] text-[#4B5364] hover:border-[#8A2332] hover:text-[#8A2332] disabled:opacity-40 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-9 h-9 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                          safePage === pageNum
                            ? "bg-[#8A2332] text-white"
                            : "bg-white border border-[#E5E5E5] text-[#4B5364] hover:border-[#8A2332] hover:text-[#8A2332]"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    aria-label="Next page"
                    className="w-9 h-9 rounded-lg border border-[#E5E5E5] text-[#4B5364] hover:border-[#8A2332] hover:text-[#8A2332] disabled:opacity-40 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
