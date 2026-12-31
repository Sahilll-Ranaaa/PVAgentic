"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Download,
  RotateCcw,
} from "lucide-react";
import { financeHealthSurvey } from "@/data/selfAssessmentData";
import Contact from "@/components/sections/Contact";

export default function SelfAssessmentClient() {
  // step: 0 = intro card, 1..30 = questions, 100 = lead form, 101 = results summary
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [lead, setLead] = useState({
    name: "",
    email: "",
    companyName: "",
  });

  const { title, description, dimensions, questions } = financeHealthSurvey;
  const currentQuestion = step >= 1 && step <= questions.length ? questions[step - 1] : null;
  const progressPct =
    step >= 1 && step <= questions.length
      ? Math.round((step / questions.length) * 100)
      : step >= 100
      ? 100
      : 0;

  const handleOptionSelect = (questionId, score) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleNext = () => {
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setStep(100);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      setStep(0);
    } else if (step === 100) {
      setStep(questions.length);
    } else if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setStep(101);
  };

  const handleReset = () => {
    setAnswers({});
    setLead({ name: "", email: "", companyName: "" });
    setStep(0);
  };

  const dimensionScores = dimensions.map((dim) => {
    const dimQuestions = questions.filter((q) => q.dimension === dim);
    const maxScore = dimQuestions.length * 5;
    const score = dimQuestions.reduce((acc, q) => acc + (answers[q.id] || 0), 0);
    return {
      dimension: dim,
      score,
      maxScore,
      pct: Math.round((score / maxScore) * 100),
    };
  });

  const totalScore = dimensionScores.reduce((acc, d) => acc + d.score, 0);
  const maxTotalScore = questions.length * 5;
  const overallPct = Math.round((totalScore / maxTotalScore) * 100);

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
          <span className="text-white/90 font-medium">Self Assessment</span>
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
              Self Assessment
            </h1>
            <p className="text-[18px] sm:text-[21px] leading-[1.5] text-[#CBD5E1] max-w-[600px] font-normal m-0">
              Identify operational gaps and unlock growth potential with our
              specialized Finance Health Checkup across six core dimensions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Assessment Workspace */}
      <section className="py-16 md:py-24 bg-[#F6F6F7] border-t border-[#E5E5E5]">
        <div className="wrap">
          <AnimatePresence mode="wait">
            {/* STEP 0: Intro / Launch Card */}
            {step === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-2 space-y-5">
                  <span className="eyebrow">Self Assessment</span>
                  <h2 className="text-[30px] sm:text-[38px] font-heading font-medium tracking-tight text-[#1C1A19] leading-[1.15]">
                    Benchmark your finance function across six dimensions.
                  </h2>
                  <p className="text-[15.5px] leading-[1.65] text-[#4B5364]">
                    Evaluate where your team stands today on controls, real-time
                    visibility, repeatable processes, technology adoption,
                    talent depth, and strategic partnering.
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <div className="bg-white border border-[#E5E5E5] hover:border-[#E3A7B0] rounded-2xl p-7 sm:p-9 shadow-sm hover:shadow-[0_18px_40px_-14px_rgba(138,35,50,0.16)] transition-all">
                    <div className="w-12 h-12 rounded-xl bg-[#FDF2F4] border border-[#F2D0D5] text-[#8A2332] flex items-center justify-center mb-6">
                      <BarChart3 className="w-6 h-6" />
                    </div>

                    <h3 className="text-[24px] font-heading font-semibold text-[#1C1A19] mb-2">
                      {title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#5C5552] mb-6">
                      {description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-8 pt-5 border-t border-[#F1F1F2]">
                      {dimensions.map((dim, idx) => (
                        <div
                          key={dim}
                          className="text-[12.5px] font-medium text-[#4B5364] flex items-center gap-2"
                        >
                          <span className="text-[11px] font-bold text-[#8A2332]">
                            0{idx + 1}
                          </span>
                          <span>{dim}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[15px] px-7 py-3.5 shadow-[0_10px_28px_-6px_rgba(138,35,50,0.5)] transition-colors cursor-pointer"
                    >
                      <span>Start Assessment</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEPS 1..30: Question Flow */}
            {currentQuestion && (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-9 shadow-sm">
                  {/* Top Meta + Progress */}
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#8A2332]">
                      {currentQuestion.dimension}
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#64748B]">
                      Question {step} of {questions.length}
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-[#F1F1F2] rounded-full overflow-hidden mb-7">
                    <div
                      className="h-full bg-[#8A2332] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  {/* Question Text */}
                  <h3 className="text-[20px] sm:text-[23px] font-heading font-semibold text-[#1C1A19] leading-[1.35] mb-6 min-h-[3.8rem] flex items-center">
                    {currentQuestion.question}
                  </h3>

                  {/* 5 Likert Options */}
                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt) => {
                      const isSelected = answers[currentQuestion.id] === opt.score;
                      return (
                        <button
                          key={opt.score}
                          type="button"
                          onClick={() =>
                            handleOptionSelect(currentQuestion.id, opt.score)
                          }
                          className={`w-full px-4 py-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "border-[#8A2332] bg-[#FDF2F4] text-[#8A2332]"
                              : "border-[#E5E5E5] bg-[#FAFAFA] text-[#1C1A19] hover:border-[#D4D4D8] hover:bg-white"
                          }`}
                        >
                          <span className="font-medium text-[14.5px]">
                            {opt.text}
                          </span>
                          <span
                            className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? "border-[#8A2332] bg-[#8A2332]"
                                : "border-[#CBD5E1]"
                            }`}
                          >
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigation Footer */}
                  <div className="flex items-center justify-between gap-4 pt-6 mt-7 border-t border-[#F1F1F2]">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5C5552] hover:text-[#1C1A19] px-3 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[14.5px] px-6 py-2.5 transition-colors cursor-pointer"
                    >
                      <span>
                        {step === questions.length
                          ? "Finish"
                          : answers[currentQuestion.id]
                          ? "Next"
                          : "Skip"}
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 100: Details Form */}
            {step === 100 && (
              <motion.div
                key="lead-form"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="max-w-lg mx-auto"
              >
                <div className="bg-white border border-[#E5E5E5] rounded-2xl p-7 sm:p-9 shadow-sm">
                  <div className="text-center mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A2332] block mb-2">
                      Assessment Complete
                    </span>
                    <h2 className="text-[24px] sm:text-[26px] font-heading font-semibold text-[#1C1A19] mb-2">
                      You&apos;re almost there!
                    </h2>
                    <p className="text-[14px] text-[#5C5552] leading-relaxed">
                      Fill in your details to view your finance health summary
                      and request your detailed report.
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={lead.name}
                        onChange={(e) =>
                          setLead({ ...lead, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14.5px] text-[#1C1A19] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={lead.email}
                        onChange={(e) =>
                          setLead({ ...lead, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14.5px] text-[#1C1A19] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={lead.companyName}
                        onChange={(e) =>
                          setLead({ ...lead, companyName: e.target.value })
                        }
                        placeholder="Enter your company name"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5] focus:bg-white focus:border-[#8A2332] text-[14.5px] text-[#1C1A19] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="flex items-center gap-3 pt-3">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5C5552] hover:text-[#1C1A19] px-4 h-11 rounded-xl border border-[#E5E5E5] hover:bg-[#F6F6F7] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[14.5px] shadow-[0_10px_28px_-6px_rgba(138,35,50,0.5)] transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Get Detailed Report</span>
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* STEP 101: Summary / Thank You */}
            {step === 101 && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white border border-[#E5E5E5] rounded-2xl p-7 sm:p-10 shadow-sm">
                  <div className="text-center pb-7 mb-7 border-b border-[#F1F1F2]">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-[26px] sm:text-[30px] font-heading font-semibold text-[#1C1A19] mb-2">
                      Thank you, {lead.name || "Partner"}!
                    </h2>
                    <p className="text-[14.5px] text-[#5C5552] max-w-md mx-auto">
                      Your responses for{" "}
                      <strong className="text-[#1C1A19]">
                        {lead.companyName || "your organization"}
                      </strong>{" "}
                      have been captured. Here is your preliminary Finance Health
                      Checkup score across all 6 dimensions.
                    </p>

                    <div className="mt-6 inline-flex items-baseline gap-2 bg-[#FDF2F4] border border-[#F2D0D5] px-6 py-3 rounded-2xl">
                      <span className="text-[36px] font-heading font-bold text-[#8A2332] leading-none">
                        {totalScore}
                      </span>
                      <span className="text-[15px] font-semibold text-[#5C5552]">
                        / {maxTotalScore} ({overallPct}%)
                      </span>
                    </div>
                  </div>

                  {/* 6 Dimension Score Bars */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    {dimensionScores.map((item) => (
                      <div
                        key={item.dimension}
                        className="p-4 rounded-xl bg-[#F6F6F7] border border-[#E5E5E5]"
                      >
                        <div className="flex items-center justify-between text-[13.5px] font-semibold text-[#1C1A19] mb-2">
                          <span>{item.dimension}</span>
                          <span className="text-[#8A2332]">
                            {item.score} / {item.maxScore}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#E5E5E5]">
                          <div
                            className="h-full bg-[#8A2332] rounded-full transition-all duration-500"
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A2332] hover:bg-[#A1293B] text-white font-semibold text-[14.5px] px-7 py-3 transition-colors"
                    >
                      <span>Discuss Your Assessment</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] hover:border-[#1C1A19] text-[#1C1A19] font-semibold text-[14.5px] px-6 py-3 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Retake Assessment</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Contact />
    </main>
  );
}
