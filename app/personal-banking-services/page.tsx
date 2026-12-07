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
  title: "Personal Bank Services | Lenders Global Consulting Services Inc",
  description:
    "Personal banking consultants in UAE helping you open personal bank accounts, optimize savings, and secure competitive personal financing and mortgage advice.",
};

const HIGHLIGHTS = [
  { label: "Customizable Account Options", accent: false },
  { label: "Enhanced Security Measures", accent: false },
  { label: "Convenient Digital Tools", accent: false },
  { label: "Competitive Interest Rates", accent: true },
];

const WHY_CARDS = [
  {
    title: "Personalized Financial Advice",
    description:
      "Our expert consultants take the time to understand your financial situation and goals, offering tailored advice for your needs.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        className="w-11 h-11 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="12" />
        <path d="M20 5v3M20 32v3M5 20h3M32 20h3M9.4 9.4l2.1 2.1M28.5 28.5l2.1 2.1M30.6 9.4l-2.1 2.1M11.5 28.5l-2.1 2.1" />
        <circle cx="20" cy="17" r="3.2" />
        <path d="M14.5 25c0-2.5 2.4-4 5.5-4s5.5 1.5 5.5 4" />
      </svg>
    ),
  },
  {
    title: "Comprehensive Solutions",
    description:
      "From savings accounts to personal loans and mortgage advice, we provide a full spectrum of personal banking solutions.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        className="w-11 h-11 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 31v-3.5c-2.8-1.8-4.5-5-4.5-8.5 0-5.8 4.7-10.5 10.5-10.5S30.5 13.2 30.5 19c0 3.2-1.4 6.1-3.7 8l1.2 4H14z" />
        <rect x="16" y="13.5" width="7.5" height="7.5" rx="1" />
        <path d="M19.8 13.5v7.5M16 17.2h7.5" />
      </svg>
    ),
  },
  {
    title: "Customer-Centric Approach",
    description:
      "Your satisfaction is our priority. We offer flexible solutions and are always ready to assist with any personal banking inquiry.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        className="w-11 h-11 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="20" cy="17.5" r="2.5" />
        <path d="M16.5 25v-3c0-1.5 1.5-2.5 3.5-2.5s3.5 1 3.5 2.5v3" />
        <circle cx="20" cy="8" r="1.8" />
        <circle cx="20" cy="31" r="1.8" />
        <circle cx="8.5" cy="19.5" r="1.8" />
        <circle cx="31.5" cy="19.5" r="1.8" />
        <circle cx="11.5" cy="11.5" r="1.8" />
        <circle cx="28.5" cy="11.5" r="1.8" />
        <circle cx="11.5" cy="27.5" r="1.8" />
        <circle cx="28.5" cy="27.5" r="1.8" />
        <path d="M20 9.8v3M20 26v3.2M10.3 19.5h3.5M26.2 19.5h3.5" />
      </svg>
    ),
  },
  {
    title: "Trust And Transparency",
    description:
      "We believe in building long-term relationships based on trust. Our services are transparent, and we prioritize your best interests.",
    icon: (
      <svg
        viewBox="0 0 40 40"
        className="w-11 h-11 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="20" cy="11.5" r="3.5" />
        <path d="M18.6 11.5l1 1 2-2" />
        <path d="M8 20.5l5.5-3.5 5 3.5 5-3.5 5.5 3.5" />
        <path d="M10.5 22.5l6.5 5.5c1 .8 2.4.8 3.4 0l6.6-5.5" />
        <path d="M13.5 25l3-2.5M26.5 25l-3-2.5" />
      </svg>
    ),
  },
];

const PERSONAL_FAQS: FaqItem[] = [
  {
    id: "what-are-personal-banking",
    question: "What are personal banking services?",
    answer:
      "Personal banking services include a range of financial products and advice tailored to individual needs, such as savings accounts, personal loans, and property mortgage advice.",
  },
  {
    id: "how-lenders-helps",
    question: "How can Lenders Global Consulting Services Inc help with my personal banking needs?",
    answer:
      "Our consultants evaluate your residency status, income profile, and financial goals, then match you with leading UAE banks offering competitive account tiers, personal loans, or mortgage options.",
  },
  {
    id: "what-makes-different",
    question:
      "What makes Lenders Global Consulting Services Inc different from other banking consultants?",
    answer:
      "With 17+ years of UAE banking expertise and partnerships with 13+ local and international institutions, we deliver transparent comparisons, tailored documentation support, and faster approvals.",
  },
  {
    id: "how-to-start-personal",
    question:
      "How do I get started with Lenders Global Consulting Services Inc's personal banking services?",
    answer:
      "Simply call us at +971 4280 7832, reach out via WhatsApp, or submit a message on our Contact Us page. A dedicated consultant will guide you through every step.",
  },
];

export default function PersonalBankingServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner
          title="Personal Bank services"
          currentPage="Personal Bank Account"
        />

        {/* MORE DETAILS / Personal Bank Services Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Content */}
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

                <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  Personal Bank Services
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    At Lenders Global Consulting Services Inc, we understand that personal banking is
                    more than just managing money&mdash;it&apos;s about
                    achieving your financial goals and enhancing your quality of
                    life. As trusted banking consultants, we provide
                    personalized financial advice to help you make the most of
                    your resources. Our personal banking services are designed
                    to be straightforward, flexible, and centered on your unique
                    needs.
                  </p>

                  <p>
                    <Link
                      href="/contact"
                      className="text-[#21b2bb] hover:underline font-medium"
                    >
                      Personal banking consultants
                    </Link>{" "}
                    are experts in the field of personal finance, with a deep
                    understanding of all the various banking services and
                    products available to you. They can help you navigate the
                    complex world of personal banking, providing guidance and
                    advice tailored to your individual financial needs and
                    goals.
                  </p>

                  <p>
                    Before choosing a bank, take the time to research different
                    options and read reviews from other customers. Look for a
                    bank that has a reputation for excellent customer service
                    and a track record of meeting the needs of their clients.
                  </p>

                  <p>
                    Personal banking services take the time to understand your
                    unique financial situation and goals. Whether you&apos;re
                    saving for a big purchase, planning for retirement, or just
                    looking to better manage your day-to-day expenses, your
                    personal banker will work with you to create a customized
                    plan.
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

                <p className="mt-6 text-[14.5px] leading-[1.75] text-[#5b6573]">
                  Ready to take control of your financial future? Contact Lenders Global Consulting Services
                  Financing today and discover how our personal banking services
                  can make a difference in your life. Whether you need advice on
                  savings, loans, or investments, our expert consultants are
                  here to help.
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
                  {/* Light Blue Rounded Outline Frame */}
                  <div
                    className="pointer-events-none absolute right-0 top-0 bottom-12 left-16 rounded-[18px] border-2 border-[#e1ebf7]"
                    aria-hidden="true"
                  />

                  <div className="relative space-y-5">
                    {/* Top Main Photo + Small Bottom-Right Inset */}
                    <div className="relative">
                      <div className="relative w-full aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                        <Image
                          src="/images/reference/Untitled-design-78.png"
                          alt="Personal banking advisor reviewing account details"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="hidden sm:block absolute -bottom-5 right-3 w-28 h-20 rounded-[6px] overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                        <Image
                          src="/images/reference/Untitled-design-79.png"
                          alt="Approved personal financing application"
                          fill
                          sizes="120px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>

                    {/* Bottom Left Secondary Photo */}
                    <div className="relative w-[72%] aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                      <Image
                        src="/images/reference/Untitled-design-80.png"
                        alt="Personal banking client using digital tools"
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

        {/* Why Choose Lenders Global Consulting Services Inc For Personal Banking Services? */}
        <section className="bg-white pb-16 md:pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
              Why Choose Lenders Global Consulting Services Inc For Personal Banking Services?
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.08)] px-6 py-8 text-center flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
                >
                  <div>{card.icon}</div>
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

        {/* Personal Bank Services FAQ */}
        <FaqSection eyebrow="PERSONAL BANK SERVICES" items={PERSONAL_FAQS} />

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
