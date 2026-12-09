"use client";

import React, { useState } from "react";
import Image from "next/image";

const PARTNERS = [
  {
    title: "Government Agencies",
    image: "/images/reference/Untitled-design-49.webp",
    position: "object-center",
  },
  {
    title: "Fintech",
    image: "/images/reference/2222.webp",
    position: "object-center",
  },
  {
    title: "Private Credit",
    image: "/images/reference/finance-1.webp",
    position: "object-center",
  },
  {
    title: "Banks",
    image: "/images/reference/Untitled-design-66.png",
    position: "object-center",
  },
  {
    title: "Auditors & Consultants",
    image: "/images/reference/department-meeting-768x513.jpg",
    position: "object-center",
  },
  {
    title: "Insurance Companies",
    image: "/images/reference/Untitled-1-2.webp",
    position: "object-center",
  },
];

export function PartnersSection() {
  const [isPaused, setIsPaused] = useState(false);
  const loopPartners = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="bg-[#007f93] py-12 md:py-14"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="partners-heading"
          className="text-center text-[30px] sm:text-[36px] font-bold leading-tight text-white"
        >
          Our Partners
        </h2>

        <div
          className="mt-8 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`partners-marquee flex w-max gap-4 md:gap-5 ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
          >
          {loopPartners.map((partner, index) => (
            <article
              key={`${partner.title}-${index}`}
              className="group w-[178px] shrink-0 rounded-[10px] bg-white px-4 pt-4 pb-3 shadow-[0_8px_18px_rgba(0,61,70,0.16)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[88px] sm:h-[96px] md:h-[100px] overflow-hidden rounded-[8px] bg-slate-100">
                <Image
                  src={partner.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 42vw, (max-width: 1023px) 28vw, 150px"
                  className={`object-cover ${partner.position}`}
                  aria-hidden="true"
                />
              </div>
              <h3
                className="mt-2.5 min-h-[38px] flex items-center justify-center text-center text-[12px] sm:text-[13px] md:text-[13px] font-bold italic leading-[1.15] text-[#e00022]"
              >
                {partner.title}
              </h3>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
