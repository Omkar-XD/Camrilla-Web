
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
  Sparkles,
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

            // Match the internal phone card to the external card dimensions.
            const referenceRect = cards[0].getBoundingClientRect();

            gsap.set(activeCard, {
              width: referenceRect.width,
              height: referenceRect.height,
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

          // Recalculate positions when ScrollTrigger refreshes.
          ScrollTrigger.addEventListener(
            "refreshInit",
            positionCardsAtPhone
          );

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: showcase,
              start: "top top+=45",
              end: () =>
                `+=${Math.round(window.innerHeight * 1.55)}`,
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Assignment -> Leads -> Reminders -> Payments.
          // Each card moves from the phone towards its final position on the left.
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
                ease: "power2.inOut",
              },
              revealIndex * 0.55
            );
          });

          // Small final hold after all cards have emerged.
          timeline.to({}, { duration: 0.16 });

          return () => {
            ScrollTrigger.removeEventListener(
              "refreshInit",
              positionCardsAtPhone
            );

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
      className="relative overflow-x-clip bg-white py-10 sm:py-14"
    >
      {/* SECTION HEADING */}

      <div className="mx-auto mb-8 w-full max-w-2xl px-4 text-center sm:mb-10">
        <h2
          id="features-heading"
          className="font-serif text-3xl font-normal tracking-tight text-[#1A1215] sm:text-4xl lg:text-[3.5rem]"
        >
          What You{" "}
          <span className="camrilla-gradient-text italic">
            Can Do
          </span>
        </h2>

        <p className="mt-2 flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#CC134E] uppercase sm:text-[13px]">
          <span className="h-1 w-1 rounded-full bg-[#1A1215]" />
          FEATURES
          <span className="h-1 w-1 rounded-full bg-[#1A1215]" />
        </p>
      </div>

      {/* MAIN ANIMATION SHOWCASE */}

      <div
        ref={showcaseRef}
        className="mx-auto flex min-h-[650px] max-w-[1700px] flex-col-reverse items-center justify-center gap-10 px-4 sm:px-6 md:gap-12 xl:min-h-[min(82svh,850px)] xl:flex-row xl:gap-8 xl:px-8"
      >
        {/* LEFT: FOUR FEATURE CARDS */}

        <div className="relative z-20 grid w-full min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">

          {CAMRILLA_FEATURES.map((feature, index) => {
            const Icon =
              ICON_MAP[feature.icon] || CalendarCheck2;

            return (
              <article
                key={feature.id}
                data-feature-card
                className={cn(
                  "relative flex h-[310px] min-w-0 flex-col overflow-hidden rounded-[22px] p-5 shadow-[0_8px_28px_rgba(26,18,21,0.055)] will-change-transform xl:h-[330px] xl:p-6",
                  CARD_PASTELS[index % CARD_PASTELS.length]
                )}
              >
                {/* ICON */}

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white text-[#CC134E] shadow-[0_2px_10px_rgba(26,18,21,0.035)]">
                  <Icon
                    className="h-[21px] w-[21px]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </div>

                {/* TITLE */}

                <h3 className="mt-6 font-serif text-[19px] leading-snug font-normal text-[#1A1215] xl:text-[21px]">
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="mt-3 break-words text-[12.5px] leading-[1.65] text-[#554950] xl:text-[13px]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* RIGHT: LARGE STATIONARY PHONE */}

        <div
          ref={phoneWrapRef}
          className="relative z-10 flex w-[320px] shrink-0 justify-center sm:w-[350px] xl:w-[390px] 2xl:w-[420px]"
        >
          <PhoneMockup className="z-10 w-full drop-shadow-[0_24px_48px_rgba(160,4,78,0.15)]">

            {/* PHONE SCREEN */}

            <div className="flex h-full w-full flex-col items-center bg-gradient-to-b from-[#FFF6EE] via-[#FFF4F6] to-[#FDECF3] px-4 pt-8 text-center sm:pt-10">

              <span className="font-serif text-2xl font-normal text-[#1A1215] sm:text-3xl">
                Features
              </span>

            </div>
          </PhoneMockup>

          {/* ACTIVE CARD INSIDE PHONE */}

          <div
            ref={activeCardRef}
            className="pointer-events-none absolute left-1/2 top-[45%] z-30 flex w-[72%] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[22px] bg-white p-5 text-left shadow-[0_8px_24px_rgba(26,18,21,0.07)] xl:p-6"
          >
            {/* ACTIVE ICON */}

            <div className="camrilla-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] text-white">
              <ActiveIcon
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            {/* ACTIVE TITLE */}

            <h3 className="mt-6 font-serif text-[19px] leading-snug font-normal text-[#1A1215] xl:text-[21px]">
              {activeFeature?.title || "Camrilla"}
            </h3>

            {/* ACTIVE DESCRIPTION */}

            <p className="mt-3 text-[12.5px] leading-[1.65] text-[#5C4D52] xl:text-[13px]">
              {activeFeature?.description ||
                "Manage your photography business with Camrilla."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
