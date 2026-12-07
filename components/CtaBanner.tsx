import React from "react";
import Image from "next/image";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section
      aria-label="Contact Lenders Global Consulting Services Inc"
      className="relative overflow-hidden bg-[#1e293b] py-16 md:py-20"
    >
      {/* Background Photo */}
      <Image
        src="/images/reference/Untitled-design-49.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center grayscale opacity-35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[#1a2433]/70"
        aria-hidden="true"
      />

      {/* Left Translucent Royal-Blue Diagonal Overlay */}
      <div
        className="hidden sm:block absolute inset-0 bg-[#0d3b8c]/70"
        style={{ clipPath: "polygon(0 0, 35% 0, 24% 100%, 0 100%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-[650px]">
          <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-white uppercase tracking-[0.01em] leading-[1.2]">
            WE&rsquo;RE HERE TO LISTEN AND ASSIST
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-white/90">
            Interested in learning more about how our finance services in UAE
            can help with your business account opening or tailored mortgage
            solutions? Explore our services to learn more. Contact us today!
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-7 py-4 rounded-[4px] transition-colors shadow-md shrink-0"
        >
          <span>GET A QUOTE</span>
          <svg
            viewBox="0 0 20 14"
            className="w-3.5 h-3.5"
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
        </Link>
      </div>
    </section>
  );
}
