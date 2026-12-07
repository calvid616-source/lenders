import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PageBannerProps {
  title: string;
  currentPage: string;
}

export function PageBanner({ title, currentPage }: PageBannerProps) {
  return (
    <section className="relative h-[220px] sm:h-[270px] md:h-[310px] overflow-hidden bg-[#0a1d37]">
      {/* Diagonal Collage Background Panels */}
      <div
        className="absolute inset-0 grid grid-cols-4 gap-0"
        aria-hidden="true"
      >
        <div className="relative h-full overflow-hidden -skew-x-12 scale-110 -ml-6">
          <Image
            src="/images/reference/2222.webp"
            alt=""
            fill
            sizes="30vw"
            className="object-cover object-center skew-x-12 scale-110"
          />
          <div className="absolute inset-0 bg-[#0d356b]/45" />
        </div>

        <div className="relative h-full overflow-hidden -skew-x-12 scale-110 border-l-4 border-white/80">
          <Image
            src="/images/reference/Untitled-1-_1_.webp"
            alt=""
            fill
            sizes="30vw"
            className="object-cover object-center skew-x-12 scale-110"
          />
          <div className="absolute inset-0 bg-[#0d356b]/35" />
        </div>

        <div className="relative h-full overflow-hidden -skew-x-12 scale-110 border-l-4 border-[#0a1d37]">
          <Image
            src="/images/reference/Untitled-1-2.webp"
            alt=""
            fill
            sizes="30vw"
            className="object-cover object-center skew-x-12 scale-110"
          />
          <div className="absolute inset-0 bg-[#0a3d6e]/40" />
        </div>

        <div className="relative h-full overflow-hidden -skew-x-12 scale-110 -mr-6 border-l-4 border-[#21b2bb]/60">
          <Image
            src="/images/reference/Untitled-design-68-1536x680-1.webp"
            alt=""
            fill
            sizes="30vw"
            className="object-cover object-center skew-x-12 scale-110"
          />
          <div className="absolute inset-0 bg-[#071a38]/55" />
        </div>
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#071a38]/75 via-[#071a38]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 h-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <h1 className="text-[32px] sm:text-[40px] md:text-[44px] font-bold text-white leading-tight drop-shadow-sm">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-2 flex items-center gap-2 text-[14px] text-white/90 font-medium"
        >
          <Link href="/" className="hover:text-[#21b2bb] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span>{currentPage}</span>
        </nav>
      </div>
    </section>
  );
}
