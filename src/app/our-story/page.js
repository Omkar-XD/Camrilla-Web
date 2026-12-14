import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import OurStoryTimeline from "@/components/our-story/OurStoryTimeline";
import heroStoryImg from "@/assets/story-image/camrilla_illustration_01_photographer_mountains.png";

export const metadata = {
  title: "Our Story — Know About Our Journey in Making of Camrilla",
  description:
    "How Camrilla started from a photography association seminar in Pune, evolved from Orderbook (2017), and became the First Photographer’s Personal Assistant App.",
};

export default function OurStoryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF9] font-poppins text-[#1A1215]">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Hero Header matching reference */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5F2] via-[#FFF9F7] to-[#FFFBF9] pt-28 pb-10 sm:pt-32 sm:pb-12">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
            <div className="relative z-10 md:col-span-6">
              <p className="font-poppins text-xs font-bold tracking-[0.22em] text-[#CC134E] uppercase">
                OUR STORY
              </p>
              <h1 className="mt-3 font-serif text-3xl leading-[1.12] font-bold italic text-[#1A1215] sm:text-5xl lg:text-[3.35rem]">
                Know about our journey in making of{" "}
                <span className="camrilla-gradient-text">Camrilla</span>
              </h1>
              <div
                aria-hidden="true"
                className="mt-4 h-[2.5px] w-16 rounded-full bg-[#F28C8F]"
              />
            </div>

            {/* Right-side photographer & mountain horizon illustration (large & spanning right) */}
            <div className="flex justify-center md:col-span-6 md:justify-end">
              <Image
                src={heroStoryImg}
                alt="Photographer looking through camera toward mountain horizon"
                className="h-auto w-full max-w-[440px] mix-blend-multiply sm:max-w-[500px] lg:max-w-[560px]"
                priority
              />
            </div>
          </div>
        </section>

        {/* Winding 7-Beat Editorial Story Timeline */}
        <OurStoryTimeline />

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
