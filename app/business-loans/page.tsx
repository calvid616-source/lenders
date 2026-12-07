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
  title: "Business Loans in UAE | Lenders Global Consulting Services Inc",
  description:
    "Empower your business growth with tailored SME and corporate business loans in the UAE. Flexible repayment options, competitive rates, and fast approvals.",
};

const HIGHLIGHTS = [
  { label: "Flexible Terms", accent: false },
  { label: "Competitive Rates", accent: false },
  { label: "Streamlined Application", accent: false },
  { label: "Personalized Support", accent: true },
];

const EXPERTISE_ITEMS = [
  {
    title: "Loan Assessment",
    description:
      "We analyze your financial requirements and recommend the most suitable loan options.",
  },
  {
    title: "Application Assistance",
    description:
      "Our team helps you prepare and submit loan applications, ensuring all necessary documentation is in order.",
  },
  {
    title: "Negotiation",
    description:
      "We negotiate with lenders on your behalf to secure favorable loan terms and interest rates.",
  },
  {
    title: "Ongoing Support",
    description:
      "Even after securing your loan, we provide continuous support to help you manage repayments and optimize your financial strategy.",
  },
];

const WHY_CARDS = [
  {
    title: "Expertise",
    description:
      "Our team comprises seasoned financial professionals with in-depth knowledge of the UAE's banking landscape.",
  },
  {
    title: "Personalized Service",
    description:
      "We offer customized financial solutions that cater to your business's unique requirements. We commit to get the best options for business loans in UAE.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "Your success is our priority. We work diligently to ensure you receive the best possible financial advice and support.",
  },
];

const BUSINESS_LOAN_FAQS: FaqItem[] = [
  {
    id: "requirements",
    question: "What are the requirements for obtaining a business loan in UAE?",
    answer:
      "To obtain a business loan in UAE, you typically need to provide financial statements, business plans, and proof of business ownership. Specific requirements may vary depending on the lender.",
  },
  {
    id: "how-lenders-helps-loan",
    question: "How can Lenders Global Consulting Services Inc help me secure a business loan in UAE?",
    answer:
      "We assess your company's financial profile, match you with the best-fit UAE banks or institutional lenders, prepare compliant documentation, and negotiate favorable profit rates and repayment terms on your behalf.",
  },
  {
    id: "types-of-loans",
    question: "What types of business loans are available in the UAE?",
    answer:
      "Available options include SME working capital loans, term loans, trade finance facilities, equipment and asset financing, POS loans, and property-backed business financing.",
  },
  {
    id: "approval-timeline",
    question: "How long does it take to get a business loan approved in the UAE?",
    answer:
      "Approval timelines vary by facility type and lender, typically ranging from a few business days for streamlined SME/POS facilities to 2–3 weeks for larger structured corporate loans.",
  },
  {
    id: "startups-eligible",
    question: "Can startups apply for business loans in UAE?",
    answer:
      "Yes. While traditional unsecured bank loans often require 1–2 years of operating history, startups with strong promoter backgrounds, POS turnover, or collateral can access tailored financing solutions.",
  },
  {
    id: "interest-rates",
    question: "What are the interest rates for business loans in UAE?",
    answer:
      "Rates depend on your business track record, annual turnover, credit score, and whether the facility is secured or unsecured. Lenders Global Consulting Services Inc compares multiple lenders to help you secure competitive rates.",
  },
  {
    id: "collateral-required",
    question: "Is collateral required for business loans in UAE?",
    answer:
      "Both collateral-free SME loans and secured facilities (such as Loan Against Property) are available in the UAE. Our consultants recommend the structure that best aligns with your company profile and borrowing goals.",
  },
];

export default function BusinessLoansPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner title="Business Loans in UAE" currentPage="Business loan" />

        {/* More Details / Empower Your Business Growth */}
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
                  Empower Your Business Growth with Lenders Global Consulting Services Inc
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    At Lenders Global Consulting Services Inc, we understand that securing the right
                    financial support is crucial for the growth and success of
                    your business. As a trusted banking consultancy, we
                    specialize in providing expert financial advice tailored to
                    your unique needs. Our team of experienced consultants is
                    dedicated to helping you navigate the complexities of
                    obtaining business loans in the UAE, ensuring you find the
                    best solutions to fuel your ambitions.
                  </p>

                  <p className="font-semibold text-[#141b24]">
                    How can Lenders Global Consulting Services Inc benefit your business in the UAE?
                    Here are a few key advantages:
                  </p>

                  <ol className="space-y-3 list-decimal pl-5">
                    <li>
                      <strong className="text-[#141b24]">
                        Flexible Repayment Options:
                      </strong>{" "}
                      Lenders Global Consulting Services Inc offers flexible repayment terms that can
                      be tailored to suit your business&apos;s cash flow and
                      revenue patterns. This allows you to make timely
                      repayments without putting undue strain on your finances.
                    </li>
                    <li>
                      <strong className="text-[#141b24]">
                        Quick Approval Process:
                      </strong>{" "}
                      In the fast-paced business world of the UAE, time is of
                      the essence. Lenders Global Consulting Services Inc offers a quick approval
                      process, allowing you to access the funds you need in a
                      timely manner to seize new opportunities and grow your
                      business.
                    </li>
                    <li>
                      <strong className="text-[#141b24]">
                        Support for Growth Initiatives:
                      </strong>{" "}
                      Whether you&apos;re looking to expand your operations,
                      invest in new technology, or launch a new product line,
                      Lenders Global Consulting Services Inc can provide the financial support you
                      need to take your business to the next level.
                    </li>
                    <li>
                      <strong className="text-[#141b24]">
                        Expert Guidance:
                      </strong>{" "}
                      When you choose Lenders Global Consulting Services Inc, you&apos;re not just
                      getting a loan &ndash; you&apos;re gaining a trusted{" "}
                      <Link
                        href="/sme-banking-services"
                        className="text-[#21b2bb] hover:underline font-medium"
                      >
                        financial partner
                      </Link>{" "}
                      who understands your business needs and goals. With expert
                      guidance and support, you can make informed decisions that
                      drive your business forward.
                    </li>
                  </ol>
                </div>

                {/* 2x2 Feature Checklist */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6">
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 text-[14px] font-medium"
                    >
                      <span className="w-5 h-5 rounded-full border border-[#21b2bb] text-[#21b2bb] flex items-center justify-center shrink-0">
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
                  Unlock your business&apos;s potential with the right financial
                  support. Contact Lenders Global Consulting Services Inc today to learn more about
                  our business loan services in the UAE and take the first step
                  towards achieving your business goals.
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
                          src="/images/reference/business-2.png"
                          alt="Business loan advisory session for UAE enterprises"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="hidden sm:block absolute -bottom-5 right-3 w-28 h-20 rounded-[6px] overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                        <Image
                          src="/images/reference/business-3.png"
                          alt="Approved corporate financing documents"
                          fill
                          sizes="120px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>

                    <div className="relative w-[72%] aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                      <Image
                        src="/images/reference/Untitled-design-66.png"
                        alt="Corporate banking specialists reviewing SME financing terms"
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

        {/* Our Expertise in Business Loans in UAE */}
        <section className="bg-[#f8fafc] py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[740px] mx-auto text-center">
              <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
                Our Expertise in Business Loans in UAE
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5b6573]">
                With years of experience in the UAE&apos;s financial sector,
                Lenders Global Consulting Services Inc is your go-to partner for business loans. We
                offer comprehensive services that include:
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {EXPERTISE_ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.06)] p-7 hover:bg-[#21b2bb] group transition-colors duration-300"
                >
                  <div className="w-11 h-11 rounded-full bg-[#eef2f6] group-hover:bg-white flex items-center justify-center text-[#21b2bb] transition-colors">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#141b24] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5b6573] group-hover:text-white/95 transition-colors">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Tailored Financial Advice Callout */}
            <div className="mt-10 bg-white rounded-[6px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.06)] p-7 sm:p-9 text-center max-w-[920px] mx-auto">
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#141b24]">
                Tailored Financial Advice
              </h3>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                At Lenders Global Consulting Services Inc, we believe that every business is unique.
                Our consultants take the time to understand your specific needs
                and goals, offering personalized advice that aligns with your
                vision. Whether you&apos;re a startup looking for seed capital
                or an established company seeking expansion funds, we have the
                expertise to help you succeed.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Lenders Global Consulting Services Inc? */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
              Why Choose Lenders Global Consulting Services Inc?
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.08)] px-7 py-9 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-[#21b2bb]/10 text-[#21b2bb] flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2l3 6 6 .9-4.5 4.3 1.1 6.2L12 16.5 6.4 19.4l1.1-6.2L3 8.9 9 8l3-6z" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold text-[#141b24]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#5b6573]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Business Loans in UAE FAQ */}
        <FaqSection
          eyebrow="BUSINESS LOANS IN UAE"
          items={BUSINESS_LOAN_FAQS}
        />

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
