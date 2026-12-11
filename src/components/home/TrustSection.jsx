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
      className="relative bg-gradient-to-b from-[#FFF0F3] via-[#FFF7F6] to-white pt-2 pb-12 sm:pt-4 sm:pb-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10 lg:gap-14">
          {TRUST_HIGHLIGHTS.map((item, index) => (
            <Fragment key={item.label}>
              <div
                data-trust-card
                className="flex h-[108px] w-[140px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF4EB] via-[#FFF1F1] to-[#FCE9F2] px-4 py-3 text-center sm:h-[116px] sm:w-[152px] will-change-[opacity,transform]"
              >
                <p className="camrilla-gradient-text font-heading text-2xl font-extrabold tracking-tight sm:text-[1.75rem]">
                  {item.value}
                </p>
                <p className="mt-1.5 font-serif text-sm font-medium text-[#1A1215] sm:text-[15px]">
                  {item.label}
                </p>
              </div>

              {index < TRUST_HIGHLIGHTS.length - 1 && (
                <span
                  data-trust-dot
                  aria-hidden="true"
                  className="camrilla-gradient hidden h-3 w-3 shrink-0 rounded-full sm:inline-block will-change-[opacity,transform]"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
