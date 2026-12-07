import React from "react";

interface LendersLogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export function LendersLogo({
  className = "",
  variant = "light",
}: LendersLogoProps) {
  const subtitleColor =
    variant === "dark" ? "text-white" : "text-[#111827]";

  return (
    <div className={`inline-flex flex-col select-none leading-none ${className}`}>
      <div className="flex items-center gap-1.5">
        {/* Stylized geometric mark */}
        <svg
          viewBox="0 0 38 36"
          className="h-7 w-auto sm:h-8"
          aria-hidden="true"
          fill="none"
        >
          <rect x="0" y="1" width="34" height="6" fill="#21b2bb" />
          <rect x="0" y="10" width="6.5" height="25" fill="#21b2bb" />
          <polygon points="9,21 24,10 34,10 17,22.5" fill="#21b2bb" />
          <polygon points="10,21 17.5,21 34,35 24,35" fill="#21b2bb" />
        </svg>

        <span className="text-[28px] sm:text-[33px] font-extrabold tracking-[0.09em] text-[#21b2bb] leading-none">
          LENDERS
        </span>
      </div>

      <span
        className={`mt-1 text-[10px] sm:text-[11.5px] font-extrabold tracking-[0.115em] uppercase leading-none ${subtitleColor}`}
      >
        GLOBAL CONSULTING SERVICES INC
      </span>
    </div>
  );
}
