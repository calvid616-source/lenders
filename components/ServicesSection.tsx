import React from "react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "business-account-opening",
    title: "Business Account Opening",
    description:
      "Opening a business account can be a complex and time-consuming process. Our experienced consultants simplify this process, ensuring a smooth and hassle-free experience. We guide you through every step, from selecting the right type of account to handling the necessary documentation, so you can focus on running your business.",
    icon: (
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 26h14" />
        <path d="M6 26V13l6-4 6 4v13" />
        <path d="M9.5 16.5h1M13.5 16.5h1M9.5 20.5h1M13.5 20.5h1" />
        <path d="M22.5 14.5c2.2 0 4 1.6 4 4.2 0 2.7-1.6 5.3-4 5.3s-4-2.6-4-5.3c0-2.6 1.8-4.2 4-4.2z" />
        <path d="M21 14.5l-.8-2.2h4.6l-.8 2.2" />
        <path d="M22.5 18v3m-1-2.2c0-.5.4-.8 1-.8s1 .3 1 .8-.4.7-1 .9c-.6.2-1 .4-1 .9s.4.8 1 .8 1-.3 1-.8" />
      </svg>
    ),
  },
  {
    id: "business-loans-smes",
    title: "Business Loans for SMEs",
    description:
      "Since small and medium-sized businesses (SMEs) are the backbone of the economy, we recognize how crucial readily available financing is to their success. Our firm helps small and medium-sized enterprises obtain the best business loans with favorable terms and conditions.",
    icon: (
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="6" y="7" width="8" height="10" rx="1" />
        <path d="M8.5 10.5h3M8.5 13.5h3" />
        <rect x="17" y="9" width="8" height="8" rx="1" />
        <circle cx="21" cy="13" r="1.6" />
        <path d="M5 21.5h13.5c1.2 0 2.3.5 3.1 1.4l1.4 1.5c.6.6.1 1.6-.8 1.6H9.5c-1.5 0-2.9-.6-3.9-1.7L4 22.7c-.4-.4-.1-1.2.5-1.2z" />
      </svg>
    ),
  },
  {
    id: "loan-against-property",
    title: "Loan against Property",
    description:
      "Take benefits of our loans against property services to unlock the value of your property. We assist you in leveraging your property to obtain the funding you require, whether it be for operating capital, growth, or any other business objective.",
    icon: (
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 13.5L16 6l9 7.5" />
        <path d="M9.5 12v8.5h13V12" />
        <circle cx="16" cy="14.5" r="3" />
        <path d="M16 13v3" />
        <path d="M6 23.5c2 1.8 4.4 2.5 7.5 2.5h9.2c1.2 0 2.3-.9 2.3-2 0-.9-.7-1.6-1.6-1.8l-5.4-.9" />
      </svg>
    ),
  },
  {
    id: "pos-loans",
    title: "POS Loans",
    description:
      "For companies that depend on credit card transactions, Point of Sale (POS) loans provide an easy way to finance their operations. We assist you in obtaining POS loans that, depending on your sales volume, offer quick and simple finance. For companies trying to manage inventory, increase cash flow, or pay for unexpected needs, this kind of funding may be perfect.",
    icon: (
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 text-[#21b2bb]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="13" y="8" width="12" height="17" rx="1.5" />
        <path d="M16 12h6M16 15.5h6M16 19h2.5M20.5 19H22M18 25v-3h2v3" />
        <circle cx="10.5" cy="11.5" r="4.5" fill="currentColor" fillOpacity="0.14" />
        <path d="M10.5 9.2v4.6M9.2 10.6c0-.6.6-1 1.3-1s1.3.4 1.3 1-.6.9-1.3 1-1.3.4-1.3 1 .6 1 1.3 1 1.3-.4 1.3-1" />
        <path d="M6 25h20" />
      </svg>
    ),
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      {/* Subtle pale curved background accent on the right matching the live design */}
      <div
        className="pointer-events-none absolute right-[-14%] top-[24%] w-[520px] h-[520px] md:w-[680px] md:h-[680px] rounded-full bg-[#f4f7fc]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="max-w-[740px] mx-auto text-center">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#21b2bb]">
            OUR FEATURED SERVICE - AS BEST BANKING CONSULTANTS IN UAE
          </p>

          <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#141b24] leading-[1.2] tracking-[-0.015em]">
            Comprehensive Banking
            <br />
            Consultants Services In Uae
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.72] text-[#5b6573]">
            We provide an extensive list of specialist financial services that
            meet your company&apos;s particular requirements. Our experienced
            consultants are committed to offering specialized solutions that
            support the growth of your company.
          </p>
        </div>

        {/* Service Cards Grid: 3 top cards + 4th card centered underneath on desktop */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-start">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className={`group rounded-[4px] bg-white hover:bg-[#1bb1ba] p-8 sm:p-9 shadow-[0_10px_35px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_45px_rgba(27,177,186,0.28)] border border-slate-100/80 hover:border-[#1bb1ba] transition-all duration-300 hover:-translate-y-1 ${
                index === 3 ? "lg:col-start-2" : ""
              }`}
            >
              {/* Circular Icon Badge */}
              <div className="w-14 h-14 rounded-full bg-[#eef2f6] group-hover:bg-white flex items-center justify-center transition-colors duration-300">
                {service.icon}
              </div>

              {/* Card Title */}
              <h3 className="mt-6 text-[20px] sm:text-[21px] font-bold text-[#141b24] group-hover:text-white leading-[1.3] transition-colors duration-300">
                {service.title}
              </h3>

              {/* Card Description */}
              <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5b6573] group-hover:text-white/95 transition-colors duration-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
