"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_FAQ_ITEMS: FaqItem[] = [
  {
    id: "services",
    question: "What services do Lenders Global Consulting Services Inc offer in UAE?",
    answer:
      "As leading banking consultants in UAE, Lenders Global Consulting Services Inc offers a range of services designed to enhance your financial stability and growth. These include personalized business loans, strategic advice for business account opening, comprehensive POS loan programs, and flexible property-backed financing options.",
  },
  {
    id: "open-account",
    question:
      "How can I open a business bank account with Lenders Global Consulting Services Inc Company?",
    answer:
      "You can get started by contacting our consultants via phone, WhatsApp, or our contact form. We assess your company profile, prepare and verify your compliance documents, match you with the right UAE bank, and guide your application through to account activation.",
  },
  {
    id: "documents",
    question: "What documents are required to open a business bank account?",
    answer:
      "Typical requirements include your valid UAE Trade License, Memorandum and Articles of Association (MOA/AOA), Certificate of Incorporation, passport, visa, and Emirates ID copies for shareholders and signatories, along with recent company or personal bank statements and office lease (Ejari).",
  },
  {
    id: "benefits",
    question:
      "What are the benefits of choosing Lenders Global Consulting Services Inc as my banking consultants in UAE?",
    answer:
      "With over 17 years of UAE banking experience and partnerships across 13+ financial institutions, Lenders Global Consulting Services Inc streamlines complex compliance steps, secures competitive terms tailored to your business, and saves you valuable time from application to approval.",
  },
  {
    id: "loan-process",
    question: "How does the loan process work at Lenders Global Consulting Services Inc?",
    answer:
      "Our four-stage process covers initial eligibility review and application submission, thorough documentation and credit verification, financial assessment across partner lenders, and final approval with fast facility setup.",
  },
  {
    id: "multiple-services",
    question:
      "Can I apply for multiple financial services simultaneously at Lenders Global Consulting Services Inc?",
    answer:
      "Yes. Many SME and corporate clients combine services—such as opening a business bank account alongside applying for an SME working-capital loan, POS financing, or property-backed funding—coordinated by a single dedicated consultant.",
  },
  {
    id: "pos-loan",
    question: "How can I apply for a POS loan?",
    answer:
      "If your business processes regular credit or debit card transactions through POS terminals, reach out to our team with your trade license and recent POS merchant settlement statements. We structure flexible POS financing aligned with your monthly card turnover.",
  },
];

interface FaqSectionProps {
  eyebrow?: string;
  items?: FaqItem[];
}

export function FaqSection({
  eyebrow = "Lenders Global Consulting Services Inc - YOUR TRUSTED PARTNER IN BUSINESS BANKING",
  items = DEFAULT_FAQ_ITEMS,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="faq" className="relative bg-white overflow-hidden">
      {/* Right-side Deep Midnight Navy Backdrop (73% width on desktop, full width on mobile) */}
      <div
        className="absolute inset-0 lg:left-[26%] bg-[#071a38]"
        aria-hidden="true"
      >
        {/* Subtle Glowing Cyan Hexagonal Network Decoration */}
        <svg
          viewBox="0 0 900 720"
          className="absolute inset-0 w-full h-full opacity-25"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="faqHexGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#21b2bb" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0e4a8c" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g stroke="url(#faqHexGlow)" strokeWidth="1.5">
            <polygon points="620,60 720,115 720,230 620,285 520,230 520,115" />
            <polygon points="750,240 850,295 850,410 750,465 650,410 650,295" />
            <polygon points="560,420 660,475 660,590 560,645 460,590 460,475" />
            <path d="M360 540 L520 630 L780 630" />
            <path d="M520 230 L650 295" />
            <path d="M460 475 L360 410" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Main Photo + Futuristic Digital Banking Inset Card */}
          <div className="lg:col-span-5">
            <div className="relative max-w-[460px] mx-auto lg:mx-0 pb-10">
              {/* Main Consulting Photo */}
              <div className="relative w-[92%] aspect-[4/4.3] overflow-hidden bg-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                <Image
                  src="/images/reference/Untitled-design-49.webp"
                  alt="Lenders Global Consulting Services Inc banking consultants reviewing client files"
                  fill
                  sizes="(max-width: 1024px) 88vw, 420px"
                  className="object-cover object-center"
                />
              </div>

              {/* Overlapping Digital Banking Screen Inset Card */}
              <div className="relative z-10 ml-auto -mt-24 sm:-mt-28 w-[58%] aspect-[16/10.5] bg-gradient-to-br from-[#073a82] via-[#0e5db8] to-[#082d66] border-4 border-white shadow-[0_18px_42px_rgba(0,0,0,0.35)] p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
                {/* Glow backdrop */}
                <div
                  className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-cyan-400/25 blur-xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between">
                  {/* Bank icon */}
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-9 rounded-full border border-cyan-300/60 bg-white/10 flex items-center justify-center text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M3 10l9-5 9 5H3z" />
                        <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18" />
                      </svg>
                    </div>
                    <span className="mt-1 text-[8px] font-semibold tracking-wider text-cyan-200 uppercase">
                      BANKING SERVICES
                    </span>
                  </div>

                  {/* Connected nodes + START pill */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-white/15 border border-cyan-300/40 text-[9px] font-semibold text-white">
                      100%
                    </span>
                    <div className="w-11 h-11 rounded-full border-2 border-cyan-300/70 bg-cyan-400/20 flex items-center justify-center shadow-[0_0_16px_rgba(34,211,238,0.45)]">
                      <span className="text-[9px] font-bold tracking-wider text-white">
                        START
                      </span>
                    </div>
                  </div>
                </div>

                {/* Connecting progress line */}
                <div className="relative z-10 flex items-center gap-1.5 pt-1">
                  <span className="h-1 flex-1 rounded-full bg-cyan-300/35 overflow-hidden">
                    <span className="block h-full w-3/4 bg-cyan-300 rounded-full" />
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, White Accordion List */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-start gap-2 text-white text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em]">
              <svg
                viewBox="0 0 20 18"
                className="w-4 h-4 shrink-0 mt-0.5 fill-current text-white"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="11" height="10" rx="2" />
                <path d="M3 10 L3 13.5 L6.5 10 Z" />
                <rect x="8" y="5" width="11" height="10" rx="2" opacity="0.75" />
              </svg>
              <span>{eyebrow}</span>
            </div>

            <h2 className="mt-3 text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-white uppercase tracking-[0.01em] leading-[1.15]">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            {/* Accordion Stack */}
            <div className="mt-7 space-y-3.5">
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-[4px] shadow-[0_6px_22px_rgba(0,0,0,0.18)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-[14.5px] sm:text-[15.5px] font-semibold text-[#141b24] hover:text-[#21b2bb] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <svg
                        viewBox="0 0 20 14"
                        className={`w-4 h-4 shrink-0 text-[#141b24] transition-transform duration-200 ${
                          isOpen ? "rotate-90 text-[#21b2bb]" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M1 7h17" />
                        <path d="M12 1l6 6-6 6" />
                      </svg>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5">
                        <div className="border-t border-slate-100 pt-3.5 text-[14px] leading-[1.72] text-[#5b6573]">
                          {item.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
