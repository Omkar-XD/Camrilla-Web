"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TRUST_HIGHLIGHTS } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function TrustSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const items = section.querySelectorAll("[data-trust-card], [data-trust-dot]");
      if (!items.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(items, { opacity: 1, y: 0, scale: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-label="Camrilla key statistics"
      className="relative bg-gradient-to-b from-transparent via-white/70 to-white pt-14 pb-16 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12 lg:gap-16">
          {TRUST_HIGHLIGHTS.map((item, index) => (
            <Fragment key={item.label}>
              <div
                data-trust-card
                className="flex h-[132px] w-[184px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF4EB] via-[#FFF1F2] to-[#FCE9F2] px-6 py-4 text-center shadow-[0_10px_28px_rgba(204,19,78,0.04)] sm:h-[144px] sm:w-[210px] will-change-[opacity,transform]"
              >
                <p className="camrilla-gradient-text font-heading text-3xl font-extrabold tracking-tight sm:text-[2.25rem]">
                  {item.value}
                </p>
                <p className="mt-2 font-serif text-base font-medium text-[#1A1215] sm:text-lg">
                  {item.label}
                </p>
              </div>

              {index < TRUST_HIGHLIGHTS.length - 1 && (
                <span
                  data-trust-dot
                  aria-hidden="true"
                  className="camrilla-gradient hidden h-3.5 w-3.5 shrink-0 rounded-full sm:inline-block will-change-[opacity,transform]"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
