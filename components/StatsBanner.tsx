"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const STATS: StatItem[] = [
  {
    id: "clients",
    target: 1100,
    suffix: "+",
    label: "SME CLIENTS SERVED",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-9 h-9 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 27h24" />
        <rect x="8" y="13" width="12" height="14" rx="1" />
        <path d="M11 17h6M11 20.5h6M11 24h3" />
        <circle cx="24" cy="12" r="4.5" />
        <path d="M24 9.5v2.5l1.8 1.2" />
        <rect x="21" y="19" width="7" height="8" rx="1" />
        <path d="M23 22h3M23 24.5h3" />
      </svg>
    ),
  },
  {
    id: "experience",
    target: 17,
    suffix: "+",
    label: "YEAR OF EXPERIENCE",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-9 h-9 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="16" cy="17" r="9.5" />
        <ellipse cx="16" cy="17" rx="4.5" ry="9.5" />
        <path d="M7 14h18M7 20h18" />
        <circle cx="23.5" cy="22.5" r="4.5" fill="#21b2bb" />
        <path d="M26.8 25.8L30.5 29.5" />
        <path d="M22 22.5h3M23.5 21v3" />
      </svg>
    ),
  },
  {
    id: "institutes",
    target: 13,
    suffix: "+",
    label: "FINANCIAL INSTITUTES",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-9 h-9 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.5 14.5l3.5-3.5a3.2 3.2 0 0 1 4.5 4.5l-2 2" />
        <path d="M21.5 13.5l-3.5 3.5a3.2 3.2 0 0 1-4.5-4.5l2-2" />
        <circle cx="11" cy="23.5" r="2.2" />
        <circle cx="18" cy="22.5" r="2.5" />
        <circle cx="25" cy="23.5" r="2.2" />
        <path d="M7.5 29c0-2 1.6-3.2 3.5-3.2s3.5 1.2 3.5 3.2" />
        <path d="M14 29.5c0-2.3 1.8-3.8 4-3.8s4 1.5 4 3.8" />
        <path d="M21.5 29c0-2 1.6-3.2 3.5-3.2s3.5 1.2 3.5 3.2" />
      </svg>
    ),
  },
];

export function StatsBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map((s) => s.target));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(STATS.map((s) => Math.max(1, Math.round(s.target * eased))));
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      aria-label="Lenders Global Consulting Services Inc track record"
      className="relative overflow-hidden bg-[#1e2c3d] py-16 md:py-20"
    >
      {/* Background Photo with Deep Blue-Slate Overlay */}
      <Image
        src="/images/reference/Untitled-design-68-1536x680-1.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center grayscale contrast-110 opacity-30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1d2b3c]/85 via-[#223447]/80 to-[#1a2636]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-8 items-center">
          {STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="flex items-center justify-center sm:justify-start lg:justify-center gap-5"
            >
              <div className="w-[74px] h-[74px] rounded-[4px] bg-[#21b2bb] flex items-center justify-center shrink-0 shadow-md">
                {stat.icon}
              </div>

              <div>
                <div className="text-[34px] sm:text-[38px] font-bold text-white leading-none tracking-tight">
                  {counts[idx]}
                  {stat.suffix}
                </div>
                <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.05em] text-white/90">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
