
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import {
  Wallet,
  BellRing,
  Users,
  CalendarCheck2,
  CheckSquare,
} from "lucide-react";

import PhoneMockup from "@/components/home/PhoneMockup";
import { CAMRILLA_FEATURES } from "@/lib/constants";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

// Cards emerge from the phone in this order.
const REVEAL_ORDER = [3, 2, 1, 0];

export default function Features() {
  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const phoneWrapRef = useRef(null);
  const activeCardRef = useRef(null);

  useGSAP(
    () => {
      const showcase = showcaseRef.current;
      const phone = phoneWrapRef.current;
      const activeCard = activeCardRef.current;

      if (!showcase || !phone || !activeCard) return;

      const cards = Array.from(
        showcase.querySelectorAll("[data-feature-card]")
      );

      if (cards.length !== 4) return;

      const mm = gsap.matchMedia();

      // Find the exact position of the active card inside the phone.
      const getOriginDelta = (card) => {
        const phoneCardRect = activeCard.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        return {
          x:
            phoneCardRect.left +
            phoneCardRect.width / 2 -
            (cardRect.left + cardRect.width / 2),

          y:
            phoneCardRect.top +
            phoneCardRect.height / 2 -
            (cardRect.top + cardRect.height / 2),
        };
      };

      // DESKTOP: cards emerge sequentially from the phone.
      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const positionCardsAtPhone = () => {
            // Reset card transforms before measuring final positions.
            gsap.set(cards, {
              clearProps: "transform",
            });

            // Keep internal phone card cleanly inside the 65.78% screen aperture below "Features".
            const referenceRect = cards[0].getBoundingClientRect();

            gsap.set(activeCard, {
              height: Math.round(referenceRect.height * 0.96),
            });

            // Stack all four cards at the exact same phone-card position.
            cards.forEach((card, index) => {
              const delta = getOriginDelta(card);
              const revealIndex = REVEAL_ORDER.indexOf(index);

              gsap.set(card, {
                x: delta.x,
                y: delta.y,
                scale: 1,
                opacity: 1,
                zIndex: 50 - revealIndex,
              });
            });
          };

          // Initial position.
          positionCardsAtPhone();

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: showcase,
              start: "top 75%",
              toggleActions: "play none none reverse",
              refreshPriority: 5,
            },
          });

          // Recalculate positions on refresh only while cards are still in initial state.
          const handleRefreshInit = () => {
            if (timeline.progress() === 0) positionCardsAtPhone();
          };
          ScrollTrigger.addEventListener("refreshInit", handleRefreshInit);

          // Assignment -> Leads -> Reminders -> Payments.
          // Each card moves from the phone towards its final position on the left and stays there on scroll up.
          REVEAL_ORDER.forEach((cardIndex, revealIndex) => {
            const card = cards[cardIndex];

            timeline.to(
              card,
              {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.56,
                ease: "power2.out",
              },
              revealIndex * 0.22
            );
          });

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", handleRefreshInit);

            timeline.scrollTrigger?.kill();
            timeline.kill();
          };
        }
      );

      // TABLET: show the complete layout without desktop pinning.
      mm.add(
        "(min-width: 768px) and (max-width: 1279px)",
        () => {
          gsap.set(cards, {
            clearProps: "all",
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
          });

          return () => {
            gsap.set(cards, {
              clearProps: "all",
            });
          };
        }
      );

      // MOBILE: normal vertical layout with individual reveals.
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(cards, {
            clearProps: "all",
          });

          cards.forEach((card) => {
            gsap.fromTo(
              card,
              {
                opacity: 0,
                y: 22,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                  refreshPriority: 5,
                },
              }
            );
          });
        }
      );

      // REDUCED MOTION: no scroll animation.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(cards, {
          clearProps: "all",
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        });

        gsap.set(activeCard, {
          clearProps: "width,height",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Phone's initial feature.
  const activeFeature = CAMRILLA_FEATURES[0];

  const ActiveIcon = activeFeature
    ? ICON_MAP[activeFeature.icon] || Sparkles
    : Sparkles;

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-heading"
      className="relative overflow-x-clip bg-white pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
      {/* SECTION HEADING */}

      <div className="mx-auto mb-6 w-full max-w-2xl px-4 text-center sm:mb-8">
        <h2
          id="features-heading"
          className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[3.5rem]"
        >
          What You{" "}
          <span className="camrilla-gradient-text">
            Can Do
          </span>
        </h2>

        <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          <span className="camrilla-gradient-text">FEATURES</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
        </p>
      </div>

      {/* MAIN ANIMATION SHOWCASE */}

      <div
        ref={showcaseRef}
        className="mx-auto flex min-h-[560px] max-w-[1400px] flex-col-reverse items-center justify-center gap-10 px-4 sm:px-6 md:gap-12 xl:min-h-[640px] xl:flex-row xl:items-center xl:gap-6 xl:px-8"
      >
        {/* LEFT: FOUR SQUARE FEATURE CARDS */}

        <div className="relative z-20 grid w-full min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:mt-14 xl:grid-cols-4 xl:gap-3.5">

          {CAMRILLA_FEATURES.map((feature, index) => {
            const Icon =
              ICON_MAP[feature.icon] || CalendarCheck2;

            return (
              <article
                key={feature.id}
                data-feature-card
                className={cn(
                  "relative flex aspect-square min-w-0 flex-col justify-start rounded-[22px] p-5 shadow-[0_8px_28px_rgba(26,18,21,0.055)] will-change-transform xl:p-4",
                  CARD_PASTELS[index % CARD_PASTELS.length]
                )}
              >
                {/* ICON */}

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#CC134E] shadow-[0_2px_10px_rgba(26,18,21,0.035)]">
                  <Icon
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </div>

                {/* TITLE */}

                <h3 className="mt-3 font-serif text-[18px] leading-snug font-semibold text-[#1A1215] xl:text-[18.5px]">
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="mt-1.5 break-words text-[12px] leading-[1.45] text-[#3A3035] xl:text-[11px] xl:leading-[1.4]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* RIGHT: LARGE STATIONARY PHONE */}

        <div
          ref={phoneWrapRef}
          className="relative z-10 flex w-[340px] shrink-0 justify-center sm:w-[390px] xl:w-[430px]"
        >
          <PhoneMockup className="z-10 w-full drop-shadow-[0_24px_48px_rgba(160,4,78,0.15)]">

            {/* PHONE SCREEN */}

            <div className="flex h-full w-full flex-col items-center bg-gradient-to-b from-[#FFF6EE] via-[#FFF4F6] to-[#FDECF3] px-4 pt-6 text-center sm:pt-7">

              <span className="font-serif text-xl font-normal text-[#1A1215] sm:text-2xl">
                Features
              </span>

            </div>
          </PhoneMockup>

          {/* ACTIVE CARD INSIDE PHONE (distinct summary card, positioned below "Features") */}

          <div
            ref={activeCardRef}
            className="pointer-events-none absolute left-1/2 top-[54%] z-30 flex w-[56%] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[20px] bg-white p-4 text-left shadow-[0_8px_24px_rgba(26,18,21,0.07)]"
          >
            {/* ACTIVE ICON */}

            <div className="camrilla-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] text-white">
              <CheckSquare
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              />
            </div>

            {/* ACTIVE TITLE */}

            <h3 className="mt-3 font-serif text-[18px] leading-snug font-semibold text-[#1A1215]">
              Notes &amp; Checklist
            </h3>

            {/* ACTIVE DESCRIPTION */}

            <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#3A3035]">
              Keep equipment checklists and shoot notes organized right inside
              Camrilla so nothing is left behind on shoot day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
