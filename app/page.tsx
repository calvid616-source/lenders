import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StatsBanner } from "@/components/StatsBanner";
import { PartnersSection } from "@/components/PartnersSection";
import { ClientsWordsSection } from "@/components/ClientsWordsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { WorkProcessSection } from "@/components/WorkProcessSection";
import { FaqSection } from "@/components/FaqSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogSection } from "@/components/BlogSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/" />
      <main className="flex-1">
        <HeroCarousel />
        <AboutSection />
        <ServicesSection />
        <StatsBanner />
        <PartnersSection />
        <WhyChooseSection />
        <WorkProcessSection />
        <FaqSection />
        <ClientsWordsSection />
        <ReviewsSection />
        <BlogSection />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
