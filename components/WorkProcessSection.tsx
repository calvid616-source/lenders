"use client";

import React, { useEffect, useState } from "react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  staggeredDown?: boolean;
  icon: React.ReactNode;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Application Submission",
    description:
      "Start by submitting a comprehensive application online to detail your financing requirements and confirm eligibility based on income.",
    staggeredDown: false,
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="6" width="16" height="22" rx="1.5" />
        <circle cx="14" cy="12" r="2" />
        <path d="M11.5 16.5c0-1.3 1.1-2.2 2.5-2.2s2.5.9 2.5 2.2" />
        <path d="M18.5 11.5h4M18.5 15h4M12 20h10M12 23.5h7" />
        <circle cx="11" cy="24" r="3.5" fill="white" />
        <circle cx="11" cy="24" r="1.5" />
        <path d="M27 11l2.5 2.5-6.5 6.5-3 .5.5-3 6.5-6.5z" fill="white" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Verification and Documentation",
    description:
      "Our experts conduct thorough credit checks and require documentation to maintain accuracy.",
    staggeredDown: true,
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="16" height="20" rx="1.5" />
        <path d="M12 6v4M16 6v4M20 6v4" />
        <path d="M11.5 14h5M11.5 18h5M11.5 22h4" />
        <circle cx="23.5" cy="19.5" r="4.5" fill="white" />
        <path d="M26.8 22.8L30 26" strokeWidth="1.8" />
        <circle cx="23.5" cy="19.5" r="1.5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Assessment and Decision Making",
    description:
      "We evaluate factors like income stability and credit history to decide on your application's approval.",
    staggeredDown: false,
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="13.5" cy="12" r="3.2" />
        <path d="M8 24c0-3 2.4-5 5.5-5s5.5 2 5.5 5v2H8v-2z" />
        <path d="M21 10h7M21 15h7M21 20h7" />
        <circle cx="28" cy="10" r="1.3" fill="currentColor" />
        <circle cx="28" cy="15" r="1.3" fill="currentColor" />
        <circle cx="28" cy="20" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Account Number Generation",
    description:
      "Once approved, we streamline the process by generating a unique account number for each client.",
    staggeredDown: true,
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="13" y="9" width="14" height="19" rx="1.5" />
        <path d="M16 13h8M16 16.5h8M16 20h3M21 20h3M18.5 28v-4h3v4" />
        <path
          d="M11 16c2 0 3.5 1.5 3.5 4s-1.5 5-3.5 5-3.5-2.5-3.5-5 1.5-4 3.5-4z"
          fill="white"
        />
        <path d="M9.8 16l-.7-2h3.8l-.7 2" />
        <path d="M11 19.2v3" />
      </svg>
    ),
  },
];

function CurvedStepArrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 72 34"
      className={`hidden lg:block w-16 xl:w-20 h-8 text-[#d7dfea] pointer-events-none ${
        flip ? "-scale-y-100" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 22C22 5 46 5 64 20" />
      <path d="M56 21l9-1-2-9" />
    </svg>
  );
}

export function WorkProcessSection() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = React.useRef<number | null>(null);

  // Mobile auto-advances smoothly left-to-right across the 4 steps
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % STEPS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) > 40) {
        setMobileIndex((prev) =>
          delta > 0
            ? (prev + 1) % STEPS.length
            : (prev - 1 + STEPS.length) % STEPS.length
        );
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section
      id="work-process"
      className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] py-16 md:py-24"
    >
      {/* Subtle Geometric Background Pattern */}
      <svg
        viewBox="0 0 1200 420"
        className="pointer-events-none absolute inset-0 w-full h-full text-[#e4ecf5] opacity-60"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.2">
          <polygon points="180,260 260,215 340,260 340,350 260,395 180,350" />
          <polygon points="520,240 600,195 680,240 680,330 600,375 520,330" />
          <polygon points="880,270 960,225 1040,270 1040,360 960,405 880,360" />
        </g>
      </svg>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[720px] mx-auto">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#21b2bb]">
            WORK PROCESS
          </p>
          <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
            Four-Step Business Account Opening
          </h2>
        </div>

        {/* Mobile Horizontal Sliding Track (left-to-right carousel with rotated striped diamond badge) */}
        <div
          className="lg:hidden mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
            >
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="w-full shrink-0 flex flex-col items-center text-center px-3 py-4"
                >
                  {/* Rotated Striped Teal Diamond Frame matching mobile screenshot */}
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <div
                      className="absolute inset-0 rounded-[28px] rotate-45 p-[5px]"
                      style={{
                        background:
                          "repeating-linear-gradient(135deg, #21b2bb 0px, #21b2bb 5px, transparent 5px, transparent 10px)",
                      }}
                      aria-hidden="true"
                    >
                      <div className="w-full h-full rounded-[24px] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]" />
                    </div>
                    <div className="relative z-10 flex items-center justify-center">
                      {step.icon}
                    </div>
                    <span className="absolute -top-1 right-1 z-20 w-7 h-7 rounded-full bg-[#21b2bb] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-[19px] font-bold text-[#141b24] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5b6573] max-w-[310px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                aria-label={`Show step ${step.number}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === mobileIndex ? "w-6 bg-[#21b2bb]" : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Four Steps Row with Stagger & Curved Arrows */}
        <div className="hidden lg:grid relative mt-16 grid-cols-4 gap-6 items-start">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className={`relative flex flex-col items-center text-center ${
                step.staggeredDown ? "mt-12" : ""
              }`}
            >
              {index < STEPS.length - 1 && (
                <div
                  className={`absolute z-10 -right-11 xl:-right-12 ${
                    step.staggeredDown ? "top-3" : "top-9"
                  }`}
                >
                  <CurvedStepArrow flip={Boolean(step.staggeredDown)} />
                </div>
              )}

              <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-[0_14px_38px_rgba(15,23,42,0.08)] ring-[14px] ring-white/55">
                {step.icon}
                <span className="absolute -top-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#21b2bb] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-7 text-[18px] font-bold text-[#141b24] leading-snug max-w-[220px]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5b6573] max-w-[260px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
