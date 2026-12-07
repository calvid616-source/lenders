import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "Finance Services in UAE | Lenders Global Consulting Services Inc",
  description:
    "Expert finance services in UAE by Lenders Global Consulting Services Inc: SME & Corporate Bank Account Opening, Personal Bank Accounts, Mortgages & Property Finance, Business Loans, and POS Loans.",
};

const CORE_SERVICES = [
  {
    title: "SME & Corporate Bank account opening",
    description:
      "Simplify operations and gain access to exclusive financing benefits with our SME & Corporate account openings.",
    href: "/sme-banking-services",
  },
  {
    title: "Personal Bank Account",
    description:
      "Simplify your financing with our Personal Bank Account service – hassle-free transactions, easy access, and personalized assistance.",
    href: "/personal-banking-services",
  },
  {
    title: "Mortgages & Property Finance",
    description:
      "Empowering your real estate ambitions with comprehensive property financing solutions crafted to suit your unique goals and aspirations.",
    href: "/property-finance",
  },
  {
    title: "Business loan",
    description:
      "Energize your business aspirations with our adaptable business loan solutions, offering the financing support you require to propel growth and achieve success.",
    href: "/business-loans",
  },
  {
    title: "Pos loan",
    description:
      "Boost your business with our Point of Sale (POS) financing solutions, crafted to bolster your cash flow and fuel your expansion in the ever-evolving retail landscape.",
    href: "/pos-loan",
  },
];

const SPECIALIZATIONS = [
  {
    title: "Flexible Business Loans",
    description:
      "Tailored financing solutions designed to address the distinct needs of businesses, offering flexibility and support for sustainable growth.",
  },
  {
    title: "Efficient Application Process",
    description:
      "Our streamlined and hassle-free application processes are tailored to save time and simplify the financing experience for our clients.",
  },
  {
    title: "Competitive Interest Rates",
    description:
      "Experience competitive financing rates designed to enhance cost-effectiveness and support businesses in achieving their goals with Lenders Global Consulting Services Inc.",
  },
];

const WHY_CARDS = [
  {
    title: "Expertise",
    description:
      "Benefit from the knowledge and experience of our seasoned financial advisors who have a deep understanding of the UAE market.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "We prioritize your needs and objectives, ensuring that our recommendations are always in your best interest.",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear, honest communication is at the heart of our service philosophy, ensuring you are informed every step of the way.",
  },
  {
    title: "Commitment to Excellence",
    description:
      "We are dedicated to achieving excellence in every facet of our service, from the initial consultation to continuous support.",
  },
];

const FINANCE_FAQS: FaqItem[] = [
  {
    id: "types-of-finance",
    question: "What types of finance services does Lenders Global Consulting Services Inc offer?",
    answer:
      "Lenders Global Consulting Services Inc provides a wide range of finance services in UAE, including financial planning, mortgage process, business bank account opening, corporate finance, and wealth management. Our services are tailored to meet the unique needs of individuals and businesses in the UAE.",
  },
  {
    id: "financial-planning",
    question:
      "How can Lenders Global Consulting Services Inc help me with financial planning in the UAE?",
    answer:
      "Our consultants review your income, cash flow, and long-term goals, then design a customized roadmap covering savings, property financing, debt structuring, and banking solutions.",
  },
  {
    id: "corporate-finance-uae",
    question:
      "Why should I choose Lenders Global Consulting Services Inc for my corporate finance needs in the UAE?",
    answer:
      "With 17+ years of UAE banking expertise and access to 13+ local and international financial institutions, we secure competitive terms, reduce compliance friction, and speed up approvals.",
  },
  {
    id: "get-started-finance",
    question:
      "How do I get started with Lenders Global Consulting Services Inc's finance services in UAE?",
    answer:
      "Call us at +971 4280 7832, reach out via WhatsApp, or submit an inquiry on our Contact Us page to schedule a consultation with our specialists.",
  },
  {
    id: "individuals-and-businesses",
    question:
      "Is Lenders Global Consulting Services Inc suitable for both individuals and businesses in the UAE?",
    answer:
      "Yes. We serve both individual clients (personal banking, mortgages, property finance) and SMEs or corporate entities (corporate bank accounts, business loans, POS financing).",
  },
];

export default function FinanceServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner title="Finance Services in UAE" currentPage="Services" />

        {/* Intro + Comprehensive Finance Services */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[820px] mx-auto text-center">
              <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#21b2bb]">
                COMPREHENSIVE FINANCE SERVICES
              </p>
              <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                Expert Finance Services in UAE by Lenders Global Consulting Services Inc
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                Welcome to Lenders Global Consulting Services Inc, your trusted partner for expert
                finance services in UAE. We understand that navigating the
                complexities of finance can be daunting, whether you&apos;re an
                individual looking for personal financial solutions or a
                business seeking strategic financial advice. At Lenders Global Consulting Services
                Financing, we specialize in delivering personalized financial
                consulting services tailored to meet your unique needs.
              </p>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                Our team of seasoned financial experts is dedicated to providing
                comprehensive solutions that empower you to achieve your
                financial goals with confidence. From financial planning and
                mortgage process to business account opening and corporate
                finance, we offer a wide range of services designed to optimize
                your financial outcomes.
              </p>
            </div>

            {/* 5 Core Service Cards */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {CORE_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-[4px] bg-white hover:bg-[#1bb1ba] p-8 shadow-[0_10px_35px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_45px_rgba(27,177,186,0.28)] border border-slate-100 hover:border-[#1bb1ba] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="w-12 h-12 rounded-full bg-[#eef2f6] group-hover:bg-white flex items-center justify-center text-[#21b2bb] transition-colors">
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
                        <path d="M3 10l9-5 9 5H3z" />
                        <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18" />
                      </svg>
                    </div>
                    <h3 className="mt-5 text-[20px] font-bold text-[#141b24] group-hover:text-white leading-snug transition-colors">
                      <Link href={service.href}>{service.title}</Link>
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5b6573] group-hover:text-white/95 transition-colors">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#21b2bb] group-hover:text-white transition-colors"
                    >
                      <span>Read More</span>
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
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DO FOR YOU / Our Specialization */}
        <section className="bg-[#f8fafc] py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-[700px] mx-auto">
              <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#21b2bb]">
                WHAT WE DO FOR YOU
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold text-[#141b24]">
                Our Specialization
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {SPECIALIZATIONS.map((item) => (
                <article
                  key={item.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.06)] p-7 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#21b2bb]/10 text-[#21b2bb] flex items-center justify-center mx-auto">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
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
                  <h3 className="mt-5 text-[18.5px] font-bold text-[#141b24]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#5b6573]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Tailored Strategies Callout */}
            <div className="mt-10 bg-white rounded-[6px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.06)] p-7 sm:p-9 text-center max-w-[920px] mx-auto">
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#141b24]">
                Tailored Strategies for Every Need
              </h3>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                We believe in a personalized approach to finance. By
                understanding your specific requirements and aspirations, we
                craft tailored strategies that align with your goals. Whether
                you&apos;re planning for a mortgage, or expanding your business,
                our customized solutions ensure that you receive the best
                possible guidance and support.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Lenders Global Consulting Services Inc? + Get Started Today */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[26px] sm:text-[32px] font-bold text-[#141b24]">
              Why Choose Lenders Global Consulting Services Inc?
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.07)] px-6 py-8 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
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
                  <h3 className="mt-5 text-[18px] font-bold text-[#141b24]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#5b6573]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Get Started Today */}
            <div className="mt-12 rounded-[6px] bg-[#f4f8fb] border border-slate-100 p-8 sm:p-10 text-center max-w-[920px] mx-auto">
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#141b24]">
                Get Started Today
              </h3>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                Take the first step towards securing your financial future with
                Lenders Global Consulting Services Inc. Contact us today to schedule a consultation
                with one of our experts and discover how we can help you
                achieve financial success in the UAE. Explore our comprehensive
                range of finance services in UAE and experience the difference
                with Lenders Global Consulting Services Inc. Your financial goals are within reach.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12px] font-semibold uppercase tracking-[0.06em] px-7 py-3.5 rounded-[4px] transition-colors shadow-sm"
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
            </div>
          </div>
        </section>

        <FaqSection eyebrow="FINANCE SERVICE IN UAE" items={FINANCE_FAQS} />

        <ReviewsSection />
        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
