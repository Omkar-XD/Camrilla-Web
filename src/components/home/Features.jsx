"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Wallet, BellRing, Users, CalendarCheck2 } from "lucide-react";
import PhoneMockup from "@/components/home/PhoneMockup";
import PhoneScreenTransition from "@/components/home/PhoneScreenTransition";
import { CAMRILLA_FEATURES } from "@/lib/constants";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ICON_MAP = {
  wallet: Wallet,
  bell: BellRing,
  users: Users,
  calendar: CalendarCheck2,
};

const CARD_PASTELS = [
  "bg-[#FBF3E8]",
  "bg-[#F0F1FD]",
  "bg-[#FCEEEF]",
  "bg-[#EAF7F5]",
];

function FeatureCard({ feature, side, index }) {
  const Icon = ICON_MAP[feature.icon] || CalendarCheck2;

  return (
    <article
      data-feature-card
      data-side={side}
      className={cn(
        "flex flex-col rounded-[22px] p-5 shadow-[0_8px_28px_rgba(26,18,21,0.055)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(204,19,78,0.1)] sm:p-6 will-change-[transform,opacity]",
        CARD_PASTELS[index % CARD_PASTELS.length]
      )}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white text-[#CC134E] shadow-[0_2px_10px_rgba(26,18,21,0.035)]">
        <Icon className="h-[21px] w-[21px]" strokeWidth={1.9} aria-hidden="true" />
      </div>

      <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#1A1215] sm:text-[22px]">
        {feature.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#3A3035]">
        {feature.description}
      </p>
    </article>
  );
}

export default function Features() {
  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const phoneWrapRef = useRef(null);

  useGSAP(
    () => {
      const showcase = showcaseRef.current;
      const phone = phoneWrapRef.current;
      if (!showcase || !phone) return;

      const leftCards = Array.from(
        showcase.querySelectorAll('[data-feature-card][data-side="left"]')
      );
      const rightCards = Array.from(
        showcase.querySelectorAll('[data-feature-card][data-side="right"]')
      );
      const allCards = [...leftCards, ...rightCards];

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([phone, ...allCards], {
          clearProps: "all",
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        });
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(phone, { opacity: 0, y: 24, scale: 0.95 });
          gsap.set(leftCards, { opacity: 0, x: -28 });
          gsap.set(rightCards, { opacity: 0, x: 28 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: showcase,
              start: "top 78%",
              toggleActions: "play none none reverse",
              refreshPriority: 5,
            },
          });

          tl.to(phone, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: "power2.out",
          })
            .to(
              leftCards,
              {
                opacity: 1,
                x: 0,
                duration: 0.5,
                stagger: 0.12,
                ease: "power2.out",
              },
              0.1
            )
            .to(
              rightCards,
              {
                opacity: 1,
                x: 0,
                duration: 0.5,
                stagger: 0.12,
                ease: "power2.out",
              },
              0.1
            );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set([phone, ...allCards], { opacity: 0, y: 20 });

          [phone, ...allCards].forEach((el) => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.48,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none reverse",
                refreshPriority: 5,
              },
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const leftFeatures = CAMRILLA_FEATURES.slice(0, 2);
  const rightFeatures = CAMRILLA_FEATURES.slice(2, 4);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-[#FFF9F7] to-white py-16 sm:py-22"
    >
      {/* Section Heading */}
      <div className="relative z-20 mx-auto mb-2 w-full max-w-2xl px-4 text-center sm:mb-3">
        <h2
          id="features-heading"
          className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[3.5rem]"
        >
          What You{" "}
          <span className="camrilla-gradient-text">Can Do</span>
        </h2>

        <p className="mt-3.5 flex items-center justify-center gap-3.5 text-sm font-semibold tracking-[0.24em] uppercase sm:text-base">
          <span
            className="h-2 w-2 rounded-full bg-[#1A1215]"
            aria-hidden="true"
          />
          <span className="camrilla-gradient-text">FEATURES</span>
          <span
            className="h-2 w-2 rounded-full bg-[#1A1215]"
            aria-hidden="true"
          />
        </p>
      </div>

      {/* 3-Column Layout: 2 Left Cards + Central Smartphone + 2 Right Cards */}
      <div
        ref={showcaseRef}
        className="mx-auto -mt-8 grid max-w-6xl grid-cols-1 items-center gap-4 px-4 sm:-mt-12 sm:px-6 lg:-mt-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8"
      >
        {/* Left Column: Features 1 & 2 */}
        <div className="relative z-20 order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-5">
          {leftFeatures.map((feature, idx) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              side="left"
              index={idx}
            />
          ))}
        </div>

        {/* Center Column: Large Stationary Camrilla Smartphone (negative margin trims transparent PNG padding) */}
        <div className="relative z-10 order-1 -my-8 flex justify-center sm:-my-10 lg:order-2 lg:-mx-14 lg:my-0">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-[440px] sm:w-[440px]",
              "bg-gradient-to-tr from-[#FB6130]/15 via-[#E63849]/10 to-[#CC134E]/15"
            )}
          />
          <div
            ref={phoneWrapRef}
            className="relative z-10 w-[350px] sm:w-[420px] lg:w-[490px] xl:w-[540px] will-change-[transform,opacity]"
          >
            <PhoneMockup className="w-full drop-shadow-[0_24px_48px_rgba(160,4,78,0.16)]">
              <PhoneScreenTransition initialScreenId="assignments" />
            </PhoneMockup>
          </div>
        </div>

        {/* Right Column: Features 3 & 4 */}
        <div className="relative z-20 order-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
          {rightFeatures.map((feature, idx) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              side="right"
              index={idx + 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
