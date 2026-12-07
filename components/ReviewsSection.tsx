"use client";

import React, { useState } from "react";

interface Review {
  id: number;
  author: string;
  initials: string;
  date: string;
  rating: number;
  text: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Oleg",
    initials: "OL",
    date: "2 years ago",
    rating: 5,
    text: "I've had the pleasure of working with Lenders Global Consulting Services on multiple occasions for assistance in opening bank accounts and navigating financial products in Dubai. Their service is exceptional, characterized by speed and professionalism. Tarique, the owner, truly stands out with his dedication to customer care.",
  },
  {
    id: 2,
    author: "nadzscorpion",
    initials: "NS",
    date: "2 years ago",
    rating: 5,
    text: "If it was not for Lenders Global Consulting Services it would have been very difficult for me to attain the short term finance that I required to keep my business moving smoothly. Very reliable and supportive team.",
  },
  {
    id: 3,
    author: "Laura Valentina Ulloa",
    initials: "LV",
    date: "2 years ago",
    rating: 5,
    text: "Outstanding guidance and fast turnaround for our UAE business banking setup. Everything was handled clearly and professionally from start to finish.",
  },
  {
    id: 4,
    author: "मोबाश्शिर अहसान",
    initials: "MA",
    date: "2 years ago",
    rating: 5,
    text: "Excellent",
  },
  {
    id: 5,
    author: "Tariq Al Mansoori",
    initials: "TA",
    date: "1 year ago",
    rating: 5,
    text: "Very smooth corporate bank account opening in Dubai. The team handled all documentation professionally and saved us weeks of follow-up.",
  },
  {
    id: 6,
    author: "Priya Nair",
    initials: "PN",
    date: "1 year ago",
    rating: 5,
    text: "Lenders Global Consulting Services helped our SME secure a working capital facility with great rates. Transparent communication from day one until disbursement.",
  },
];

function StarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`${className} fill-[#f59e0b]`}
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957z" />
    </svg>
  );
}

function GoogleGIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z"
      />
    </svg>
  );
}

export function ReviewsSection() {
  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = 3;

  const visibleReviews = [
    REVIEWS[(pageIndex * 2) % REVIEWS.length],
    REVIEWS[(pageIndex * 2 + 1) % REVIEWS.length],
    REVIEWS[(pageIndex * 2 + 2) % REVIEWS.length],
  ];

  const handlePrev = () => {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  return (
    <section id="reviews" className="bg-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#21b2bb]">
            OUR BEST REVIEW&apos;S
          </p>
          <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] uppercase leading-[1.2] tracking-[-0.015em]">
            CUSTOMER&rsquo;S FEEDBACK
          </h2>
        </div>

        {/* Google Summary + Review Cards Carousel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Google Rating Summary */}
          <div className="lg:col-span-3 flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 text-slate-400">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 4L4 20h16L12 4z" />
                <path d="M12 10v4" />
              </svg>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#141b24] uppercase leading-snug">
                Lenders Global FINANCING
                <br />
                BROKER L.L.C
              </h3>

              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[14px] font-bold text-[#f59e0b]">5.0</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4" />
                  ))}
                </div>
              </div>

              <p className="mt-1 text-[13px] text-slate-600">
                Based on 20 reviews
              </p>

              <p className="mt-1 text-[13px] text-slate-500">
                powered by{" "}
                <span className="font-semibold tracking-tight">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
              </p>

              <a
                href="https://maps.google.com/?cid=16582252408843184043"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white text-[13px] font-medium px-4 py-1.5 shadow-[0_4px_12px_rgba(26,115,232,0.35)] transition-colors"
              >
                <span>review us on</span>
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                  <GoogleGIcon className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="lg:col-span-9 relative px-2 sm:px-6">
            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer reviews"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-500 hover:text-[#141b24] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 15l-5-5 5-5" />
              </svg>
            </button>

            {/* 3-Card Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#f4f5f7] rounded-[6px] p-5 border border-slate-100 flex flex-col justify-between min-h-[175px]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#21b2bb] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                          {review.initials}
                        </div>
                        <div>
                          <h4 className="text-[13.5px] font-semibold text-[#141b24] leading-tight">
                            {review.author}
                          </h4>
                          <p className="text-[11.5px] text-slate-500">
                            {review.date}
                          </p>
                        </div>
                      </div>
                      <GoogleGIcon className="w-4 h-4 shrink-0 mt-0.5" />
                    </div>

                    <div className="mt-2.5 flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="w-3.5 h-3.5" />
                      ))}
                    </div>

                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#4b5563]">
                      {review.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer reviews"
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-500 hover:text-[#141b24] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 5l5 5-5 5" />
              </svg>
            </button>

            {/* Pagination Dots */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = idx === pageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Show review page ${idx + 1}`}
                    onClick={() => setPageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                      isActive ? "bg-[#f59e0b]" : "bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
