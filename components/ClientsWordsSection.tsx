"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const CLIENTS = [
  {
    quote:
      "We were able to assess our actual financing need by visiting lendersmark.bh and taking the eligibility test. The platform is easy to use and the requirements to apply for facilities were clearly specified. Lenders Mark will be very useful for SMEs seeking financing to grow their business.",
    name: "Bahraini Trade Of Steel",
    role: "CEO, Anonymous",
    image: "/images/reference/trade-0-0.png",
    monogram: "ST",
  },
  {
    quote:
      "The team made the entire application process clear and straightforward. We received regular updates and understood each step before submitting our financing request.",
    name: "Gulf Commercial Services",
    role: "Managing Director",
    image: "/images/reference/business-1.png",
    monogram: "GC",
  },
  {
    quote:
      "Lenders Global provided practical guidance and helped us compare suitable options quickly. Their professional follow-up saved our team considerable time.",
    name: "Al Noor Trading",
    role: "Operations Manager",
    image: "/images/reference/Untitled-design-46-1.webp",
    monogram: "AN",
  },
  {
    quote:
      "We appreciated the transparent communication from the first consultation through approval. The process was organized, efficient, and focused on our business needs.",
    name: "Prime Logistics WLL",
    role: "Founder",
    image: "/images/reference/operation-1.png",
    monogram: "PL",
  },
  {
    quote:
      "Their expertise in UAE business banking helped us prepare the right documents and choose a solution that matched our cash-flow requirements.",
    name: "Futureline Enterprises",
    role: "Chief Executive",
    image: "/images/reference/Untitled-design-49.webp",
    monogram: "FE",
  },
];

export function ClientsWordsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % CLIENTS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const client = CLIENTS[activeIndex];

  return (
    <section
      id="client-words"
      aria-labelledby="client-words-heading"
      className="bg-[#007f93] py-14 md:py-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="client-words-heading"
          className="text-center text-[30px] sm:text-[36px] font-bold leading-tight text-white"
        >
          Clients Words
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-8 md:gap-12 items-center">
          <div className="relative mx-auto md:mx-0 w-[220px] h-[220px]">
            <div className="absolute inset-0 rounded-full overflow-hidden bg-white/20 shadow-[0_12px_30px_rgba(0,61,70,0.16)]">
              <Image
                src={client.image}
                alt=""
                fill
                sizes="220px"
                className="object-cover"
                aria-hidden="true"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[82px] h-[82px] rounded-full bg-white border-[5px] border-[#007f93] flex items-center justify-center text-[#007f93] text-[21px] font-bold shadow-lg">
              {client.monogram}
            </div>
          </div>

          <div className="text-white">
            <blockquote className="text-[17px] sm:text-[21px] md:text-[25px] leading-[1.55] font-normal">
              &ldquo;{client.quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-[16px] sm:text-[17px] font-semibold italic">
              {client.name}
            </p>
            <p className="mt-1 text-[15px] text-white/95">{client.role}</p>

            <div className="mt-6 flex gap-2" aria-label="Choose client testimonial">
              {CLIENTS.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
