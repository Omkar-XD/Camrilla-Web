import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import TrustSection from "@/components/home/TrustSection";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1215]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
