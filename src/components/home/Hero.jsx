import HeroAnimation from "@/components/home/HeroAnimation";
import { HERO_COPY } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="camrilla-hero-bg relative w-full overflow-x-clip"
    >
      {/* Centered Two-Line Editorial Serif Headline */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-24 pb-0 text-center sm:px-6 sm:pt-28 lg:px-8">
        <h1
          id="hero-heading"
          className="font-serif text-[2.3rem] leading-[1.15] font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-[3.25rem] md:text-[3.75rem] lg:text-[4.25rem] lg:leading-[1.14]"
        >
          <span className="block">{HERO_COPY.headlineLine1}</span>
          <span className="mt-1.5 block sm:mt-2.5">
            <span className="camrilla-gradient mr-2 inline-block rounded-lg px-3.5 py-0.5 text-white shadow-md shadow-[#CC134E]/20 sm:mr-3 sm:rounded-xl sm:px-5 sm:py-1">
              {HERO_COPY.headlineLine2Highlight}
            </span>
            <span>{HERO_COPY.headlineLine2Suffix}</span>
          </span>
        </h1>
      </div>

      {/* Large Perspective Smartphone & Scroll-Driven Showcase */}
      <HeroAnimation />
    </section>
  );
}
