
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

import PhoneMockup from "@/components/home/PhoneMockup";
import addAssignmentImg from "@/assets/images/Add-Assignment.png";
import addPaymentImg from "@/assets/images/Add-Payment.png";
import businessDashboardImg from "@/assets/images/Business_Managemnt_App_Photographers.png";

import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEP_SCREENS = [
  addAssignmentImg,
  addPaymentImg,
  businessDashboardImg,
];

const STEP_LABELS = [
  "Add Assignment",
  "Payment Details",
  "Business Management",
];

const STEP_POINTS = [
  [
    "Customer details",
    "Assignment details",
    "Function details",
    "Simple three-step process",
  ],
  [
    "Total contract amount",
    "First payment instalment",
    "Track pending balances",
    "Payment notifications",
  ],
  [
    "Manage your business",
    "Track assignments",
    "Monitor payments",
    "Organize your workflow",
  ],
];

const CARD_THEMES = [
  {
    cardBg: "bg-[#EDFBF0]",
    headerBg: "bg-[#D7F4DE]",
    border: "border-[#C7EBD0]",
    slotClass: "md:left-0",
  },
  {
    cardBg: "bg-[#F7EFFB]",
    headerBg: "bg-[#EBDAF6]",
    border: "border-[#DFC6F0]",
    slotClass: "md:right-0",
  },
  {
    cardBg: "bg-[#FFF2EE]",
    headerBg: "bg-[#FDE0D7]",
    border: "border-[#F8CCC0]",
    slotClass: "md:left-0",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const innerRef = useRef(null);
  const phoneColRef = useRef(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const inner = innerRef.current;
      const phoneCol = phoneColRef.current;

      if (!stage || !inner || !phoneCol) return;

      const cards = gsap.utils.toArray(
        stage.querySelectorAll("[data-how-card]")
      );

      const screens = gsap.utils.toArray(
        stage.querySelectorAll("[data-how-screen]")
      );

      if (cards.length !== 3 || screens.length !== 3) return;

      const mm = gsap.matchMedia();

      // --------------------------------------------------
      // REDUCED MOTION
      // --------------------------------------------------

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(cards, {
          position: "relative",
          top: "auto",
          left: "auto",
          right: "auto",
          width: "100%",
          height: "auto",
          yPercent: 0,
          x: 0,
          y: 0,
          autoAlpha: 1,
          clearProps: "transform",
        });

        gsap.set(inner, {
          height: "auto",
        });

        gsap.set(phoneCol, {
          position: "relative",
          top: "auto",
          right: "auto",
          width: "100%",
          x: 0,
          yPercent: 0,
          display: "flex",
          clearProps: "transform",
        });

        screens.forEach((screen, index) => {
          gsap.set(screen, {
            autoAlpha: index === 0 ? 1 : 0,
            scale: 1,
          });
        });
      });

      // --------------------------------------------------
      // DESKTOP: ALTERNATING PHONE + CARD ANIMATION
      // --------------------------------------------------

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getPhoneLeftShift = () =>
            -(inner.clientWidth - phoneCol.offsetWidth);

          // Initial phone position: RIGHT
          gsap.set(phoneCol, {
            x: 0,
            yPercent: -50,
          });

          // Initial card positions
          gsap.set(cards, {
            top: "50%",
            yPercent: -50,
            autoAlpha: 0,
            y: 0,
          });

          // Step 01: LEFT
          gsap.set(cards[0], {
            x: 0,
            autoAlpha: 1,
          });

          // Step 02: enters from RIGHT
          gsap.set(cards[1], {
            x: 90,
            autoAlpha: 0,
          });

          // Step 03: enters from LEFT
          gsap.set(cards[2], {
            x: -90,
            autoAlpha: 0,
          });

          // Initial phone screen
          gsap.set(screens, {
            autoAlpha: 0,
            scale: 1.025,
          });

          gsap.set(screens[0], {
            autoAlpha: 1,
            scale: 1,
          });

          // One master timeline controls everything.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 80px",
              end: () =>
                `+=${Math.round(window.innerHeight * 2.4)}`,
              pin: stage,
              pinSpacing: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });

          // ==============================================
          // STEP 01 HOLD
          // Card LEFT / Phone RIGHT
          // ==============================================

          tl.to({}, {
            duration: 0.65,
          });

          // ==============================================
          // STEP 01 -> STEP 02
          // Card moves to RIGHT / Phone moves to LEFT
          // ==============================================

          tl.addLabel("stepTwo");

          // Previous card exits upward
          tl.to(
            cards[0],
            {
              autoAlpha: 0,
              y: -65,
              duration: 0.55,
              ease: "power2.inOut",
            },
            "stepTwo"
          );

          // Phone travels RIGHT -> LEFT
          tl.to(
            phoneCol,
            {
              x: getPhoneLeftShift,
              duration: 0.95,
              ease: "power2.inOut",
            },
            "stepTwo"
          );

          // New card enters from RIGHT
          tl.to(
            cards[1],
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
            },
            "stepTwo+=0.15"
          );

          // Crossfade phone screen
          tl.to(
            screens[0],
            {
              autoAlpha: 0,
              scale: 0.985,
              duration: 0.4,
              ease: "power1.inOut",
            },
            "stepTwo+=0.2"
          );

          tl.to(
            screens[1],
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.45,
              ease: "power1.inOut",
            },
            "stepTwo+=0.35"
          );

          // Step 02 hold
          tl.to({}, {
            duration: 0.65,
          });

          // ==============================================
          // STEP 02 -> STEP 03
          // Card moves to LEFT / Phone moves to RIGHT
          // ==============================================

          tl.addLabel("stepThree");

          // Previous card exits upward
          tl.to(
            cards[1],
            {
              autoAlpha: 0,
              y: -65,
              duration: 0.55,
              ease: "power2.inOut",
            },
            "stepThree"
          );

          // Phone travels LEFT -> RIGHT
          tl.to(
            phoneCol,
            {
              x: 0,
              duration: 0.95,
              ease: "power2.inOut",
            },
            "stepThree"
          );

          // New card enters from LEFT
          tl.to(
            cards[2],
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
            },
            "stepThree+=0.15"
          );

          // Crossfade phone screen
          tl.to(
            screens[1],
            {
              autoAlpha: 0,
              scale: 0.985,
              duration: 0.4,
              ease: "power1.inOut",
            },
            "stepThree+=0.2"
          );

          tl.to(
            screens[2],
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.45,
              ease: "power1.inOut",
            },
            "stepThree+=0.35"
          );

          // Final Step 03 hold
          tl.to({}, {
            duration: 0.75,
          });

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );

      // --------------------------------------------------
      // MOBILE: NORMAL VERTICAL PRESENTATION
      // --------------------------------------------------

      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(cards, {
            clearProps: "all",
            autoAlpha: 1,
          });

          cards.forEach((card) => {
            gsap.fromTo(
              card,
              {
                autoAlpha: 0,
                y: 25,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          });
        }
      );

      const handleLoad = () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });

      window.addEventListener("load", handleLoad);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("load", handleLoad);
        mm.revert();
      };
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-x-clip bg-white pt-14 pb-10 sm:pt-18 sm:pb-14"
    >
      <div
        ref={stageRef}
        className="mx-auto max-w-7xl bg-white px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto mb-2 max-w-2xl text-center sm:mb-3">
          <h2
            id="how-it-works-heading"
            className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[3.1rem]"
          >
            How Does{" "}
            <span className="camrilla-gradient-text">Camrilla Work?</span>
          </h2>
          <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            <span className="camrilla-gradient-text">HOW IT WORKS</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          </p>
        </div>

        <div
          ref={innerRef}
          className="relative w-full space-y-7 md:h-[530px] md:space-y-0 lg:h-[565px] xl:h-[585px]"
        >
          {/* ------------------------------------------
              INFORMATION CARDS
              Step 01 LEFT
              Step 02 RIGHT
              Step 03 LEFT
          ------------------------------------------- */}

          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const theme = CARD_THEMES[index];

            return (
              <article
                key={step.id}
                data-how-card
                className={cn(
                  "relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-[0_18px_48px_rgba(26,18,21,0.07)] sm:p-7 md:absolute md:top-1/2 md:z-20 md:h-[420px] md:w-[47%] md:p-6 lg:h-[445px] lg:p-8 xl:h-[460px] will-change-[opacity,transform]",
                  theme.cardBg,
                  theme.border,
                  theme.slotClass
                )}
              >
                <div>
                  {/* Card header */}
                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-[#1A1215] sm:px-5",
                      theme.headerBg
                    )}
                  >
                    <span>{STEP_LABELS[index]}</span>

                    <span className="font-mono text-xs font-bold tracking-wider">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Card heading */}
                  <h3 className="mt-8 font-serif text-2xl leading-tight font-normal tracking-tight text-[#1A1215] sm:text-3xl lg:text-[2.1rem]">
                    {step.title}
                  </h3>

                  {/* Card description */}
                  <p className="mt-5 max-w-[95%] text-sm leading-[1.8] text-[#4A3D42] sm:text-[15px]">
                    {step.description}
                  </p>
                </div>

                {/* Supporting points */}
                <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                  {STEP_POINTS[index].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-[#1A1215] sm:text-[13px]"
                    >
                      <ArrowRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CC134E]"
                        aria-hidden="true"
                      />

                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Mobile phone preview */}
                <div className="mt-8 flex justify-center md:hidden">
                  <div className="w-[180px]">
                    <PhoneMockup>
                      <div className="relative h-full w-full overflow-hidden bg-white">
                        <Image
                          src={STEP_SCREENS[index]}
                          alt={step.screenAlt}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                      </div>
                    </PhoneMockup>
                  </div>
                </div>
              </article>
            );
          })}

          {/* ------------------------------------------
              PHONE COLUMN
              Starts RIGHT -> moves LEFT -> RIGHT
          ------------------------------------------- */}

          <div
            ref={phoneColRef}
            className="relative mx-auto hidden w-full items-center justify-center md:absolute md:right-0 md:top-1/2 md:z-10 md:flex md:w-[47%] md:mx-0 will-change-transform"
          >
            {/* Background concentric circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:h-[475px] lg:w-[475px] xl:h-[520px] xl:w-[520px]"
            >
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(251,97,48,0.14)_0%,rgba(244,114,182,0.13)_55%,rgba(204,19,78,0.04)_75%,transparent_100%)]" />

              <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(251,97,48,0.10)_0%,rgba(204,19,78,0.10)_70%,transparent_100%)]" />

              <div className="absolute inset-[25%] rounded-full bg-[radial-gradient(circle,rgba(204,19,78,0.09)_0%,transparent_100%)]" />
            </div>

            {/* Large phone matching reference height & card balance */}
            <div className="relative z-10 w-[74%] max-w-[305px] lg:max-w-[340px] xl:max-w-[365px]">
              <PhoneMockup className="drop-shadow-[0_24px_48px_rgba(160,4,78,0.17)]">
                <div className="relative h-full w-full overflow-hidden bg-white">
                  {HOW_IT_WORKS_STEPS.map((step, index) => (
                    <div
                      key={step.id}
                      data-how-screen
                      className="absolute inset-0 h-full w-full will-change-[opacity,transform]"
                    >
                      <Image
                        src={STEP_SCREENS[index]}
                        alt={step.screenAlt}
                        fill
                        sizes="(max-width: 1023px) 280px, 390px"
                        className="object-cover"
                        priority={index === 0}
                      />
                    </div>
                  ))}
                </div>
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
