"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LendersLogo } from "./LendersLogo";

const SERVICE_ITEMS = [
  {
    label: "SME & Corporate Bank account opening",
    href: "/sme-banking-services",
  },
  {
    label: "Personal Bank Account",
    href: "/personal-banking-services",
  },
  {
    label: "Mortgages & Property Finance",
    href: "/property-finance",
  },
  { label: "Business loan", href: "/business-loans" },
  { label: "Pos loan", href: "/pos-loan" },
];

const NAV_LINKS = [
  { label: "Home", href: "/", key: "home" },
  { label: "About Us", href: "/business-account-opening", key: "about" },
  { label: "Services", href: "/#services", key: "services", hasDropdown: true },
  { label: "Blog", href: "/blog", key: "blog" },
  { label: "Contact Us", href: "/contact", key: "contact" },
];

interface NavbarProps {
  activePath?: "/" | "/business-account-opening" | "/services" | "/blog" | "/contact";
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-[0_2px_14px_rgba(15,23,42,0.06)]">
      {/* Top Teal Utility Bar */}
      <div className="bg-[#21b2bb] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-center md:justify-start text-[12.5px] sm:text-[13px] font-normal">
          {/* Desktop location */}
          <div className="hidden md:flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 shrink-0 text-white/95"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>28/1 King Faisal Road, Umm Al Quwain</span>
            <span className="mx-4 h-4 w-px bg-white/35" aria-hidden="true" />
          </div>

          {/* Phone + Email */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+971543341772"
              className="inline-flex items-center gap-1.5 hover:text-white/85 transition-colors whitespace-nowrap"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0 text-white/95"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+971 54 334 1772</span>
            </a>

            <a
              href="https://wa.me/971543341772"
              className="hover:text-white/85 transition-colors whitespace-nowrap"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] md:h-[82px] flex items-center justify-between gap-6">
          <Link href="/" className="shrink-0 focus:outline-none" aria-label="Lenders Global Consulting Services Inc Home">
            <LendersLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href="/finance-service-in-uae"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className={`inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors py-2 cursor-pointer ${
                      servicesOpen || activePath === "/services"
                        ? "text-[#21b2bb]"
                        : "text-[#1e293b] hover:text-[#21b2bb]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 12 8"
                      className={`w-2.5 h-2.5 transition-transform duration-200 ${
                        servicesOpen || activePath === "/services"
                          ? "rotate-180 text-[#21b2bb]"
                          : "text-[#1e293b]"
                      }`}
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6 7.2L0.8 1.6L1.8 0.6L6 5.1L10.2 0.6L11.2 1.6L6 7.2Z" />
                    </svg>
                  </Link>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-1 w-72">
                      <div className="bg-white rounded-[4px] shadow-[0_12px_32px_rgba(15,23,42,0.12)] border border-slate-100 py-3">
                        {SERVICE_ITEMS.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setServicesOpen(false)}
                            className="block px-6 py-3 text-[14.5px] text-slate-700 hover:bg-[#21b2bb]/8 hover:text-[#21b2bb] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[15px] font-medium transition-colors py-2 ${
                    (item.key === "home" && activePath === "/") ||
                    (item.key === "about" && activePath === "/business-account-opening") ||
                    (item.key === "blog" && activePath === "/blog") ||
                    (item.key === "contact" && activePath === "/contact")
                      ? "text-[#21b2bb]"
                      : "text-[#1e293b] hover:text-[#21b2bb]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-6 py-3.5 rounded-[4px] transition-colors shadow-sm"
            >
              <span>REACH OUT</span>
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

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[#374151] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown matching screenshot */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute right-4 top-full mt-0 w-[260px] bg-white rounded-[4px] border border-slate-100 shadow-[0_14px_36px_rgba(15,23,42,0.16)] z-50">
          <nav
            className="px-4 py-4 flex flex-col items-center text-center gap-1"
            aria-label="Mobile navigation"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full py-2.5 text-[15px] font-medium rounded-[4px] ${
                activePath === "/"
                  ? "text-[#21b2bb]"
                  : "text-[#1e293b] hover:text-[#21b2bb]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/business-account-opening"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full py-2.5 text-[15px] font-medium rounded-[4px] ${
                activePath === "/business-account-opening"
                  ? "text-[#21b2bb]"
                  : "text-[#1e293b] hover:text-[#21b2bb]"
              }`}
            >
              About Us
            </Link>

            <div className="w-full">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 text-[15px] font-medium rounded-[4px] cursor-pointer ${
                  activePath === "/services"
                    ? "text-[#21b2bb]"
                    : "text-[#1e293b] hover:text-[#21b2bb]"
                }`}
              >
                <span>Services</span>
                <svg
                  viewBox="0 0 12 8"
                  className={`w-2.5 h-2.5 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180 text-[#21b2bb]" : ""
                  }`}
                  fill="currentColor"
                >
                  <path d="M6 7.2L0.8 1.6L1.8 0.6L6 5.1L10.2 0.6L11.2 1.6L6 7.2Z" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <div className="py-1.5 px-2 flex flex-col gap-1 bg-slate-50 rounded-[4px] my-1">
                  {SERVICE_ITEMS.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 text-[13.5px] text-slate-600 hover:text-[#21b2bb]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full py-2.5 text-[15px] font-medium rounded-[4px] ${
                activePath === "/blog"
                  ? "text-[#21b2bb]"
                  : "text-[#1e293b] hover:text-[#21b2bb]"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full py-2.5 text-[15px] font-medium rounded-[4px] ${
                activePath === "/contact"
                  ? "text-[#21b2bb]"
                  : "text-[#1e293b] hover:text-[#21b2bb]"
              }`}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
