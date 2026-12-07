import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "Mortgages & Property Finance | Lenders Global Consulting Services Inc",
  description:
    "Tailored residential and commercial mortgages, equity release, and Loan Against Property (LAP) solutions in the UAE by Lenders Global Consulting Services Inc.",
};

const PROPERTY_SERVICES = [
  { label: "New Mortgage – Residential & Commercial", accent: false },
  { label: "Equity Release", accent: false },
  { label: "Commercial Property Financing", accent: false },
  { label: "Loan against property (LAP) for self-employed", accent: false },
  { label: "Loan Against Rented Properties", accent: true },
];

const WHY_CARDS = [
  {
    title: "Expert Financial Advice",
    description:
      "Our team of experienced banking consultants provides comprehensive financial advice, ensuring you make informed decisions about your property investments.",
  },
  {
    title: "Personalized Solutions",
    description:
      "We understand that every client has different financial goals. Our bespoke property finance services are designed to align with your specific needs and circumstances.",
  },
  {
    title: "Simplified Mortgage Process",
    description:
      "Navigating mortgages can be daunting. We streamline the process, helping you understand your options and secure the best mortgage rates available.",
  },
  {
    title: "Support at Every Step",
    description:
      "From initial consultation to finalizing your property purchase, we offer continuous support and guidance, ensuring a smooth and stress-free experience.",
  },
];

const PROPERTY_FAQS: FaqItem[] = [
  {
    id: "what-is-property-finance",
    question: "What is property finance?",
    answer:
      "Property finance refers to the various financial services and products designed to help individuals and businesses purchase, invest in, or manage real estate properties. This includes mortgages, refinancing, and investment property loans.",
  },
  {
    id: "how-lenders-helps-property",
    question:
      "How can Lenders Global Consulting Services Inc help me with my property finance needs?",
    answer:
      "We evaluate your income, property portfolio, and objectives, compare offers across 13+ UAE banks and lenders, handle valuation and documentation coordination, and help you secure competitive rates.",
  },
  {
    id: "refinancing-benefits",
    question: "What are the benefits of refinancing my mortgage?",
    answer:
      "Refinancing can help you lower your monthly profit rate, release built-up equity for business or investment purposes, switch from variable to fixed rates, or consolidate existing property obligations.",
  },
  {
    id: "first-time-homebuyers",
    question:
      "Is Lenders Global Consulting Services Inc's Mortgages & Property Finance service suitable for first-time homebuyers?",
    answer:
      "Yes. We guide first-time homebuyers through pre-approval, UAE Central Bank LTV limits, DLD fee planning, and lender comparison from initial inquiry through title deed transfer.",
  },
  {
    id: "how-to-start-property",
    question:
      "How do I get started with Lenders Global Consulting Services Inc's property finance service?",
    answer:
      "Call us at +971 4280 7832, message us on WhatsApp, or submit an inquiry via our Contact Us page. Our property finance specialists will schedule a consultation right away.",
  },
];

export default function PropertyFinancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner
          title="Mortgages & Property Finance"
          currentPage="Property finance"
        />

        {/* More Details / Mortgages & Property Finance */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Copy */}
              <div className="lg:col-span-6">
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
                  <span>MORE DETAILS</span>
                </div>

                <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  Mortgages &amp; Property Finance
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    Navigating the world of property finance can be complex and
                    overwhelming. At Lenders Global Consulting Services Inc, we aim to simplify this
                    journey, offering expert guidance and personalized solutions
                    to help you achieve your property goals. Whether you&apos;re
                    a first-time homebuyer or looking to invest in real estate,
                    our property finance service is tailored to meet your unique
                    needs.
                  </p>

                  <p>
                    Our Property Finance{" "}
                    <Link
                      href="/#services"
                      className="text-[#21b2bb] hover:underline font-medium"
                    >
                      services
                    </Link>{" "}
                    provide customized solutions for individuals and businesses
                    seeking to invest in real estate ventures. Centered on
                    adaptability and dependability, we offer a wide range of
                    financing options to facilitate property acquisition,
                    development projects, and portfolio expansion. Whether
                    you&apos;re a novice purchaser or an experienced investor,
                    our team is dedicated to delivering tailored financing
                    strategies that match your goals and optimize returns on
                    your property investments.
                  </p>
                </div>

                <h3 className="mt-8 text-[20px] font-bold text-[#141b24]">
                  Our Mortgages &amp; Property Finance Services
                </h3>

                {/* Service Highlights Checklist */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6">
                  {PROPERTY_SERVICES.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-2.5 text-[14px] font-medium"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full border border-[#21b2bb] text-[#21b2bb] flex items-center justify-center shrink-0">
                        <svg
                          viewBox="0 0 16 16"
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3.5 8.5l3 3 6-6.5" />
                        </svg>
                      </span>
                      <span
                        className={
                          item.accent ? "text-[#21b2bb]" : "text-[#141b24]"
                        }
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-[14.5px] leading-[1.75] text-[#5b6573]">
                  At Lenders Global Consulting Services Inc, our commitment is to make property
                  finance accessible, understandable, and manageable for
                  everyone. Contact us today to explore how our property finance
                  service can help you achieve your real estate goals.
                </p>

                <div className="mt-7">
                  <a
                    href="tel:+971543341772"
                    className="inline-flex items-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-7 py-4 rounded-[4px] transition-colors shadow-sm"
                  >
                    <span>CALL US FOR MORE DETAILS</span>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right Framed Photo Collage */}
              <div className="lg:col-span-6">
                <div className="relative pt-4 pr-4 sm:pr-6">
                  <div
                    className="pointer-events-none absolute right-0 top-0 bottom-12 left-16 rounded-[18px] border-2 border-[#e1ebf7]"
                    aria-hidden="true"
                  />

                  <div className="relative space-y-5">
                    <div className="relative">
                      <div className="relative w-full aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                        <Image
                          src="/images/reference/Commercial-Mortgage-Loans-Photoroom.jpg"
                          alt="Approved UAE mortgage and property finance application"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="hidden sm:block absolute -bottom-5 right-3 w-28 h-20 rounded-[6px] overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                        <Image
                          src="/images/reference/009-Photoroom.png"
                          alt="Property and asset financing consultation"
                          fill
                          sizes="120px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>

                    <div className="relative w-[72%] aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                      <Image
                        src="/images/reference/PF-3.png"
                        alt="Dubai real estate and commercial property financing"
                        fill
                        sizes="(max-width: 1024px) 75vw, 390px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Lenders Global Consulting Services Inc for Mortgage & Property Finance Service? */}
        <section className="bg-white pb-16 md:pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
              Why Choose Lenders Global Consulting Services Inc for Mortgage &amp; Property Finance
              Service?
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.08)] px-6 py-8 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-[#21b2bb]/10 text-[#21b2bb] flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 10.5L12 3l9 7.5" />
                      <path d="M5 9.5V20h14V9.5" />
                      <path d="M9.5 20v-5.5h5V20" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#141b24] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#5b6573]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Property Finance FAQ */}
        <FaqSection
          eyebrow="MORTGAGES & PROPERTY FINANCE"
          items={PROPERTY_FAQS}
        />

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
