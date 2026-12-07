"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blogPosts";

// Duplicate posts seamlessly so horizontal scrolling stays smooth across all breakpoints
const LOOP_POSTS = [...BLOG_POSTS, ...BLOG_POSTS];

export function BlogSection() {
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = React.useRef<number | null>(null);

  const totalPosts = BLOG_POSTS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDesktopIndex((prev) => (prev + 1) % totalPosts);
      setMobileIndex((prev) => (prev + 1) % totalPosts);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused, totalPosts]);

  const handlePrev = () => {
    setDesktopIndex((prev) => (prev - 1 + totalPosts) % totalPosts);
    setMobileIndex((prev) => (prev - 1 + totalPosts) % totalPosts);
  };

  const handleNext = () => {
    setDesktopIndex((prev) => (prev + 1) % totalPosts);
    setMobileIndex((prev) => (prev + 1) % totalPosts);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) > 40) {
        if (delta > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section id="blog" className="bg-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[700px] mx-auto">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#21b2bb]">
            OUR BLOGS
          </p>
          <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
            Insights, Trends, And Strategies
          </h2>
        </div>

        {/* Horizontal Carousel Container (moves left-to-right on both mobile and desktop) */}
        <div
          className="relative mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Prev / Next Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous blog posts"
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-600 hover:bg-[#21b2bb] hover:text-white hover:border-[#21b2bb] transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 15l-5-5 5-5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next blog posts"
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-600 hover:bg-[#21b2bb] hover:text-white hover:border-[#21b2bb] transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 5l5 5-5 5" />
            </svg>
          </button>

          {/* Desktop / Tablet 3-Card Sliding Viewport */}
          <div className="hidden md:block overflow-hidden py-3 -my-3">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${desktopIndex * (100 / 3)}%)`,
              }}
            >
              {LOOP_POSTS.map((post, idx) => (
                <div
                  key={`${post.slug}-${idx}`}
                  className="w-1/3 shrink-0 px-3.5"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full rounded-[8px] bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)] border border-slate-100 overflow-hidden hover:shadow-[0_18px_42px_rgba(15,23,42,0.1)] transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={post.image}
                        alt={post.cardTitle}
                        fill
                        sizes="(max-width: 1200px) 33vw, 380px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-[17.5px] font-bold text-[#141b24] group-hover:text-[#21b2bb] leading-[1.4] transition-colors line-clamp-2 min-h-[49px]">
                        {post.cardTitle}
                      </h3>

                      <div className="mt-4">
                        <span className="inline-block rounded-full bg-[#21b2bb] text-white text-[11px] font-semibold uppercase tracking-wide px-3.5 py-1">
                          {post.dateBadge}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[13px] text-slate-500">
                        {post.author}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile 1-Card Sliding Viewport */}
          <div className="md:hidden overflow-hidden py-2">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
            >
              {BLOG_POSTS.map((post) => (
                <div key={post.slug} className="w-full shrink-0 px-1">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block rounded-[8px] bg-white shadow-[0_12px_34px_rgba(15,23,42,0.07)] border border-slate-100 overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={post.image}
                        alt={post.cardTitle}
                        fill
                        sizes="95vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-[18px] font-bold text-[#141b24] group-hover:text-[#21b2bb] leading-[1.4] transition-colors">
                        {post.cardTitle}
                      </h3>

                      <div className="mt-4">
                        <span className="inline-block rounded-full bg-[#21b2bb] text-white text-[11px] font-semibold uppercase tracking-wide px-3.5 py-1">
                          {post.dateBadge}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[13px] text-slate-500">
                        {post.author}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Indicator Dots */}
          <div className="mt-7 flex items-center justify-center gap-2">
            {BLOG_POSTS.map((post, idx) => {
              const isActive = idx === desktopIndex;
              return (
                <button
                  key={post.slug}
                  type="button"
                  aria-label={`Show blog slide ${idx + 1}`}
                  onClick={() => {
                    setDesktopIndex(idx);
                    setMobileIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? "w-6 bg-[#21b2bb]" : "w-2 bg-slate-300"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
