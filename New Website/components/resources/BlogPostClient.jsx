"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { THOUGHT_LEADERSHIP_BLOGS } from "@/data/resourcesData";
import Contact from "@/components/sections/Contact";

function ArticleReaderInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const blog =
    THOUGHT_LEADERSHIP_BLOGS.find((item) => item.id === String(id)) ||
    THOUGHT_LEADERSHIP_BLOGS[0];

  const relatedBlogs = THOUGHT_LEADERSHIP_BLOGS.filter(
    (item) => item.id !== blog.id
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* Dark Article Hero */}
      <section className="relative bg-[#000000] text-white pt-20 sm:pt-24 pb-16 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[400px] bg-[#8A2332]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[260px] bg-[#8A2332]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="wrap relative z-10 max-w-4xl">
          <Link
            href="/thought-leadership"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white/75 hover:text-white mb-7 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Thought Leadership</span>
          </Link>

          <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#8A2332] mb-3">
            {blog.category}
          </span>

          <h1 className="text-[32px] sm:text-[44px] lg:text-[50px] font-heading font-medium tracking-[-0.03em] leading-[1.14] text-white mb-5">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-[13.5px] text-[#CBD5E1] mb-10">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#8A2332]" />
              {blog.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#8A2332]" />
              {blog.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#8A2332]" />
              {blog.readTime}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-xl bg-[#0A0A0A]">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-10 md:py-16 bg-[#FFFFFF]">
        <div className="wrap max-w-3xl space-y-6">
          <p className="text-[18px] sm:text-[19px] leading-[1.7] text-[#1C1A19] font-medium border-l-4 border-[#8A2332] pl-5">
            {blog.description}
          </p>

          {blog.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3 pt-2">
              {sec.heading && (
                <h2 className="text-[22px] sm:text-[26px] font-heading font-semibold text-[#1C1A19] pt-2">
                  {sec.heading}
                </h2>
              )}
              {sec.body && (
                <p className="text-[16px] leading-[1.8] text-[#4B5364]">
                  {sec.body}
                </p>
              )}
              {sec.bullets && (
                <ul className="space-y-2.5 pl-5 list-disc text-[16px] leading-[1.75] text-[#4B5364]">
                  {sec.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </article>

      {/* Related Insights */}
      <section className="py-14 bg-[#F6F6F7] border-t border-[#E5E5E5]">
        <div className="wrap">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[22px] sm:text-[26px] font-heading font-semibold text-[#1C1A19]">
              More Insights
            </h3>
            <Link
              href="/thought-leadership"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#8A2332] hover:underline"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBlogs.map((item) => (
              <Link
                key={item.id}
                href={`/thought-leadership/post?id=${item.id}`}
                className="group bg-white rounded-2xl p-6 border border-[#E5E5E5] hover:border-[#E3A7B0] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A2332]">
                    {item.category}
                  </span>
                  <h4 className="text-[17px] font-heading font-semibold text-[#1C1A19] group-hover:text-[#8A2332] transition-colors mt-2 mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[13.5px] text-[#5C5552] line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#8A2332] mt-4">
                  Read article
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}

export default function BlogPostClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-[#64748B]">
          Loading article...
        </div>
      }
    >
      <ArticleReaderInner />
    </Suspense>
  );
}
