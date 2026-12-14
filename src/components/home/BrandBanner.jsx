"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import appLogo from "@/assets/logo/app-logo.webp";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import { BRAND_BANNER_COPY } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BANNER_PILLS = ["Assignments", "Leads Manager", "Due Reminders", "Smart Receipts"];

export default function BrandBanner() {
  const bannerRef = useRef(null);

  useGSAP(
    () => {
      const banner = bannerRef.current;
      if (!banner) return;

      const inner = banner.querySelector("[data-banner-inner]");
      if (!inner) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(inner, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: banner,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: bannerRef }
  );

  return (
    <section
      ref={bannerRef}
      aria-labelledby="brand-banner-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#2B0C18] via-[#4A0F28] to-[#7B1239] py-18 text-white sm:py-24"
    >
      {/* Subtle concentric camera-aperture rings & Camrilla glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#FB6130]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#E63849]/25 blur-3xl"
      />

      <div
        data-banner-inner
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8 will-change-[opacity,transform]"
      >
        <Image
          src={appLogo}
          alt="Camrilla app icon"
          width={60}
          height={60}
          className="h-15 w-15 rounded-2xl object-contain shadow-xl shadow-black/30 ring-2 ring-white/20"
        />

        <h2
          id="brand-banner-heading"
          className="mt-5 font-serif text-3xl leading-tight font-normal italic tracking-[-0.015em] text-white sm:text-4xl lg:text-[3.1rem]"
        >
          {BRAND_BANNER_COPY.headingPrefix}{" "}
          <span className="text-[#FFD0BE]">
            {BRAND_BANNER_COPY.headingHighlight}
          </span>
        </h2>

        <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#FFB299] uppercase sm:text-[13px]">
          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
          <span>{BRAND_BANNER_COPY.eyebrow}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
        </p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
          {BRAND_BANNER_COPY.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {BANNER_PILLS.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-xs"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <AndroidDownloadButton />
        </div>
      </div>
    </section>
  );
}
