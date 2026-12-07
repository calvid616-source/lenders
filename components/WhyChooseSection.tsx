"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const METRICS = [
  { label: "SUCCESS RATIO", value: 100 },
  { label: "PRIVACY SAFEGUARDS", value: 100 },
  { label: "RELIABLE TRANSACTIONS", value: 100 },
];

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || filled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [filled]);

  return (
    <section
      ref={sectionRef}
      id="why-choose"
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Copy, Progress Bars */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-start gap-2 text-[#21b2bb] text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] leading-snug">
              <svg
                viewBox="0 0 20 18"
                className="w-4 h-4 shrink-0 mt-0.5 fill-current"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="11" height="10" rx="2" />
                <path d="M3 10 L3 13.5 L6.5 10 Z" />
                <rect x="8" y="5" width="11" height="10" rx="2" opacity="0.75" />
              </svg>
              <span>
                SEAMLESS FUNDING FOR BUSINESS GROWTH WITH TOP BANKING
                CONSULTANTS IN UAE
              </span>
            </div>

            <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
              Why Choose Lenders Global Consulting Services As
              <br />
              Your Banking Consultants
              <br />
              In UAE?
            </h2>

            <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
              <p>
                We are providing number of financial services like banking
                consultants, business loans, property finanace, pos loans, sme
                banking services and mortage broker service.
              </p>
              <p>
                With years of experience in the banking industry, we have a
                proven track record of helping businesses like yours achieve
                their financial objectives. Our satisfied clients speak for
                themselves, showcasing our dedication to excellence and customer
                satisfaction.
              </p>
            </div>

            {/* Progress Bars */}
            <div className="mt-8 space-y-6">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.03em] text-[#141b24] mb-2">
                    <span>{metric.label}</span>
                    <span>{metric.value}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.07)] p-[2px]">
                    <div
                      className="h-full rounded-full bg-[#21b2bb] transition-all duration-1000 ease-out"
                      style={{ width: filled ? `${metric.value}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3-Image Squircle Cluster */}
          <div className="lg:col-span-6">
            <div className="max-w-[540px] mx-auto">
              {/* Top Row: Two side-by-side rounded photos */}
              <div className="grid grid-cols-2 gap-4 items-start">
                <div className="relative aspect-[1/0.9] rounded-[34px] overflow-hidden shadow-[0_12px_30px_rgba(15,23,42,0.1)] bg-slate-100">
                  <Image
                    src="/images/reference/2222.webp"
                    alt="Banking consultation session at Lenders Global Consulting Services Inc"
                    fill
                    sizes="(max-width: 1024px) 45vw, 250px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative mt-5 aspect-[1/0.9] rounded-[34px] overflow-hidden shadow-[0_12px_30px_rgba(15,23,42,0.1)] bg-slate-100">
                  <Image
                    src="/images/reference/finance-1.webp"
                    alt="Business partners reviewing financing strategy"
                    fill
                    sizes="(max-width: 1024px) 45vw, 250px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Bottom Centered Overlapping Photo */}
              <div className="relative z-10 -mt-14 sm:-mt-16 mx-auto w-[62%] sm:w-[58%] aspect-[1/0.86] rounded-[36px] overflow-hidden shadow-[0_16px_42px_rgba(15,23,42,0.16)] bg-slate-100">
                <Image
                  src="/images/reference/Untitled-design-49.webp"
                  alt="Client consultation for UAE corporate financing"
                  fill
                  sizes="(max-width: 1024px) 60vw, 310px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
