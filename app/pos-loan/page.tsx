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
  title: "POS Loan in UAE | Lenders Global Consulting Services Inc",
  description:
    "Transform your business with specialized POS loans in UAE. Quick working capital based on daily point-of-sale card transactions with flexible repayment.",
};

const HIGHLIGHTS = [
  { label: "Seamless Integration", accent: false },
  { label: "Quick Access to Funds", accent: false },
  { label: "Flexible Repayment Options", accent: false },
  { label: "Competitive Interest Rates", accent: true },
];

const WHY_CARDS = [
  {
    title: "Customized Financial Solutions",
    description:
      "We offer tailored POS loan solutions that cater to the specific needs of your business.",
  },
  {
    title: "Expert Financial Advice",
    description:
      "Our team of experienced banking consultants provides personalized advice to help you make informed financial decisions.",
  },
  {
    title: "Quick and Easy Process",
    description:
      "We streamline the loan application process, ensuring a hassle-free experience from start to finish.",
  },
  {
    title: "Competitive Interest Rates",
    description:
      "Benefit from our competitive rates, designed to keep your costs low and your profits high.",
  },
  {
    title: "Flexible Repayment Terms",
    description:
      "Our flexible repayment options are structured to align with your business's cash flow.",
  },
];

const BENEFITS = [
  {
    title: "Enhanced Cash Flow",
    description:
      "Improve your cash flow by converting your daily sales into immediate working capital.",
  },
  {
    title: "Inventory Management",
    description:
      "Use the loan to stock up on inventory, ensuring you never run out of your best-selling items.",
  },
  {
    title: "Business Expansion",
    description:
      "Invest in expanding your business, whether it's opening a new location, upgrading your equipment, or increasing your marketing efforts.",
  },
  {
    title: "Operational Efficiency",
    description:
      "Cover your day-to-day operational expenses without the stress of financial constraints.",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Schedule a consultation with our financial experts to discuss your business needs.",
  },
  {
    number: "02",
    title: "Application",
    description:
      "Submit your loan application along with the necessary documentation.",
  },
  {
    number: "03",
    title: "Approval",
    description:
      "Our team will review your application and provide a decision quickly.",
  },
  {
    number: "04",
    title: "Disbursement",
    description:
      "Once approved, the loan amount will be disbursed directly to your business account.",
  },
];

const POS_FAQS: FaqItem[] = [
  {
    id: "what-is-pos-loan",
    question: "What is a POS loan?",
    answer:
      "A POS loan is a type of financing that allows businesses to receive working capital based on their daily sales processed through their point-of-sale (POS) system.",
  },
  {
    id: "how-apply-pos",
    question: "How can I apply for a POS loan with Lenders Global Consulting Services Inc?",
    answer:
      "You can apply by calling us on +971 4280 7832, messaging us on WhatsApp, or submitting your details through our Contact Us page. Our consultants will review your monthly POS turnover and match you with the best UAE lender.",
  },
  {
    id: "documents-pos",
    question: "What documents are required for a POS loan application?",
    answer:
      "Typically you will need your valid UAE Trade License, MOA/AOA, Emirates ID and passport copies of partners, 6 to 12 months of corporate bank statements, and recent POS merchant settlement statements.",
  },
  {
    id: "approval-time-pos",
    question: "How long does it take to get a POS loan approved?",
    answer:
      "Once complete documentation and POS settlement statements are submitted, initial credit assessment and approvals are typically completed within a few business days.",
  },
  {
    id: "fees-pos",
    question: "Are there any fees associated with a POS loan?",
    answer:
      "Lenders may apply a standard bank processing fee and profit/interest rate depending on your facility amount and tenure. Lenders Global Consulting Services Inc provides a clear, transparent breakdown before you commit.",
  },
  {
    id: "expand-business-pos",
    question: "Can I use a POS loan to expand my business?",
    answer:
      "Yes. POS loans are widely used by UAE retail, F&B, healthcare, and hospitality businesses to purchase inventory, renovate branches, upgrade equipment, or open new locations.",
  },
];

export default function PosLoanPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/services" />

      <main className="flex-1">
        <PageBanner title="Pos Loan" currentPage="Pos loan" />

        {/* More Details / Transform Your Business */}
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
                  Transform Your Business with a POS Loan in UAE
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    Running a business in the UAE requires not just passion and
                    dedication, but also the right financial tools to keep your
                    operations smooth and efficient. At Lenders Global Consulting Services Inc, we
                    understand the unique challenges businesses face. That&apos;s
                    why we offer specialized POS loans in UAE, designed to
                    provide you with the working capital you need to grow and
                    succeed.
                  </p>

                  <p>
                    A POS loan, also known as POS financing, is a type of
                    short-term loan that allows you to split the cost of a
                    purchase into smaller, more manageable payments. It&apos;s
                    offered by lenders like banks, credit unions, and even some
                    retailers directly at the point of sale (POS), which is
                    typically the checkout counter.
                  </p>

                  <p className="font-semibold text-[#141b24]">
                    POS loans in the UAE are particularly attractive to
                    businesses for a few reasons:
                  </p>

                  <ul className="space-y-2.5 list-disc pl-5">
                    <li>
                      <strong className="text-[#141b24]">
                        Easy access to capital:
                      </strong>{" "}
                      Unlike some traditional business loans,{" "}
                      <Link
                        href="/contact"
                        className="text-[#21b2bb] hover:underline font-medium"
                      >
                        POS financing
                      </Link>{" "}
                      doesn&apos;t always require a lot of paperwork or
                      collateral. This makes it easier for businesses, especially
                      startups or those with limited resources, to access the
                      funds they need.
                    </li>
                    <li>
                      <strong className="text-[#141b24]">
                        Repayment based on sales:
                      </strong>{" "}
                      A key advantage is that POS loans are often repaid through
                      automatic deductions from a business&apos;s daily POS
                      machine transactions. This provides a convenient and
                      predictable way to manage repayments without straining
                      cash flow.
                    </li>
                    <li>
                      <strong className="text-[#141b24]">
                        Potential for larger loans:
                      </strong>{" "}
                      Some UAE banks offer POS financing with loan amounts
                      reaching up to six times a business&apos;s average monthly
                      transactions. This can be helpful for businesses looking
                      to invest in inventory, expand operations, or cover other
                      business needs.
                    </li>
                  </ul>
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
                  For more information or to start your application process,
                  contact Lenders Global Consulting Services Inc today. Let us help you take your
                  business to the next level with our specialized POS loan in
                  UAE.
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
                          src="/images/reference/pos-2.png"
                          alt="POS loan consultation for UAE retail and hospitality businesses"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="hidden sm:block absolute -bottom-5 right-3 w-28 h-20 rounded-[6px] overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                        <Image
                          src="/images/reference/pos-1.png"
                          alt="Approved POS financing documentation"
                          fill
                          sizes="120px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>

                    <div className="relative w-[72%] aspect-[16/10] rounded-[6px] overflow-hidden bg-slate-100 shadow-md">
                      <Image
                        src="/images/reference/pos-3.png"
                        alt="Business owners reviewing POS turnover financing options"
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

        {/* Why Choose Lenders Global Consulting Services Inc for Your POS Loan in UAE? */}
        <section className="bg-[#f8fafc] py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[760px] mx-auto text-center">
              <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
                Why Choose Lenders Global Consulting Services Inc for Your POS Loan in UAE?
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5b6573]">
                At Lenders Global Consulting Services Inc, we believe in empowering businesses with
                the financial advice and solutions they need to thrive. Our POS
                loan services are tailored to meet the diverse needs of
                businesses across various industries. Here&apos;s why Lenders Global Consulting Services
                Financing stands out:
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CARDS.map((card) => (
                <article
                  key={card.title}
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
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5b6573] group-hover:text-white/95 transition-colors">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How a POS Loan Can Benefit Your Business? */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[700px] mx-auto text-center">
              <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#141b24] leading-snug">
                How a POS Loan Can Benefit Your Business?
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15px] text-[#5b6573]">
                A POS loan in UAE can be a game-changer for your business.
                Here&apos;s how:
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((item) => (
                <article
                  key={item.title}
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
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#141b24]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#5b6573]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process (01 - 04) */}
        <section className="bg-[#f8fafc] py-16 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-[600px] mx-auto">
              <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#21b2bb]">
                WORK PROCESS
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold text-[#141b24]">
                Our Process
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-[6px] p-7 text-center shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100 flex flex-col items-center"
                >
                  <span className="w-14 h-14 rounded-full bg-[#21b2bb] text-white text-[18px] font-bold flex items-center justify-center shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-[18px] font-bold text-[#141b24]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5b6573]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* POS Loan Frequently Asked Questions */}
        <FaqSection eyebrow="POS LOAN" items={POS_FAQS} />

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
