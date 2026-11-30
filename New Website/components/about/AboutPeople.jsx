"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ExternalLink, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { aboutPageData } from "@/data/aboutData";

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4 fill-[#0A66C2]" viewBox="0 0 256 256">
      <path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" />
    </svg>
  );
}

export default function AboutPeople() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <>
      {/* Leadership Section */}
      <section
        id="leadership"
        className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]"
      >
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="eyebrow text-[#2F5BFF]">Our Leadership</span>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
              Guided by ex-Big 4 partners and enterprise builders.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {aboutPageData.leadership.map((leader, idx) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-5 border-2 border-[#E2E8F0] bg-[#F1F5F9]">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      width={240}
                      height={240}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="text-center mb-3">
                    <h3 className="text-[18px] font-heading font-semibold text-[#0B1020]">
                      {leader.name}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#2F5BFF] mt-0.5">
                      {leader.designation}
                    </p>
                  </div>

                  <p className="text-[13.5px] text-[#555E70] leading-relaxed text-center">
                    {leader.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#F1F5F9] flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPerson(leader)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B1020] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:text-[#2F5BFF] border border-[#E2E8F0] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Read Bio</span>
                  </button>

                  {leader.linkedIn && (
                    <a
                      href={leader.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="p-2 rounded-lg bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] transition-colors"
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        id="team"
        className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="eyebrow text-[#2F5BFF]">Our Team</span>
            <h2 className="text-[32px] sm:text-[42px] font-heading font-medium tracking-tight text-[#0B1020] mb-4">
              Finance, tax &amp; engineering specialists under one roof.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {aboutPageData.team.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#CBD5E1] hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#E2E8F0]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={420}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-2 bg-white border-t border-[#E2E8F0]">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-heading font-semibold text-[#0B1020] truncate">
                      {member.name}
                    </h3>
                    <p className="text-[12px] text-[#64748B] truncate">
                      {member.designation}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedPerson(member)}
                      aria-label={`Read bio for ${member.name}`}
                      className="p-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#475569] hover:text-[#2F5BFF] border border-[#E2E8F0] transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                    {member.linkedIn && (
                      <a
                        href={member.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="p-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] transition-colors"
                      >
                        <LinkedInIcon />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedPerson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPerson(null)}
            className="fixed inset-0 z-50 bg-[#04070F]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#E2E8F0] shrink-0">
                    <Image
                      src={selectedPerson.image}
                      alt={selectedPerson.name}
                      width={120}
                      height={120}
                      className="w-full h-full object-cover object-top"
                      unoptimized
                    />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-heading font-bold text-[#0B1020]">
                      {selectedPerson.name}
                    </h3>
                    <p className="text-[13.5px] font-semibold text-[#2F5BFF]">
                      {selectedPerson.designation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPerson(null)}
                  aria-label="Close profile modal"
                  className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0B1020] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="pt-5 space-y-3 text-[14.5px] leading-[1.65] text-[#4B5364]">
                {selectedPerson.longDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {selectedPerson.linkedIn && (
                <div className="pt-6 mt-6 border-t border-[#E2E8F0]">
                  <a
                    href={selectedPerson.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0A66C2] hover:underline"
                  >
                    <LinkedInIcon />
                    <span>View LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
