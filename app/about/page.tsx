import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ReviewsSection } from "@/components/ReviewsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "About Us | Lenders Global Consulting Services Inc",
  description:
    "Learn about our financial consulting and brokerage services, mission, vision, and commitment to helping clients access suitable financing.",
};

const PILLARS = [
  {
    title: "Our Mission",
    description:
      "Our mission is to simplify access to financing by connecting individuals and businesses with suitable lenders and investors. We strive to provide reliable financial guidance, flexible financing opportunities, and professional support that helps our clients achieve their financial goals.",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#1d4ed8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="16" cy="20" r="10.5" />
        <circle cx="16" cy="20" r="6" />
        <circle cx="16" cy="20" r="2" fill="currentColor" />
        <path d="M16 20L27 9" />
        <path d="M23 9h4v4" />
      </svg>
    ),
  },
  {
    title: "Our Vision",
    description:
      "Our vision is to become a trusted and recognized financial brokerage and consultancy firm, known for connecting clients with credible financing partners and creating opportunities for financial growth, business development, and long-term success.",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#1d4ed8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 17s5-8 14-8 14 8 14 8-5 8-14 8-14-8-14-8z" />
        <circle cx="18" cy="17" r="4.5" />
        <circle cx="18" cy="17" r="1.8" fill="currentColor" />
        <path d="M21.5 20.5L26 25" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    title: "Our Values",
    description:
      "We believe trust, professionalism, and transparency are the foundations of lasting financial relationships.",
    icon: (
      <svg
        viewBox="0 0 36 36"
        className="w-10 h-10 text-[#1d4ed8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 13l12-6 12 6H6z" fill="currentColor" fillOpacity="0.15" />
        <path d="M8 13v13M13 13v13M23 13v13M28 13v13" />
        <path d="M5 26h26M4 29h28" />
        <path d="M18 16.5v6.5m-1.5-5.2c0-.6.6-1 1.5-1s1.5.4 1.5 1-.6.9-1.5 1.1c-.9.2-1.5.5-1.5 1.1s.6 1 1.5 1 1.5-.4 1.5-1" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/business-account-opening" />

      <main className="flex-1">
        <PageBanner title="About Us" currentPage="About Us" />

        {/* About Us */}
        <section className="relative bg-[#f8fafc] py-16 md:py-24 overflow-hidden">
          {/* Subtle Dotted World-Map Pattern Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(#cbd5e1 1.3px, transparent 1.3px)",
              backgroundSize: "14px 14px",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-start gap-2 text-[#21b2bb] text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em]">
                  <svg
                    viewBox="0 0 20 18"
                    className="w-4 h-4 shrink-0 mt-0.5 fill-current"
                    aria-hidden="true"
                  >
                    <rect x="0" y="0" width="11" height="10" rx="2" />
                    <path d="M3 10 L3 13.5 L6.5 10 Z" />
                    <rect x="8" y="5" width="11" height="10" rx="2" opacity="0.75" />
                  </svg>
                  <span>
                    FINANCIAL CONSULTING AND BROKERAGE SERVICES
                  </span>
                </div>

                <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  About Us
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    We are a financial consulting and brokerage company dedicated to helping businesses and individuals connect with reputable loan providers, financial institutions, and potential investors.
                  </p>

                  <p>
                    Our goal is to facilitate access to flexible financing solutions with competitive interest rates, favorable repayment terms, and extended payment plans tailored to our clients&apos; financial needs.
                  </p>

                  <p>
                    Whether you are an individual seeking financial assistance or a company looking to secure funding for growth and expansion, we are committed to guiding you through the financing process and connecting you with suitable lending and investment opportunities.
                  </p>

                  <p>
                    We believe in building lasting relationships through professionalism, transparency, trust, and personalized financial support.
                  </p>

                  <p>
                    Our mission is to make access to financing easier, more flexible, and more accessible for individuals and businesses.
                  </p>
                </div>
              </div>

              {/* Right Office Consultation Photo */}
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-white shadow-[0_18px_45px_rgba(15,23,42,0.1)]">
                  <Image
                    src="/images/reference/ab-1-7.png"
                    alt="Lenders Global Consulting Services Inc advisors reviewing business account documentation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission / Vision / Value 3-Column Section */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-10 text-center">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="flex flex-col items-center px-2"
                >
                  {/* Rotated Striped Teal Diamond Frame */}
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <div
                      className="absolute inset-0 rounded-[28px] rotate-45 p-[5px]"
                      style={{
                        background:
                          "repeating-linear-gradient(135deg, #21b2bb 0px, #21b2bb 5px, transparent 5px, transparent 10px)",
                      }}
                      aria-hidden="true"
                    >
                      <div className="w-full h-full rounded-[24px] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]" />
                    </div>
                    <div className="relative z-10 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                  </div>

                  <h2 className="mt-8 text-[21px] font-bold text-[#141b24]">
                    {pillar.title}
                  </h2>

                  <p className="mt-3.5 text-[14.5px] leading-[1.78] text-[#5b6573] max-w-[340px]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6">
                <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#21b2bb]">
                  PERSONALIZED FINANCIAL ASSISTANCE
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  Why Choose Us
                </h2>

                <div className="mt-5 space-y-6 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <div>
                    <h4 className="font-bold text-[#4b5563] mb-1.5">
                      What Sets Us Apart
                    </h4>
                    <p>
                      At our company, we understand that every individual and business has unique financial needs. We are committed to providing personalized assistance and helping our clients explore financing solutions that align with their circumstances.
                    </p>
                  </div>

                  <ul className="space-y-2.5 list-disc pl-5">
                    <li><strong>Client-Focused Approach:</strong> We prioritize our clients&apos; financial needs and objectives.</li>
                    <li><strong>Professional Guidance:</strong> We provide support throughout the financing enquiry and application process.</li>
                    <li><strong>Flexible Financing Options:</strong> We help clients explore competitive rates and suitable repayment plans.</li>
                    <li><strong>Reliable Connections:</strong> We aim to connect clients with reputable lenders and potential investors.</li>
                    <li><strong>Transparency:</strong> We promote clear communication regarding financing terms, requirements, fees, and repayment obligations.</li>
                    <li><strong>Commitment to Results:</strong> We work diligently to identify suitable financing opportunities, while recognizing that final approval rests with the lender or investor.</li>
                  </ul>

                  <p>
                    We believe that trust, professionalism, and transparency are the foundations of lasting financial relationships. Our commitment is to help our clients navigate financing opportunities with confidence and clarity.
                  </p>
                </div>
              </div>

              {/* Right Dual Portrait Photos */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-5 items-end">
                  <div className="col-span-5 relative aspect-[3/4] overflow-hidden bg-white shadow-sm">
                    <Image
                      src="/images/reference/about-collage-left-v2.png"
                      alt="Business banking advisors collaborating on client documents"
                      fill
                      sizes="(max-width: 1024px) 40vw, 230px"
                      className="object-contain object-center"
                    />
                  </div>
                  <div className="col-span-7 relative aspect-[4/4.3] overflow-hidden bg-white shadow-sm">
                    <Image
                      src="/images/reference/about-collage-right-v2.png"
                      alt="UAE banking consultant speaking with corporate client"
                      fill
                      sizes="(max-width: 1024px) 58vw, 340px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Feature Cards + Team Consultation Photo */}
            <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
              {/* Left 3 Feature Tiles */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#f4f7fc] rounded-[4px] py-10 px-6 text-center flex flex-col items-center justify-center">
                  <Image src="/images/reference/22-1.png" alt="" width={38} height={38} />
                  <h4 className="mt-5 text-[16.5px] font-bold text-[#141b24]">
                    Client-Focused Approach
                  </h4>
                </div>

                <div className="bg-[#f4f7fc] rounded-[4px] py-10 px-6 text-center flex flex-col items-center justify-center">
                  <Image src="/images/reference/23-1.png" alt="" width={38} height={38} />
                  <h4 className="mt-5 text-[16.5px] font-bold text-[#141b24]">
                    Professional Guidance
                  </h4>
                </div>

                <div className="sm:col-span-2 sm:w-[calc(50%-12px)] sm:mx-auto bg-[#f4f7fc] rounded-[4px] py-10 px-6 text-center flex flex-col items-center justify-center">
                  <Image src="/images/reference/24-1.png" alt="" width={38} height={38} />
                  <h4 className="mt-5 text-[16.5px] font-bold text-[#141b24] leading-snug">
                    Flexible Financing Options
                  </h4>
                </div>
              </div>

              {/* Right Team Meeting Photo */}
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-white shadow-sm">
                  <Image
                    src="/images/reference/about-feature-meeting-v2.png"
                    alt="Lenders Global Consulting Services Inc team reviewing business growth strategy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <ReviewsSection />
        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
