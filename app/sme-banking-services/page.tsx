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
  title:
    "SME Banking Services & Corporate Bank Account Opening | Lenders Global Consulting Services Inc",
  description:
    "Expert SME banking services and corporate bank account opening in the UAE. Tailored bank matching, expedited documentation support, and flexible account options.",
};

const HIGHLIGHTS = [
  { label: "Personalized Consultation", accent: false },
  { label: "Flexible Account Options", accent: false },
  { label: "Expedited Processing", accent: false },
  { label: "Comprehensive Support", accent: true },
];

const WHY_CARDS = [
  {
    title: "Expertise",
    description:
      "Our team of banking consultants possesses extensive knowledge and experience in SME banking, ensuring you receive the best advice and solutions.",
  },
  {
    title: "Personalized Service",
    description:
      "We understand that every business is unique. Our services are tailored to meet your specific needs and objectives.",
  },
  {
    title: "Trustworthy Advice",
    description:
      "We pride ourselves on providing transparent and trustworthy financial advice, building long-term relationships with our clients.",
  },
  {
    title: "Proven Track Record",
    description:
      "Lenders Global Consulting Services Inc has a proven track record of helping SMEs achieve their financial goals and thrive in competitive markets.",
  },
];

const SME_FAQS: FaqItem[] = [
  {
    id: "what-are-sme-banking",
    question: "What are SME banking services?",
    answer:
      "SME banking services are financial services specifically designed to meet the needs of small and medium-sized enterprises. These services include business loans, cash flow management, financial planning, and risk management.",
  },
  {
    id: "why-sme-important",
    question: "Why are SME banking services important?",
    answer:
      "Dedicated SME banking services separate corporate finances from personal accounts, strengthen credibility with clients and suppliers, streamline WPS payroll and international settlements, and unlock access to working capital and trade credit.",
  },
  {
    id: "how-lenders-helps-sme",
    question:
      "How can Lenders Global Consulting Services Inc help my business with SME banking services?",
    answer:
      "We assess your business structure, jurisdiction (Mainland or Free Zone), and turnover profile, match you with the right UAE bank, prepare and verify all KYC/compliance documents, and guide your corporate account opening through to activation.",
  },
  {
    id: "what-makes-different-sme",
    question:
      "What makes Lenders Global Consulting Services Inc different from other banking consultants?",
    answer:
      "With 17+ years of UAE banking experience and partnerships across 13+ local and international financial institutions, we minimize compliance delays and secure account options aligned with your operating model.",
  },
  {
    id: "how-to-start-sme",
    question:
      "How do I get started with Lenders Global Consulting Services Inc's SME banking services?",
    answer:
      "Call us on +971 4280 7832, reach out via WhatsApp, or submit an inquiry on our Contact Us page. Our SME banking specialists will schedule a consultation right away.",
  },
];

export default function SmeBankingServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner
          title="SME Banking Services & Corporate Bank Account Opening"
          currentPage="SME & Corporate Bank account opening"
        />

        {/* More Details / SME Banking Services */}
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
                  SME Banking Services &amp; Corporate Bank Account Opening
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    Unlock the full potential of your business with Lenders Global Consulting Services
                    Financing&apos;s expert SME Banking Services. At Lenders Global Consulting Services
                    Financing, we specialize in providing top-notch financial
                    advice tailored to the unique needs of small and
                    medium-sized enterprises (SMEs). Our experienced banking
                    consultants are dedicated to help your business achieve its
                    financial goals with precision and efficiency.
                  </p>

                  <p>
                    SME banking services often provide access to a range of
                    financing options, including loans, overdrafts, and invoice
                    financing, to help businesses access the capital they need to
                    grow. When looking for an SME banking provider, be sure to
                    compare the offerings of different banks to find the best
                    fit for your business needs.
                  </p>

                  <p>
                    Lenders Global Consulting Services Inc provides the best SME Banking solutions in
                    UAE. We offer business tools and resources to help small
                    business owners manage their finances more effectively. Take
                    advantage of these tools to streamline your financial
                    management processes.
                  </p>

                  <p>
                    When it comes to opening a corporate bank account, there are
                    a few key factors to consider. First and foremost,
                    you&apos;ll need to choose the right bank that offers
                    services tailored to the needs of SMEs. Look for banks that
                    specialize in providing{" "}
                    <Link
                      href="/"
                      className="text-[#21b2bb] hover:underline font-medium"
                    >
                      banking solutions
                    </Link>{" "}
                    for small businesses, as they will have the expertise and
                    resources to support your company&apos;s growth.
                  </p>

                  <p>
                    In addition to choosing the right bank, you&apos;ll also
                    need to provide the necessary documentation to open a
                    corporate bank account. This typically includes your
                    business registration documents, company incorporation
                    certificate, and proof of identity for all company
                    directors. Be prepared to go through a thorough due
                    diligence process, as banks are required to verify the
                    legitimacy of your business before opening an account.
                  </p>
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
                          src="/images/reference/BAOS-1.png"
                          alt="Corporate bank account opening consultation in Dubai"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="hidden sm:block absolute -bottom-5 right-3 w-28 h-20 rounded-[6px] overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                        <Image
                          src="/images/reference/BAOS-2.png"
                          alt="Verified SME corporate documentation"
                          fill
                          sizes="120px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>

                    <div className="relative w-[72%] aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                      <Image
                        src="/images/reference/BAOS-3.png"
                        alt="SME banking advisors supporting UAE companies"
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

        {/* Why Choose Lenders Global Consulting Services Inc for SME Banking Services? */}
        <section className="bg-white pb-16 md:pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
              Why Choose Lenders Global Consulting Services Inc for SME Banking Services?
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
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 10l9-5 9 5H3z" />
                      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18" />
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

        {/* SME Banking Services FAQ */}
        <FaqSection eyebrow="SME BANKING SERVICES" items={SME_FAQS} />

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
