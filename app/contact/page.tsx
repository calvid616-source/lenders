import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "Contact Us | Lenders Global Consulting Services Inc",
  description:
    "Contact Lenders Global Consulting Services Inc at 28/1 King Faisal Road, Al Muqta 1, Umm Al Quwain for business bank account opening, SME loans, POS loans, and corporate financing.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/contact" />

      <main className="flex-1">
        <PageBanner title="Contact Us" currentPage="Contact Us" />

        {/* Contact Info Card + Leave a Message Form */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              {/* Left Contact Details Card */}
              <div className="lg:col-span-6 bg-[#edf1f5] rounded-[4px] p-8 sm:p-10">
                <h2 className="text-[26px] sm:text-[30px] font-bold text-[#141b24] leading-tight">
                  Contact Us
                </h2>
                <p className="mt-2 text-[14.5px] text-[#5b6573]">
                  Reach Out for Assistance and Support
                </p>

                <div className="mt-8 divide-y divide-slate-300/80 text-[14px] text-[#334155]">
                  <div className="pb-5">
                    <h3 className="text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#141b24]">
                      OFFICE TIME
                    </h3>
                    <p className="mt-2 leading-[1.7]">
                      Monday To Friday
                      <br />
                      9:00 AM To 6:00 PM
                    </p>
                  </div>

                  <div className="py-5">
                    <h3 className="text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#141b24]">
                      OFFICE ADDRESS
                    </h3>
                    <address className="mt-2 not-italic leading-[1.7]">
                      28/1 King Faisal Road
                      <br />
                      Al Muqta 1
                      <br />
                      Umm Al Quwain, United Arab Emirates
                    </address>
                  </div>

                  <div className="pt-5">
                    <h3 className="text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#141b24]">
                      PHONE NUMBER
                    </h3>
                    <div className="mt-2 flex flex-col gap-1">
                      <a
                        href="tel:+971543341772"
                        className="hover:text-[#21b2bb] transition-colors w-fit"
                      >
                        +971 54 334 1772
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Leave a Message Form */}
              <div className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Embedded Map */}
        <section aria-label="Lenders Global Consulting Services Inc Office Location Map" className="w-full">
          <iframe
            title="Lenders Global Consulting Services Inc - 28/1 King Faisal Road, Al Muqta 1, Umm Al Quwain"
            src="https://maps.google.com/maps?q=28%2F1+King+Faisal+Road,+Al+Muqta+1,+Umm+Al+Quwain,+United+Arab+Emirates&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[380px] sm:h-[440px] border-0 block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
