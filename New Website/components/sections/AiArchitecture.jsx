"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const nodes = [
  {
    id: "ocr",
    name: "Neural AI OCR",
    sub: "99%+ Precision",
    cx: 154,
    cy: 84,
  },
  {
    id: "match",
    name: "3-Way Match",
    sub: "Sub-second PO-GRN",
    cx: 207,
    cy: 161,
  },
  {
    id: "risk",
    name: "Risk & Fraud Guard",
    sub: "Dynamic Anomaly Scoring",
    cx: 207,
    cy: 259,
  },
  {
    id: "copilot",
    name: "AI Co-Pilot",
    sub: "Natural Language Queries",
    cx: 154,
    cy: 336,
  },
];

export default function AiArchitecture() {
  const [activeAi, setActiveAi] = useState("match"); // matches default view in design
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  const activeNode = nodes.find((n) => n.id === activeAi) || nodes[0];

  // Auto-advance through the 4 AI engines every 6s when not hovered
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setInterval(() => {
      setActiveAi((prev) => {
        const curIdx = nodes.findIndex((n) => n.id === prev);
        const nextIdx = (curIdx + 1) % nodes.length;
        return nodes[nextIdx].id;
      });
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered]);

  return (
    <section
      id="ai-intelligence"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-20 md:py-28 bg-[#FFFFFF] border-t border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="wrap">
        {/* Section Header */}
        <motion.div
          className="ai-hd"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="ai-eyebrow-pill">
            <span className="ai-spark-dot"></span> Built-in AI Intelligence
          </span>
          <h2>Autonomous AI that audits, matches &amp; protects in real time.</h2>
          <p>
            Hover over any AI core along the semi-circle dial to preview neural
            OCR extraction, automated 3-way matching, fraud prevention, and
            conversational querying.
          </p>
        </motion.div>

        {/* Cockpit Grid */}
        <div className="ai-cockpit">
          {/* Left: Interactive Semi-Circle Dial */}
          <div className="ai-dial-col">
            <div className="ai-dial-wrapper" id="aiDialWrapper">
              {/* SVG Orbit Guides & Laser */}
              <svg className="ai-dial-svg" viewBox="0 0 400 420">
                <defs>
                  <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2F5BFF" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#2F5BFF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.3" />
                  </linearGradient>
                  <filter id="dialGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Concentric Orbit Guides */}
                <circle
                  cx="55"
                  cy="210"
                  r="160"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="55"
                  cy="210"
                  r="115"
                  fill="none"
                  stroke="#EEF2F6"
                  strokeWidth="1"
                />
                <circle
                  cx="55"
                  cy="210"
                  r="70"
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="1"
                />

                {/* The Glowing Semi-Circle Arc */}
                <path
                  d="M 123 65 A 160 160 0 0 1 123 355"
                  fill="none"
                  stroke="url(#arcGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Dynamic Laser Needle Ray with Spring Motion */}
                <motion.line
                  id="dialLaser"
                  className="dial-laser"
                  x1="55"
                  y1="210"
                  animate={{
                    x2: activeNode.cx,
                    y2: activeNode.cy,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  stroke="#2F5BFF"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
                <motion.circle
                  id="dialLaserHead"
                  animate={{
                    cx: activeNode.cx,
                    cy: activeNode.cy,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  r="5"
                  fill="#2F5BFF"
                  filter="url(#dialGlow)"
                />
                <motion.circle
                  id="dialLaserPulse"
                  animate={{
                    cx: activeNode.cx,
                    cy: activeNode.cy,
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 0.2, 0.6],
                  }}
                  transition={{
                    cx: { type: "spring", stiffness: 220, damping: 26 },
                    cy: { type: "spring", stiffness: 220, damping: 26 },
                    scale: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                    opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                  }}
                  r="9"
                  fill="none"
                  stroke="#2F5BFF"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Center AI Core Hub with Pulsing Rings */}
              <div className="ai-core-hub">
                <motion.div
                  className="ai-core-ring r1"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.75, 0.35] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                />
                <motion.div
                  className="ai-core-ring r2"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
                />
                <div className="ai-core-center">
                  <motion.svg
                    className="w-[18px] h-[18px] fill-[#2F5BFF] text-[#2F5BFF]"
                    viewBox="0 0 24 24"
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  >
                    <path d="M12 2l2.4 7.2L21.6 12l-7.2 2.8L12 22l-2.4-7.2L2.4 12l7.2-2.8L12 2z" />
                  </motion.svg>
                  <span>AI CORE</span>
                </div>
              </div>

              {/* Node 1: OCR */}
              <button
                type="button"
                className={`ai-arc-node ${activeAi === "ocr" ? "active" : ""}`}
                style={{ left: "154px", top: "84px" }}
                onClick={() => setActiveAi("ocr")}
                onMouseEnter={() => setActiveAi("ocr")}
                aria-label="Neural AI OCR"
                role="tab"
                aria-selected={activeAi === "ocr"}
              >
                <div className="ai-arc-bullet">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 7V4h3M17 4h3v3M4 17v3h3M17 20h3v-3" />
                    <rect x="8" y="7" width="8" height="10" rx="1.5" />
                    <line x1="10" y1="11" x2="14" y2="11" />
                    <line x1="10" y1="14" x2="14" y2="14" />
                  </svg>
                </div>
                <div className="ai-arc-text">
                  <strong>Neural AI OCR</strong>
                  <span>99%+ Precision</span>
                </div>
              </button>

              {/* Node 2: 3-Way Match */}
              <button
                type="button"
                className={`ai-arc-node ${activeAi === "match" ? "active" : ""}`}
                style={{ left: "207px", top: "161px" }}
                onClick={() => setActiveAi("match")}
                onMouseEnter={() => setActiveAi("match")}
                aria-label="Automated 3-Way Match"
                role="tab"
                aria-selected={activeAi === "match"}
              >
                <div className="ai-arc-bullet">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <div className="ai-arc-text">
                  <strong>3-Way Match</strong>
                  <span>Sub-second PO-GRN</span>
                </div>
              </button>

              {/* Node 3: Risk & Fraud Guard */}
              <button
                type="button"
                className={`ai-arc-node ${activeAi === "risk" ? "active" : ""}`}
                style={{ left: "207px", top: "259px" }}
                onClick={() => setActiveAi("risk")}
                onMouseEnter={() => setActiveAi("risk")}
                aria-label="Risk & Anomaly Guard"
                role="tab"
                aria-selected={activeAi === "risk"}
              >
                <div className="ai-arc-bullet">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div className="ai-arc-text">
                  <strong>Risk &amp; Fraud Guard</strong>
                  <span>Dynamic Anomaly Scoring</span>
                </div>
              </button>

              {/* Node 4: AI Co-Pilot */}
              <button
                type="button"
                className={`ai-arc-node ${activeAi === "copilot" ? "active" : ""}`}
                style={{ left: "154px", top: "336px" }}
                onClick={() => setActiveAi("copilot")}
                onMouseEnter={() => setActiveAi("copilot")}
                aria-label="AI Procurement Co-Pilot"
                role="tab"
                aria-selected={activeAi === "copilot"}
              >
                <div className="ai-arc-bullet">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <line x1="8" y1="10" x2="16" y2="10" />
                    <line x1="8" y1="14" x2="13" y2="14" />
                  </svg>
                </div>
                <div className="ai-arc-text">
                  <strong>AI Co-Pilot</strong>
                  <span>Natural Language Queries</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Concise Description & Animated Visual Card */}
          <div className="ai-stage-col">
            <div className="ai-stage">
              <AnimatePresence mode="wait">
                {/* 1. Neural AI OCR */}
                {activeAi === "ocr" && (
                  <motion.div
                    key="ocr"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="ai-panel active"
                    id="aipanel-ocr"
                    role="tabpanel"
                  >
                    <div className="ai-info">
                      <span className="ai-metric-pill">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                        99.2% Line-Item Accuracy
                      </span>
                      <h3>Neural OCR that reads complex invoices in sub-seconds.</h3>
                      <p className="ai-desc">
                        Eliminates manual keying. Deep learning document models parse
                        PDFs, mobile scans, and skewed receipts — extracting line
                        items, GSTIN, PAN, and IFSC with zero errors.
                      </p>
                      <div className="ai-checklist">
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Multi-page PDF, photo &amp; mobile receipt parsing
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Multi-slab GST (CGST/SGST/IGST) &amp; TDS auto-check
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Automatic skew and low-resolution noise correction
                        </div>
                      </div>
                    </div>

                    <div className="ai-canvas">
                      <div className="ocr-doc">
                        <motion.div
                          className="ocr-beam"
                          animate={{ top: ["0%", "95%", "0%"] }}
                          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
                        />
                        <div className="ocr-badge-float">
                          <span className="pulse-dot"></span> SCANNING · 99.8%
                        </div>
                        <div style={{ fontSize: "10px", fontWeight: "700", color: "#64748B", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: "8px" }}>
                          TAX INVOICE · APEX SOLUTIONS
                        </div>
                        <div className="ocr-chip valid">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "12px", height: "12px" }}>
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Vendor: Apex Solutions Pvt Ltd
                        </div>
                        <div className="ocr-chip blue">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "12px", height: "12px" }}>
                            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                          </svg>
                          GSTIN: 07AAACA1234M1Z2 (Active)
                        </div>
                        <div className="ocr-line" style={{ width: "90%" }}></div>
                        <div className="ocr-line" style={{ width: "75%" }}></div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", paddingTop: "8px", borderTop: "1px dashed #E2E8F0" }}>
                          <span style={{ fontSize: "11px", color: "#64748B" }}>Line Items: 14 Extracted</span>
                          <span style={{ fontSize: "13.5px", fontWeight: "700", color: "#0B1020" }}>₹3,84,200.00</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. 3-Way Match (as in Image 1) */}
                {activeAi === "match" && (
                  <motion.div
                    key="match"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="ai-panel active"
                    id="aipanel-match"
                    role="tabpanel"
                  >
                    <div className="ai-info">
                      <span className="ai-metric-pill">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                        Sub-Second Triangulation
                      </span>
                      <h3>Automated 3-way match before POs turn into payouts.</h3>
                      <p className="ai-desc">
                        Continuous algorithmic correlation across POs, Goods Receipts
                        (GRN), and Invoices. Identifies rate creep, quantity variances,
                        and automatically deducts unsettled advance payments.
                      </p>
                      <div className="ai-checklist">
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Line-by-line rate, quantity &amp; tax code reconciliation
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Automated deduction of supplier advances with audit log
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Exception routing only when tolerances are breached
                        </div>
                      </div>
                    </div>

                    <div className="ai-canvas">
                      <div className="tri-wrapper">
                        <div className="tri-node-row">
                          <motion.div
                            className="tri-node"
                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                          >
                            <div className="tri-node-title">Purchase Order</div>
                            <div className="tri-node-val">PO #8841 · 100 Qty</div>
                          </motion.div>
                          <motion.div
                            className="tri-node"
                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                          >
                            <div className="tri-node-title">Goods Receipt</div>
                            <div className="tri-node-val">GRN #4012 · 100 Recd</div>
                          </motion.div>
                        </div>
                        <motion.div
                          className="tri-core"
                          animate={{
                            scale: [1, 1.1, 1],
                            boxShadow: [
                              "0 0 0 0 rgba(47,91,255,0.4)",
                              "0 0 0 10px rgba(47,91,255,0)",
                              "0 0 0 0 rgba(47,91,255,0.4)",
                            ],
                          }}
                          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2l2.4 7.2L21.6 12l-7.2 2.8L12 22l-2.4-7.2L2.4 12l7.2-2.8L12 2z" />
                          </svg>
                        </motion.div>
                        <motion.div
                          className="tri-node"
                          style={{ width: "100%" }}
                          whileHover={{ y: -3, transition: { duration: 0.2 } }}
                        >
                          <div className="tri-node-title">Supplier Tax Invoice</div>
                          <div className="tri-node-val">INV-9921 · ₹3,84,200 (Matches PO Rates 100%)</div>
                        </motion.div>
                        <div className="tri-match-pill">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: "13px", height: "13px" }}>
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          MATCH VERIFIED · ADVANCE OFFSET APPLIED
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. Risk & Fraud Guard (as in Image 2) */}
                {activeAi === "risk" && (
                  <motion.div
                    key="risk"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="ai-panel active"
                    id="aipanel-risk"
                    role="tabpanel"
                  >
                    <div className="ai-info">
                      <span className="ai-metric-pill" style={{ color: "#DC2626", background: "#FEE2E2" }}>
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        Proactive Fraud Guard
                      </span>
                      <h3>Dynamic vendor risk scoring that catches fraud pre-audit.</h3>
                      <p className="ai-desc">
                        Continuous background surveillance across your vendor master.
                        Flags duplicate invoices, shared bank accounts between entities,
                        and unverified MSME claims before payment leaves.
                      </p>
                      <div className="ai-checklist">
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Duplicate invoice &amp; reference number cross-check
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Cross-entity bank account match &amp; conflict alert
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Live MSME Udyam status &amp; statutory 45-day tracking
                        </div>
                      </div>
                    </div>

                    <div className="ai-canvas">
                      <div className="radar-box">
                        <div className="radar-circle c1"></div>
                        <div className="radar-circle c2"></div>
                        <div className="radar-circle c3"></div>
                        <motion.div
                          className="radar-sweep"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                        />
                        <div style={{ zIndex: 2, textAlign: "center" }}>
                          <div style={{ fontSize: "24px", fontWeight: "700", color: "#0B1020", letterSpacing: "-.03em" }}>
                            96<span style={{ fontSize: "14px", color: "#059669" }}>/100</span>
                          </div>
                          <div style={{ fontSize: "10px", fontWeight: "700", color: "#059669", letterSpacing: ".05em", textTransform: "uppercase" }}>
                            LOW RISK SCORE
                          </div>
                        </div>
                      </div>
                      <motion.div
                        className="radar-alert-card"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                      >
                        <strong>⚠️ AI Alert:</strong> Vendor 'Om Global' shares bank details with 'Om Enterprise' — flagged duplicate entity.
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {/* 4. AI Co-Pilot */}
                {activeAi === "copilot" && (
                  <motion.div
                    key="copilot"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="ai-panel active"
                    id="aipanel-copilot"
                    role="tabpanel"
                  >
                    <div className="ai-info">
                      <span className="ai-metric-pill">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                        Conversational Intelligence
                      </span>
                      <h3>Ask questions. Get instant answers from your live ERP data.</h3>
                      <p className="ai-desc">
                        Skip waiting for finance reports. Query vendor status,
                        pending non-PO approvals, and cash outflow trends in plain
                        English with immediate natural language answers.
                      </p>
                      <div className="ai-checklist">
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Query pending non-PO approvals &amp; aging invoices naturally
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Instant cash flow &amp; unsettled vendor advance breakdown
                        </div>
                        <div className="ai-check-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Role-gated answers aligned with enterprise ERP data
                        </div>
                      </div>
                    </div>

                    <div className="ai-canvas">
                      <div className="ai-chat-win">
                        <div className="ai-chat-head">
                          <span>✨ PAY-ALLY AI ASSISTANT</span>
                          <span style={{ color: "#10B981", display: "flex", alignItems: "center", gap: "4px" }}>
                            <span className="pulse-dot"></span> LIVE
                          </span>
                        </div>
                        <motion.div
                          className="ai-chat-bubble user"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          List all pending Non-PO invoices above ₹10,000.
                        </motion.div>
                        <motion.div
                          className="ai-chat-bubble bot"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15, duration: 0.3 }}
                        >
                          Found <strong>6 pending non-PO invoices</strong> above ₹10,000, totaling <strong>₹3,84,200</strong>.
                          <div className="ai-chat-stat">
                            • Largest: ₹1,42,000 (Apex Corp) — Overdue by 2d<br />
                            • 2 invoices pending VP Finance approval
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Integrated Cockpit Footer */}
              <div className="ai-stage-footer">
                <div className="ai-stat-chip">
                  <span>⚡</span> 99.2% Line-Item Accuracy
                </div>
                <div className="ai-stat-chip">
                  <span>⏱️</span> &lt; 2.5s Triangulation Speed
                </div>
                <div className="ai-stat-chip">
                  <span>🛡️</span> 100% Audit-Ready Compliance
                </div>
                <div className="ai-stat-chip">
                  <span>🔒</span> Zero Duplicate Payments
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
