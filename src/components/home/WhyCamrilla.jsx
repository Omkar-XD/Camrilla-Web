"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Smile, Award, Cloud, Headphones } from "lucide-react";
import crmPhoneImg from "@/assets/images/Photography_CRM_Software.png";
import { WHY_CAMRILLA_BENEFITS } from "@/lib/constants";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ICON_MAP = {
  smile: Smile,
  award: Award,
  cloud: Cloud,
  headphones: Headphones,
};

const CARD_PASTELS = [
  "bg-[#FFF6EE] border-[#F7E2D2]",
  "bg-[#FCEEEF] border-[#F6D7DB]",
  "bg-[#F4EFFB] border-[#E4D8F6]",
  "bg-[#FFF2F5] border-[#F6DAE2]",
];

export default function WhyCamrilla() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const phoneEl = section.querySelector("[data-why-phone]");
      const cards = gsap.utils.toArray(
        section.querySelectorAll("[data-why-card]")
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (phoneEl) gsap.set(phoneEl, { opacity: 1, y: 0 });
        gsap.set(cards, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (phoneEl) {
          gsap.fromTo(
            phoneEl,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="why-camrilla"
      aria-labelledby="why-camrilla-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-[#FFF9F7] to-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="why-camrilla-heading"
            className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[2.95rem]"
          >
            Why Camrilla Is the Best Business Software{" "}
            <span className="camrilla-gradient-text">
              for Photographers
            </span>
          </h2>
          <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            <span className="camrilla-gradient-text">WHY CAMRILLA</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-12 lg:mt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          {/* Left: Real Camrilla CRM Smartphone Mockup */}
          <div
            data-why-phone
            className="relative flex w-full max-w-[330px] shrink-0 justify-center sm:max-w-[365px] lg:max-w-[395px] will-change-[opacity,transform]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#FB6130]/15 via-[#E63849]/10 to-[#CC134E]/12 blur-2xl"
            />
            <Image
              src={crmPhoneImg}
              alt="Camrilla photography CRM app showing Wedding, Haldi, and Mehandi assignments"
              width={395}
              height={731}
              className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(160,4,78,0.16)]"
            />
          </div>

          {/* Right: Four Benefit Cards */}
          <div className="grid w-full flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
            {WHY_CAMRILLA_BENEFITS.map((benefit, index) => {
              const Icon = ICON_MAP[benefit.icon] || Smile;
              return (
                <article
                  key={benefit.id}
                  data-why-card
                  className={cn(
                    "group flex flex-col rounded-2xl border p-6 shadow-[0_12px_30px_rgba(26,18,21,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(204,19,78,0.09)] will-change-[opacity,transform]",
                    CARD_PASTELS[index % CARD_PASTELS.length]
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="camrilla-gradient inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm shadow-[#CC134E]/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider text-[#CC134E]/55">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-normal text-[#1A1215]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4D52]">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
