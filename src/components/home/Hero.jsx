import HeroAnimation from "@/components/home/HeroAnimation";
import { HERO_COPY } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-x-clip"
    >
      {/* Centered Two-Line Editorial Serif Headline */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 pt-28 pb-2 text-center sm:px-6 sm:pt-32 sm:pb-3 lg:px-8">
        <h1
          id="hero-heading"
          className="font-serif text-[2.35rem] leading-[1.16] font-normal italic tracking-[-0.01em] text-[#221A1D] sm:text-[3.3rem] md:text-[3.85rem] lg:text-[4.3rem] lg:leading-[1.15]"
        >
          <span className="block">
            <span>{HERO_COPY.headlineLine1}</span>
            <span className="ml-2.5 inline-block -skew-x-12 rounded-[3px] bg-gradient-to-r from-[#FB6130]/90 via-[#E63849]/90 to-[#CC134E]/90 px-4 py-0.5 text-white shadow-sm shadow-[#CC134E]/15 sm:ml-3.5 sm:px-6 sm:py-0.5">
              <span className="inline-block skew-x-12">Photography</span>
            </span>
          </span>
          <span className="mt-1.5 block sm:mt-2">
            Business Management App
          </span>
        </h1>
      </div>

      {/* Large Perspective Smartphone & Scroll-Driven Showcase */}
      <HeroAnimation />
    </section>
  );
}
