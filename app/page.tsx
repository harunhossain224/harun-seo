import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ToolsSection from "@/components/ToolsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import AuditFormSection from "@/components/AuditFormSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen dark:bg-[#092328] bg-[#f4f8f7] dark:text-gray-100 text-[#092328] flex flex-col overflow-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <CaseStudiesSection />
      <ToolsSection />
      <TestimonialsSection />
      <BlogSection />
      <AuditFormSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
