import React from "react";
import Link from "next/link";
import { LendersLogo } from "./LendersLogo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/business-account-opening" },
  { label: "Services", href: "/finance-service-in-uae" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS_COL_1 = [
  {
    label: "SME & Corporate Bank Account Opening",
    href: "/sme-banking-services",
  },
  { label: "Personal Bank Account", href: "/personal-banking-services" },
  { label: "Property Finance", href: "/property-finance" },
];

const SERVICE_LINKS_COL_2 = [
  { label: "Business Loan", href: "/business-loans" },
  { label: "Pos Loan", href: "/pos-loan" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#071a38] text-slate-300 pt-16 pb-14 border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo, Tagline, Socials, Address, Email, Phones */}
          <div className="md:col-span-4">
            <Link href="#top" aria-label="Back to top">
              <LendersLogo variant="dark" />
            </Link>

            <p className="mt-4 text-[13.5px] leading-[1.7] text-slate-300/90 max-w-[270px]">
              Empowering Financial Futures - Your trusted partner for
              personalized financial solutions
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-3.5">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lenders Global Consulting Services Inc on Facebook"
                className="w-7 h-7 rounded-full bg-white text-[#071a38] hover:bg-[#21b2bb] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.5-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.1H7.6V13h2.7v8h3.2z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lenders Global Consulting Services Inc on Instagram"
                className="w-7 h-7 rounded-[4px] border border-white/80 text-white hover:border-[#21b2bb] hover:bg-[#21b2bb] flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lenders Global Consulting Services Inc on LinkedIn"
                className="w-7 h-7 rounded-[4px] bg-white text-[#071a38] hover:bg-[#21b2bb] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.1c0-3.1-1.7-4.8-4.2-4.8-1.9 0-2.8 1-3.3 1.8V8.5H9.6V19h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V19h3.6v-5.9z" />
                </svg>
              </a>
            </div>

            {/* Address */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                ADDRESS
              </p>
              <address className="mt-1.5 not-italic text-[13.5px] leading-[1.7] text-slate-300">
                28/1 King Faisal Road
                <br />
                Al Muqta 1
                <br />
                Umm Al Quwain, United Arab Emirates
              </address>
            </div>

            {/* Phone Numbers */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                PHONE NUMBER
              </p>
              <div className="mt-1.5 flex flex-col gap-0.5 text-[13.5px] text-slate-300">
                <a
                  href="tel:+971543341772"
                  className="hover:text-[#21b2bb] transition-colors w-fit"
                >
                  +971 54 334 1772
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-[17px] font-bold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-[14px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#21b2bb] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (2 sub-columns) */}
          <div className="md:col-span-5">
            <h3 className="text-[17px] font-bold text-white mb-5">Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-[13.5px]">
              <ul className="space-y-3.5">
                {SERVICE_LINKS_COL_1.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <Link
                      href={item.href}
                      className="text-slate-300 hover:text-[#21b2bb] transition-colors leading-relaxed"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="space-y-3.5">
                {SERVICE_LINKS_COL_2.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <Link
                      href={item.href}
                      className="text-slate-300 hover:text-[#21b2bb] transition-colors leading-relaxed"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
