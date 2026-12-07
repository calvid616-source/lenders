import React from "react";
import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f4f8fb] py-16 md:py-24"
    >
      {/* Subtle bottom-left circuit / network lines decoration */}
      <svg
        viewBox="0 0 420 320"
        className="pointer-events-none absolute -bottom-6 -left-6 w-[300px] sm:w-[380px] h-auto text-[#dce7ef] opacity-85"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.5">
          <path d="M-10 120 L70 200 L70 285" />
          <path d="M20 90 L115 185 L115 310" />
          <path d="M60 75 L165 180 L235 180" />
          <path d="M120 85 L215 180 L215 270" />
          <path d="M165 180 L165 295" />
          <path d="M10 215 L95 300" />
          <path d="M235 180 L295 240 L295 320" />
        </g>
        <g fill="#f4f8fb" stroke="currentColor" strokeWidth="1.8">
          <circle cx="70" cy="200" r="6" />
          <circle cx="115" cy="185" r="7" />
          <circle cx="165" cy="180" r="6" />
          <circle cx="235" cy="180" r="7" />
          <circle cx="215" cy="270" r="6" />
          <circle cx="70" cy="285" r="5.5" />
          <circle cx="165" cy="295" r="6.5" />
          <circle cx="120" cy="85" r="6" />
          <circle cx="60" cy="75" r="5.5" />
          <circle cx="295" cy="240" r="6" />
        </g>
      </svg>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Overlapping Dual Image Collage */}
          <div className="lg:col-span-5">
            <div className="relative max-w-[480px] mx-auto lg:mx-0 pb-4">
              {/* Top-left image */}
              <div className="relative w-[88%] aspect-[4/3] rounded-[8px] overflow-hidden bg-white shadow-[0_14px_36px_rgba(15,23,42,0.08)]">
                <Image
                  src="/images/reference/businessman-dilemma-planning-choose-spending-house-car-scaled-1.webp"
                  alt="Financial consultant holding miniature house and car representing property and auto financing"
                  fill
                  sizes="(max-width: 1024px) 88vw, 420px"
                  className="object-cover object-center"
                />
              </div>

              {/* Bottom-right overlapping image */}
              <div className="relative z-10 ml-auto -mt-14 sm:-mt-16 w-[74%] aspect-[4/3] rounded-[6px] overflow-hidden bg-white shadow-[0_18px_44px_rgba(15,23,42,0.14)] border-4 border-white">
                <Image
                  src="/images/reference/Untitled-design-46-1.webp"
                  alt="Approved mortgage application with keys and architectural models"
                  fill
                  sizes="(max-width: 1024px) 70vw, 340px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Copy, Phone Callout Card, CTA */}
          <div className="lg:col-span-7">
            {/* Eyebrow label */}
            <div className="inline-flex items-center gap-2 text-[#21b2bb] text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em]">
              <svg
                viewBox="0 0 20 18"
                className="w-4 h-4 shrink-0 fill-current"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="11" height="10" rx="2" />
                <path d="M3 10 L3 13.5 L6.5 10 Z" />
                <rect x="8" y="5" width="11" height="10" rx="2" opacity="0.75" />
              </svg>
              <span>
                Lenders Global Consulting Services Inc - PREMIER BANKING CONSULTANTS IN UAE
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="mt-3 text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-[#141b24] leading-[1.18] tracking-[-0.015em]">
              Expert Banking Consultants
              <br />
              For Your Business Needs
            </h2>

            {/* Body Paragraphs */}
            <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
              <p>
                At Lenders Global Consulting Services Inc, we are a premier consultancy firm
                with extensive expertise in banking and financial services,
                covering Corporate Banking, SME Banking, Business Banking, and
                Institutional Banking. We facilitate seamless access to a wide
                range of banking services and products from leading local and
                international banks, institutional lenders, mezzanine funds,
                private equity, and investment firms. Our expansive network of
                clients spans across Dubai, Abu Dhabi, Sharjah, and other
                emirates in the UAE.
              </p>

              <p>
                Our mission is to provide outstanding banking solutions that are
                suited to your unique company requirements. Our experienced
                banking consultants offer superb guidance and arranging services
                to assist your company in obtaining the greatest banking deals
                possible, regardless of whether you are located in Dubai or
                another UAE emirate.
              </p>

              <p>
                Get our professional financial consulting services to realize
                your company&apos;s full potential. Contact with{" "}
                <Link
                  href="/contact"
                  className="text-[#21b2bb] hover:text-[#1998a0] font-medium hover:underline transition-colors"
                >
                  Lenders Global Consulting Services Inc
                </Link>{" "}
                right now to go over your needs and find out how we can support
                you in reaching your financial goals.
              </p>
            </div>

            {/* Phone Callout Card */}
            <div className="mt-7">
              <a
                href="tel:+971543341772"
                className="inline-flex items-center gap-5 bg-white rounded-[6px] p-3.5 pr-8 shadow-[0_10px_30px_rgba(15,23,42,0.07)] border border-slate-100 hover:shadow-[0_14px_34px_rgba(15,23,42,0.11)] transition-shadow group"
              >
                <span className="w-16 h-16 rounded-[4px] bg-[#edf2f7] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-8 h-8 text-[#1d6ce0] group-hover:scale-105 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    <path d="M14.5 4.5a5 5 0 0 1 5 5" />
                    <path d="M14.5 8a1.5 1.5 0 0 1 1.5 1.5" />
                  </svg>
                </span>
                <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141b24]">
                  Call Us: +971 54 334 1772
                </span>
              </a>
            </div>

            {/* ABOUT US CTA Button */}
            <div className="mt-7">
              <Link
                href="/business-account-opening"
                className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-7 py-3.5 rounded-[4px] transition-colors shadow-sm"
              >
                <span>ABOUT US</span>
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
          </div>
        </div>
      </div>
    </section>
  );
}
