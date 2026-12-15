"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Download, ArrowUpRight } from "lucide-react";
import PhoneMockup from "@/components/home/PhoneMockup";
import PhoneScreenTransition from "@/components/home/PhoneScreenTransition";
import HeroIllustrations from "@/components/home/HeroIllustrations";
import DownloadSection from "@/components/home/download/DownloadSection";
import { ANDROID_PLAY_STORE_URL, HERO_COPY } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function HeroAnimation() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const phoneWrapRef = useRef(null);
  const circlesWrapRef = useRef(null);
  const downloadWrapRef = useRef(null);
  const floatingCtaRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const stage = stageRef.current;
      const phoneWrap = phoneWrapRef.current;
      const circlesWrap = circlesWrapRef.current;
      const downloadWrap = downloadWrapRef.current;
      const floatingCta = floatingCtaRef.current;

      if (!container || !stage || !phoneWrap || !downloadWrap) return;

      const splashScreen = phoneWrap.querySelector('[data-screen="splash"]');
      const assignmentsScreen = phoneWrap.querySelector(
        '[data-screen="assignments"]'
      );
      const qrEl = downloadWrap.querySelector("[data-download-qr]");
      const buttonsEl = downloadWrap.querySelector("[data-download-buttons]");
      const trustEl = downloadWrap.querySelector("[data-download-trust]");
      const downloadItems = [qrEl, buttonsEl, trustEl].filter(Boolean);
      const illustrations = Array.from(
        stage.querySelectorAll("[data-hero-illust]")
      );
      const connectors = stage.querySelector("[data-hero-connectors]");

      if (!splashScreen || !assignmentsScreen) return;

      const getInwardDelta = (el) => {
        const stageRect = stage.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        return {
          x:
            (stageRect.left +
              stageRect.width / 2 -
              (elRect.left + elRect.width / 2)) *
            0.55,
          y:
            (stageRect.top +
              stageRect.height * 0.44 -
              (elRect.top + elRect.height / 2)) *
            0.55,
        };
      };

      const mm = gsap.matchMedia();

      // Reduced motion: clean static layout without pinning or scrubbing
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(phoneWrap, {
          x: 0,
          y: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          clearProps: "transform",
        });
        gsap.set(splashScreen, { opacity: 0 });
        gsap.set(assignmentsScreen, { opacity: 1, scale: 1 });
        if (circlesWrap) gsap.set(circlesWrap, { opacity: 0.9, scale: 1, x: 0 });
        if (illustrations.length) {
          gsap.set(illustrations, { opacity: 0.85, scale: 1, x: 0, y: 0 });
        }
        if (connectors) {
          gsap.set(connectors, { opacity: 0.85, scale: 1 });
        }
        gsap.set(downloadWrap, { opacity: 1, pointerEvents: "auto" });
        gsap.set(downloadItems, { opacity: 1, y: 0 });
        if (floatingCta) gsap.set(floatingCta, { opacity: 1 });
      });

      // Desktop (>= 1024px): pinned ~140vh synchronized two-column reveal
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const shiftX = () => -(Math.min(stage.clientWidth * 0.26, 305));

          gsap.set(phoneWrap, {
            x: 0,
            y: 0,
            scale: 1,
            transformPerspective: 1450,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            transformOrigin: "center top",
          });

          gsap.set(splashScreen, { opacity: 1 });
          gsap.set(assignmentsScreen, { opacity: 0, scale: 1.02 });

          if (circlesWrap) {
            gsap.set(circlesWrap, {
              x: 0,
              y: 0,
              scale: 0.78,
              opacity: 0.45,
            });
          }

          gsap.set(downloadItems, { opacity: 0, y: 24 });
          gsap.set(downloadWrap, { opacity: 1, pointerEvents: "none" });
          if (illustrations.length) {
            gsap.set(illustrations, { opacity: 1, scale: 1, x: 0, y: 0 });
          }
          if (connectors) {
            gsap.set(connectors, { opacity: 1, scale: 1 });
          }
          if (floatingCta) gsap.set(floatingCta, { opacity: 1, y: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 64px",
              end: () => `+=${Math.round(window.innerHeight * 1.4)}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 10,
            },
          });

          if (connectors) {
            tl.to(
              connectors,
              {
                opacity: 0,
                scale: 0.9,
                duration: 0.24,
                ease: "power2.inOut",
              },
              0
            );
          }

          if (illustrations.length) {
            illustrations.forEach((el) => {
              const delta = getInwardDelta(el);
              tl.to(
                el,
                {
                  x: delta.x,
                  y: delta.y,
                  scale: 0.45,
                  opacity: 0,
                  duration: 0.34,
                  ease: "power2.inOut",
                },
                0
              );
            });
          }

          if (floatingCta) {
            tl.to(
              floatingCta,
              { opacity: 0, y: 12, duration: 0.16, ease: "power1.out" },
              0
            );
          }

          // Crossfade Splash -> Assignments inside the phone
          tl.to(
            splashScreen,
            { opacity: 0, duration: 0.34, ease: "power2.inOut" },
            0.06
          ).to(
            assignmentsScreen,
            { opacity: 1, scale: 1, duration: 0.36, ease: "power2.out" },
            0.1
          );

          // Move phone left, straighten upright, and scale to fit cleanly inside stage
          tl.to(
            phoneWrap,
            {
              x: shiftX,
              y: -48,
              scale: 0.68,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              duration: 0.56,
              ease: "power2.inOut",
            },
            0.06
          );

          // Concentric circles move & scale in lockstep behind the phone
          if (circlesWrap) {
            tl.to(
              circlesWrap,
              {
                x: shiftX,
                y: -20,
                scale: 0.92,
                opacity: 1,
                duration: 0.56,
                ease: "power2.inOut",
              },
              0.06
            );
          }

          tl.set(downloadWrap, { pointerEvents: "auto" }, 0.35);

          // Staggered right-column reveal synchronized with phone arrival
          if (qrEl) {
            tl.to(
              qrEl,
              { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" },
              0.32
            );
          }
          if (buttonsEl) {
            tl.to(
              buttonsEl,
              { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
              0.46
            );
          }
          if (trustEl) {
            tl.to(
              trustEl,
              { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
              0.6
            );
          }

          tl.to({}, { duration: 0.1 });
        }
      );

      // Tablet (768px - 1023px): proportional two-column pinned reveal (~125vh)
      mm.add(
        "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const shiftX = () => -(stage.clientWidth * 0.21);

          gsap.set(phoneWrap, {
            x: 0,
            y: 0,
            scale: 1,
            transformPerspective: 1350,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            transformOrigin: "center top",
          });

          gsap.set(splashScreen, { opacity: 1 });
          gsap.set(assignmentsScreen, { opacity: 0, scale: 1.02 });

          if (circlesWrap) {
            gsap.set(circlesWrap, {
              x: 0,
              y: 0,
              scale: 0.78,
              opacity: 0.45,
            });
          }

          gsap.set(downloadItems, { opacity: 0, y: 20 });
          gsap.set(downloadWrap, { opacity: 1, pointerEvents: "none" });
          if (illustrations.length) {
            gsap.set(illustrations, { opacity: 1, scale: 1, x: 0, y: 0 });
          }
          if (connectors) {
            gsap.set(connectors, { opacity: 1, scale: 1 });
          }
          if (floatingCta) gsap.set(floatingCta, { opacity: 1, y: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 60px",
              end: () => `+=${Math.round(window.innerHeight * 1.25)}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 10,
            },
          });

          if (connectors) {
            tl.to(
              connectors,
              {
                opacity: 0,
                scale: 0.9,
                duration: 0.24,
                ease: "power2.inOut",
              },
              0
            );
          }

          if (illustrations.length) {
            illustrations.forEach((el) => {
              const delta = getInwardDelta(el);
              tl.to(
                el,
                {
                  x: delta.x,
                  y: delta.y,
                  scale: 0.48,
                  opacity: 0,
                  duration: 0.34,
                  ease: "power2.inOut",
                },
                0
              );
            });
          }

          if (floatingCta) {
            tl.to(
              floatingCta,
              { opacity: 0, y: 12, duration: 0.16, ease: "power1.out" },
              0
            );
          }

          tl.to(
            splashScreen,
            { opacity: 0, duration: 0.34, ease: "power2.inOut" },
            0.06
          )
            .to(
              assignmentsScreen,
              { opacity: 1, scale: 1, duration: 0.36, ease: "power2.out" },
              0.1
            )
            .to(
              phoneWrap,
              {
                x: shiftX,
                y: -36,
                scale: 0.58,
                rotateX: 0,
                rotateY: 0,
                rotateZ: 0,
                duration: 0.56,
                ease: "power2.inOut",
              },
              0.06
            );

          if (circlesWrap) {
            tl.to(
              circlesWrap,
              {
                x: shiftX,
                y: -16,
                scale: 1,
                opacity: 1,
                duration: 0.56,
                ease: "power2.inOut",
              },
              0.06
            );
          }

          tl.set(downloadWrap, { pointerEvents: "auto" }, 0.35);

          if (qrEl) {
            tl.to(
              qrEl,
              { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" },
              0.32
            );
          }
          if (buttonsEl) {
            tl.to(
              buttonsEl,
              { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
              0.46
            );
          }
          if (trustEl) {
            tl.to(
              trustEl,
              { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
              0.6
            );
          }

          tl.to({}, { duration: 0.1 });
        }
      );

      // Mobile (< 768px): stacked vertical flow with simplified scroll reveals
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(phoneWrap, {
            x: 0,
            y: 0,
            scale: 1,
            transformPerspective: 1100,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
          });
          gsap.set(splashScreen, { opacity: 1 });
          gsap.set(assignmentsScreen, { opacity: 0, scale: 1.02 });

          if (circlesWrap) {
            gsap.set(circlesWrap, { x: 0, y: 0, scale: 0.9, opacity: 0.85 });
          }
          if (illustrations.length) {
            gsap.set(illustrations, { opacity: 0.85, scale: 1, x: 0, y: 0 });
          }
          gsap.set(downloadItems, { opacity: 0, y: 22 });
          gsap.set(downloadWrap, { opacity: 1, pointerEvents: "auto" });

          if (illustrations.length) {
            gsap.to(illustrations, {
              opacity: 0,
              scale: 0.7,
              duration: 0.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: phoneWrap,
                start: "top 58%",
                end: "top 25%",
                scrub: 0.7,
              },
            });
          }

          gsap
            .timeline({
              scrollTrigger: {
                trigger: phoneWrap,
                start: "top 58%",
                end: "bottom 35%",
                scrub: 0.6,
              },
            })
            .to(
              phoneWrap,
              {
                rotateX: 0,
                rotateY: 0,
                rotateZ: 0,
                duration: 0.5,
                ease: "power2.out",
              },
              0
            )
            .to(splashScreen, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 0)
            .to(
              assignmentsScreen,
              { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
              0.06
            );

          downloadItems.forEach((item, idx) => {
            gsap.to(item, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: idx * 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            });
          });
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative -mt-4 w-full overflow-x-clip sm:-mt-6 md:-mt-10 lg:-mt-12"
    >
      <div
        ref={stageRef}
        className="relative mx-auto flex max-w-7xl flex-col items-center justify-start px-4 pt-0 pb-8 sm:px-6 md:h-[720px] md:pb-0 lg:h-[780px] lg:px-8"
      >
        {/* Decorative Photography Outline Illustrations around the smartphone */}
        <HeroIllustrations />
        {/* Concentric Decorative Circles BEHIND the smartphone (z-0, compact height) */}
        <div
          ref={circlesWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[345px] z-0 -translate-x-1/2 -translate-y-1/2 will-change-transform md:top-[355px]"
        >
          {/* Outer soft coral/peach circle */}
          <div
            className="h-[340px] w-[340px] rounded-full sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]"
            style={{
              background:
                "radial-gradient(circle, rgba(251,97,48,0.16) 0%, rgba(244,114,182,0.12) 62%, rgba(255,180,150,0.08) 100%)",
            }}
          />
          {/* Middle soft pink-coral ring */}
          <div
            className="absolute left-1/2 top-1/2 h-[255px] w-[255px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[295px] sm:w-[295px] lg:h-[330px] lg:w-[330px]"
            style={{
              background:
                "radial-gradient(circle, rgba(230,56,73,0.14) 0%, rgba(251,97,48,0.11) 65%, transparent 100%)",
            }}
          />
          {/* Inner subtle crimson-peach circle */}
          <div
            className="absolute left-1/2 top-1/2 h-[175px] w-[175px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[205px] sm:w-[205px] lg:h-[230px] lg:w-[230px]"
            style={{
              background:
                "radial-gradient(circle, rgba(204,19,78,0.15) 0%, rgba(251,97,48,0.10) 70%, transparent 100%)",
            }}
          />
        </div>

        {/* Shared 3D transform hierarchy: phone frame + clipped screen tilt together */}
        <div
          ref={phoneWrapRef}
          style={{ transformStyle: "preserve-3d" }}
          className="relative z-10 w-[clamp(300px,78vw,380px)] md:w-[clamp(400px,42vw,580px)] lg:w-[clamp(460px,44vw,640px)] will-change-transform"
        >
          <PhoneMockup className="drop-shadow-[20px_28px_40px_rgba(160,4,78,0.16)]">
            <PhoneScreenTransition />
          </PhoneMockup>
        </div>

        {/* Small floating CTA near bottom-left of initial desktop/tablet viewport */}
        <a
          ref={floatingCtaRef}
          href={ANDROID_PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-3 rounded-full border border-[#F0E4E6] bg-white/95 py-2 pr-4 pl-2 shadow-[0_12px_32px_rgba(26,18,21,0.08)] backdrop-blur-md transition-shadow hover:shadow-[0_16px_36px_rgba(204,19,78,0.14)] md:fixed md:bottom-6 md:left-6 md:z-30 md:mt-0 lg:bottom-8 lg:left-8"
          aria-label="Download Camrilla App on Google Play"
        >
          <span className="camrilla-gradient flex h-9 w-9 items-center justify-center rounded-full text-white shadow-xs">
            <Download className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-left">
            <span className="block text-xs font-bold text-[#1A1215]">
              {HERO_COPY.floatingCtaLabel}
            </span>
            <span className="block text-[11px] font-medium text-[#5C4D52]">
              {HERO_COPY.floatingCtaSub}
            </span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-[#CC134E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        {/* Right-column Info & Download Section (vertically aligned with phone) */}
        <div
          ref={downloadWrapRef}
          className="pointer-events-none relative z-20 mt-10 flex w-full justify-center opacity-0 md:absolute md:right-6 md:top-[355px] md:mt-0 md:w-[390px] md:-translate-y-1/2 lg:right-8 lg:top-[375px] lg:w-[490px] xl:right-10 xl:w-[520px]"
        >
          <DownloadSection />
        </div>
      </div>
    </div>
  );
}
