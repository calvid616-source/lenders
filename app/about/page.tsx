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
    "Learn about Lenders Global Consulting Services Inc, our 15+ years of UAE banking expertise, our mission, vision, values, and business account opening solutions.",
};

const BENEFITS = [
  {
    title: "Professionalism and Credibility",
    text: "A dedicated business account separates personal and business finances, enhancing your company's credibility.",
  },
  {
    title: "Efficient Financial Management",
    text: "Facilitates smooth financial operations, including receiving payments, managing expenses, and tracking cash flow.",
  },
  {
    title: "Access to Banking Services",
    text: "Enables access to various banking services such as loans, credit facilities, and digital banking tools.",
  },
  {
    title: "Regulatory Compliance",
    text: "Helps ensure compliance with UAE's business regulations and financial reporting requirements.",
  },
  {
    title: "Tax Benefits",
    text: "Provides a structured approach to managing funds and leveraging tax benefits offered in the UAE.",
  },
];

const PILLARS = [
  {
    title: "Our Mission",
    description:
      "Our mission at Lenders Global Consulting Services Inc is to provide unique and easily accessible financial solutions that promote the expansion and prosperity of businesses. Our mission is to help companies of all sizes reach their full potential by providing specialized financial products, professional assistance, and consistent assistance.",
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
      "Our vision is to be the world's top financial partner for business. We aim to establish an environment that promotes business growth, innovation, and success. We want to change the financial services industry by utilizing modern technology and extensive industry knowledge to make sure that every company has the means to thrive.",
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
    title: "Our value",
    description:
      "We uphold the highest standards of integrity in all our actions. Trust and transparency are the cornerstones of our relationships with clients, partners, and employees. We believe in honest communication and ethical practices that build long-term trust and credibility.",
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

        {/* One Stop Solution & Benefits Section */}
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
                    Lenders Global FINANCING- YOUR BUSINESS ACCOUNT OPENING PARTNER IN UAE
                  </span>
                </div>

                <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  One Stop Solution For
                  <br />
                  Business Account Opening
                  <br />
                  In UAE
                </h2>

                <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <p>
                    Opening a business account in the UAE is a crucial step for
                    any company, whether you&apos;re a startup or an established
                    enterprise. It provides a foundation for managing your
                    finances, conducting transactions, and accessing banking
                    services tailored to business needs. A business account not
                    only facilitates smooth financial operations but also
                    enhances your company&apos;s credibility and professionalism.
                  </p>

                  <p>
                    The company was officially formed in December 2021. However,
                    the promoter and owner of the company is an Ex-banker in
                    Dubai, UAE and have banking experience of more than 15
                    years. Therefore, our 100% success rates come from this
                    experience and our dedication to provide best services to
                    each of our clients.
                  </p>
                </div>

                <h3 className="mt-10 text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#141b24] leading-[1.25] tracking-[-0.01em]">
                  Importance and Benefits of Opening a Business Account in UAE
                </h3>

                <p className="mt-4 text-[14.5px] sm:text-[15px] text-[#5b6573]">
                  Opening a business account in the UAE offers several
                  advantages:
                </p>

                <ol className="mt-4 space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5b6573] list-decimal pl-5">
                  {BENEFITS.map((benefit) => (
                    <li key={benefit.title}>
                      <strong className="font-bold text-[#334155]">
                        {benefit.title}:
                      </strong>{" "}
                      {benefit.text}
                    </li>
                  ))}
                </ol>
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

        {/* Why Choose Us - Experience and Expertise */}
        <section className="bg-white py-12 md:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6">
                <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#21b2bb]">
                  BUSINESS ACCOUNT OPENING IN UAE
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
                  Why Choose Us
                </h2>
                <h3 className="mt-4 text-[18px] sm:text-[20px] font-bold text-[#4b5563]">
                  Experience and Expertise
                </h3>

                <div className="mt-5 space-y-6 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#5b6573]">
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="font-bold text-[#4b5563] mb-1.5">
                      Extensive Knowledge of the UAE Market:
                    </h4>
                    <p>
                      We provide a deep understanding of the local market
                      motion, banking rules, and company requirements, having
                      worked in the financial industry of the United Arab
                      Emirates for many years. Our proficiency enables us to
                      offer accurate and relevant guidance customized to your
                      requirements.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-[#4b5563] mb-1.5">
                      Proven Track Record:
                    </h4>
                    <p>
                      Our success stories speak for themselves. We have assisted
                      numerous businesses in opening accounts seamlessly,
                      ensuring they meet all legal and regulatory requirements.
                      Our clients&apos; satisfaction and continued trust are a
                      testament to our reliability and effectiveness.
                    </p>
                  </div>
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
                    Personalized Approach
                  </h4>
                </div>

                <div className="bg-[#f4f7fc] rounded-[4px] py-10 px-6 text-center flex flex-col items-center justify-center">
                  <Image src="/images/reference/23-1.png" alt="" width={38} height={38} />
                  <h4 className="mt-5 text-[16.5px] font-bold text-[#141b24]">
                    Transparency and Integrity
                  </h4>
                </div>

                <div className="sm:col-span-2 sm:w-[calc(50%-12px)] sm:mx-auto bg-[#f4f7fc] rounded-[4px] py-10 px-6 text-center flex flex-col items-center justify-center">
                  <Image src="/images/reference/24-1.png" alt="" width={38} height={38} />
                  <h4 className="mt-5 text-[16.5px] font-bold text-[#141b24] leading-snug">
                    Comprehensive Financing Services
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
