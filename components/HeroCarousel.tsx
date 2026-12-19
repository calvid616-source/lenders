"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface HeroSlide {
  id: number;
  /** Path inside /public */
  image: string;
  alt: string;
  badge: string;
  title: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/reference/Untitled-1-_1_.webp",
    alt: "Lenders Global Consulting Services Inc consultants advising corporate clients in Dubai",
    badge: "SMEs and Corporates",
    title: "Expert banking consultants in UAE",
    primaryCta: { label: "ABOUT US", href: "/business-account-opening" },
    secondaryCta: { label: "READ MORE", href: "#services" },
  },
  {
    id: 2,
    image: "/images/reference/Untitled-1-2.webp",
    alt: "Business banking advisors reviewing financial reports with clients",
    badge: "SMEs and Corporates",
    title: "Expert Guidance for Your Business Banking Requirements",
    primaryCta: { label: "ABOUT US", href: "/business-account-opening" },
    secondaryCta: { label: "READ MORE", href: "#services" },
  },
  {
    id: 3,
    image: "/images/reference/Untitled-design-68-1536x680-1.webp",
    alt: "Senior banking consultant meeting executives in Dubai boardroom",
    badge: "SMEs and Corporates",
    title: "Tailored Financing Solutions for Growing Businesses",
    primaryCta: { label: "ABOUT US", href: "/business-account-opening" },
    secondaryCta: { label: "READ MORE", href: "#services" },
  },
  {
    id: 4,
    image: "/images/reference/Untitled-1-2.webp",
    alt: "Financial advisors helping borrowers secure funding",
    badge: "Borrowing Solutions",
    title: "Experts in helping borrowers secure funds from lenders at lower interest rates",
    primaryCta: { label: "ABOUT US", href: "/business-account-opening" },
    secondaryCta: { label: "READ MORE", href: "#services" },
  },
];

const AUTOPLAY_INTERVAL_MS = 5000;

function ArrowRightIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 14"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 7h17" />
      <path d="M12 1l6 6-6 6" />
    </svg>
  );
}

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured business banking solutions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[380px] sm:h-[440px] md:h-[520px] lg:h-[580px] xl:h-[620px] overflow-hidden bg-slate-900 select-none"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Mobile Dark Overlay for Contrast */}
      <div
        className="md:hidden absolute inset-0 bg-slate-900/45 z-[1]"
        aria-hidden="true"
      />

      {/* Desktop Diagonal Dark Overlay */}
      <div
        className="hidden md:block absolute inset-0 bg-[#0d1721]/55 z-[1]"
        style={{ clipPath: "polygon(0 0, 77% 0, 48% 100%, 0 100%)" }}
        aria-hidden="true"
      />

      {/* Top-Left Translucent Teal Diagonal Wedge (Mobile & Desktop) */}
      <div
        className="absolute inset-0 bg-[#21b2bb]/60 z-[2]"
        style={{ clipPath: "polygon(0 0, 36% 0, 0 58%)" }}
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute inset-0 bg-[#21b2bb]/30 z-[2]"
        style={{ clipPath: "polygon(0 0, 28% 0, 0 46%)" }}
        aria-hidden="true"
      />

      {/* Desktop Bottom-Left Teal Trapezoid with Watermark Typography */}
      <div
        className="hidden md:flex absolute left-0 bottom-0 z-[3] w-[260px] lg:w-[325px] xl:w-[360px] h-[190px] lg:h-[225px] bg-[#21b2bb]/85 flex-col justify-end pl-5 lg:pl-7 pr-8 pb-5 pt-7"
        style={{ clipPath: "polygon(0 0, 86% 12%, 100% 100%, 0 100%)" }}
        aria-hidden="true"
      >
        <p className="text-white/95 font-light uppercase tracking-[0.03em] leading-[1.08] text-[22px] lg:text-[28px] xl:text-[31px]">
          Business
          <br />
          Banking
          <br />
          Made Easy
          <br />
          With Lenders Global Consulting Services
        </p>
      </div>

      {/* Foreground Copy & CTA Buttons */}
      <div className="relative z-10 h-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="w-full flex flex-col items-center text-center md:items-start md:text-left md:pl-[14%] lg:pl-[15%]">
          {/* Badge */}
          <span className="hidden md:inline-block border border-white/70 bg-black/15 backdrop-blur-[1px] rounded-[3px] px-3.5 py-1 text-[12.5px] font-medium text-white mb-4">
            {currentSlide.badge}
          </span>

          {/* Headline */}
          <h1
            key={currentSlide.id}
            className="text-[25px] sm:text-[32px] md:text-[38px] lg:text-[43px] font-bold text-white leading-[1.22] tracking-[-0.01em] max-w-[660px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
          >
            {currentSlide.title}
          </h1>

          {/* Action Buttons */}
          <div className="mt-6 md:mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
            <Link
              href={currentSlide.primaryCta.href}
              className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.06em] px-6 py-3.5 rounded-[4px] transition-colors shadow-md"
            >
              <span>{currentSlide.primaryCta.label}</span>
              <ArrowRightIcon />
            </Link>

            <Link
              href={currentSlide.secondaryCta.href}
              className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-[#21b2bb] text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.06em] px-6 py-3.5 rounded-[4px] transition-colors shadow-md"
            >
              <span>{currentSlide.secondaryCta.label}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Previous / Next Arrow Controls (visible on hover/focus on desktop) */}
      <button
        type="button"
        onClick={goToPrevious}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-[#21b2bb] text-white items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-[#21b2bb] text-white items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Slide Indicator Dots */}
      <div
        className="absolute bottom-4 right-5 md:bottom-6 md:right-8 z-20 flex items-center gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-7 bg-[#21b2bb]"
                  : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
