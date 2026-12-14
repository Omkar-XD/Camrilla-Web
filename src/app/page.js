import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import TrustSection from "@/components/home/TrustSection";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import WhyCamrilla from "@/components/home/WhyCamrilla";
import AppShowcase from "@/components/home/AppShowcase";
import BrandBanner from "@/components/home/BrandBanner";
import PeekInside from "@/components/home/PeekInside";
import Testimonials from "@/components/home/Testimonials";
import BlogPreview from "@/components/home/BlogPreview";
import FAQ from "@/components/home/FAQ";
import DownloadCTA from "@/components/home/DownloadCTA";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1215]">
      <Navbar />
      <main className="flex-1">
        <div className="camrilla-hero-bg">
          <Hero />
          <TrustSection />
        </div>
        <Features />
        <HowItWorks />
        <WhyCamrilla />
        <AppShowcase />
        <BrandBanner />
        <PeekInside />
        <Testimonials />
        <BlogPreview />
        <FAQ />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  );
}
