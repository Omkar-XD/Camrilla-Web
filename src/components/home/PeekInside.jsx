
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import silverPhoneFrame from "@/assets/images/silver-portrait-1.png";

import screen1 from "@/assets/images/Photography_Studio_Management_App_1.png";
import screen2 from "@/assets/images/Photography_Studio_Management_App_2.png";
import screen3 from "@/assets/images/Photography_Studio_Management_App_3.png";
import screen4 from "@/assets/images/Photography_Studio_Management_App_4.png";
import screen5 from "@/assets/images/Photography_Studio_Management_App_5.png";
import screen6 from "@/assets/images/Photography_Studio_Management_App_6.png";
import screen7 from "@/assets/images/Photography_Studio_Management_App_7.png";

const SCREENSHOTS = [
  { id: "dashboard", title: "Dashboard & Assignments", image: screen1 },
  { id: "payments", title: "Payment Management", image: screen2 },
  { id: "assignments", title: "Assignment Management", image: screen3 },
  { id: "calendar", title: "Assignment Calendar", image: screen4 },
  { id: "due-payments", title: "Due Payments", image: screen5 },
  { id: "reminders", title: "Payment Reminders", image: screen6 },
  { id: "leads", title: "Leads Management", image: screen7 },
];

const TOTAL = SCREENSHOTS.length;
const LAST_INDEX = TOTAL - 1;

// Exact screen aperture of silver-portrait-1.png.
const SCREEN_BOUNDS = {
  left: "7.18%",
  top: "11.14%",
  width: "84.77%",
  height: "76.41%",
};

// Extra panels create previews on both sides.
const PANEL_INDICES = Array.from(
  { length: TOTAL + 2 },
  (_, index) => index - 1
);

function getScreenshot(index) {
  return SCREENSHOTS[((index % TOTAL) + TOTAL) % TOTAL];
}

function getStepPx() {
  if (window.innerWidth >= 1024) return 215;
  if (window.innerWidth >= 768) return 168;
  return 115;
}

export default function PeekInside() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const renderGalleryRef = useRef(null);
  const motionStateRef = useRef({ value: 0 });
  const stepPxRef = useRef(155);

  const dragRef = useRef(null);
  const animationRef = useRef(null);
  const reducedMotionRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  // --------------------------------------------------
  // GALLERY RENDER ENGINE
  // --------------------------------------------------

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const panels = gsap.utils.toArray(
        stage.querySelectorAll("[data-peek-panel]")
      );

      const screenLayers = gsap.utils.toArray(
        stage.querySelectorAll("[data-phone-screen]")
      );

      if (!panels.length || !screenLayers.length) return;

      reducedMotionRef.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      stepPxRef.current = getStepPx();

      const renderGallery = (position) => {
        const stepPx = stepPxRef.current;

        panels.forEach((panel) => {
          const index = Number(panel.dataset.index);

          // Active screenshot stays in the center.
          const relativePosition = position - index;
          const distance = Math.abs(relativePosition);

          // Horizontal movement.
          const x = relativePosition * stepPx;

          // Center screenshot fits cleanly behind phone; side panels step down smoothly.
          const scale = Math.max(0.72, 0.96 - distance * 0.11);

          // Fade distant screenshots while keeping 2 panels clearly visible on each side.
          const opacity =
            distance > 2.8
              ? 0
              : Math.max(0.45, 1 - distance * 0.22);

          // Center screenshot stays above neighbouring panels.
          const zIndex = 20 - Math.round(distance * 3);

          gsap.set(panel, {
            x,
            scale,
            opacity,
            zIndex,
            visibility: opacity < 0.02 ? "hidden" : "visible",
          });
        });

        // Crossfade screenshots inside the real phone screen.
        screenLayers.forEach((screen) => {
          const index = Number(screen.dataset.index);
          const distance = Math.abs(position - index);

          const opacity = Math.max(0, 1 - distance);

          gsap.set(screen, {
            opacity,
            zIndex: index,
            visibility: opacity < 0.01 ? "hidden" : "visible",
          });
        });

        // Update the active navigation indicator.
        const nearest = Math.max(
          0,
          Math.min(LAST_INDEX, Math.round(position))
        );

        setActiveIndex((previous) =>
          previous === nearest ? previous : nearest
        );
      };

      renderGalleryRef.current = renderGallery;

      motionStateRef.current.value = 0;
      renderGallery(0);

      // Responsive spacing.
      const handleResize = () => {
        stepPxRef.current = getStepPx();

        if (!dragRef.current) {
          renderGallery(motionStateRef.current.value);
        }
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);

        gsap.killTweensOf(motionStateRef.current);

        renderGalleryRef.current = null;
        animationRef.current = null;
        dragRef.current = null;
      };
    },
    { scope: sectionRef }
  );

  // --------------------------------------------------
  // SMOOTH SNAP ANIMATION
  // --------------------------------------------------

  const animateTo = (index) => {
    const target = Math.max(0, Math.min(LAST_INDEX, index));

    gsap.killTweensOf(motionStateRef.current);

    if (reducedMotionRef.current) {
      motionStateRef.current.value = target;
      renderGalleryRef.current?.(target);
      return;
    }

    animationRef.current = gsap.to(motionStateRef.current, {
      value: target,
      duration: 0.48,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => {
        renderGalleryRef.current?.(
          motionStateRef.current.value
        );
      },
      onComplete: () => {
        animationRef.current = null;
      },
    });
  };

  // --------------------------------------------------
  // MOUSE AND TOUCH DRAGGING
  // --------------------------------------------------

  const handlePointerDown = (event) => {
    // Only accept primary mouse button.
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    // Navigation buttons must remain clickable.
    if (
      event.target instanceof Element &&
      event.target.closest("button")
    ) {
      return;
    }

    const stage = stageRef.current;
    if (!stage) return;

    // Stop any previous snap animation.
    gsap.killTweensOf(motionStateRef.current);

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: motionStateRef.current.value,
      moved: false,
    };

    // Continue receiving pointer movement even outside the phone.
    stage.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - drag.startX;

    if (Math.abs(deltaX) > 4) {
      drag.moved = true;
    }

    if (!drag.moved) return;

    // Dragging right advances to the previous screenshot
    // visually entering from the left side.
    const nextPosition = Math.max(
      0,
      Math.min(
        LAST_INDEX,
        drag.startPosition +
        deltaX / stepPxRef.current
      )
    );

    motionStateRef.current.value = nextPosition;

    renderGalleryRef.current?.(nextPosition);
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const stage = stageRef.current;

    if (stage?.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }

    dragRef.current = null;

    if (drag.moved) {
      // Snap to the closest screenshot after releasing.
      animateTo(
        Math.round(motionStateRef.current.value)
      );
    }
  };

  const handlePointerCancel = (event) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;

    animateTo(
      Math.round(motionStateRef.current.value)
    );
  };

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const goToSlide = (index) => {
    animateTo(index);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }
  };

  // --------------------------------------------------
  // COMPONENT
  // --------------------------------------------------

  return (
    <section
      ref={sectionRef}
      id="peek-inside"
      aria-labelledby="peek-inside-heading"
      className="relative overflow-x-clip bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2
          id="peek-inside-heading"
          className="font-serif text-4xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-5xl lg:text-[3.5rem]"
        >
          Peek{" "}
          <span className="camrilla-gradient-text">
            Inside
          </span>
        </h2>

        <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          <span className="camrilla-gradient-text">PEEK INSIDE</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
        </p>

        <p className="mt-5 text-base font-semibold text-[#1A1215] sm:text-lg">
          A Simple & Easy to Use Business Software For Photographers.
        </p>

        <p className="mt-2 text-sm leading-relaxed text-[#5C4D52] sm:text-base">
          Camrilla is MUST HAVE APP you need to have in your phone.
        </p>
      </div>

      {/* Interactive gallery */}
      <div
        ref={stageRef}
        role="region"
        aria-label="Interactive Camrilla application screenshot gallery"
        aria-roledescription="draggable carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="relative mx-auto mt-8 flex h-[530px] w-full max-w-[1500px] touch-pan-y select-none flex-col items-center justify-center cursor-grab active:cursor-grabbing focus-visible:outline-none sm:mt-10 sm:h-[640px] lg:mt-12 lg:h-[740px]"
      >
        {/* Background lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[440px] sm:w-[440px] lg:h-[540px] lg:w-[540px]"
          style={{
            background:
              "radial-gradient(circle, rgba(251,97,48,0.16) 0%, rgba(230,56,73,0.12) 45%, rgba(204,19,78,0.07) 70%, transparent 100%)",
          }}
        />

        {/* Surrounding screenshots */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          {PANEL_INDICES.map((index) => {
            const shot = getScreenshot(index);

            return (
              <div
                key={`panel-${index}`}
                data-peek-panel
                data-index={index}
                aria-hidden="true"
                className="absolute left-1/2 top-[48%] h-[245px] w-[138px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md bg-white shadow-[0_15px_35px_rgba(26,18,21,0.14)] will-change-transform sm:h-[355px] sm:w-[200px] lg:h-[455px] lg:w-[256px]"
              >
                <Image
                  src={shot.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 153px, (max-width: 1023px) 220px, 280px"
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>

        {/* Central smartphone */}
        <div className="pointer-events-none relative z-40 aspect-[348/691] w-[205px] shrink-0 select-none sm:w-[265px] lg:w-[320px]">

          {/* Actual screenshot viewport */}
          <div
            className="absolute z-10 overflow-hidden bg-[#FFF4F3]"
            style={SCREEN_BOUNDS}
          >
            {SCREENSHOTS.map((shot, index) => (
              <div
                key={`phone-screen-${shot.id}`}
                data-phone-screen
                data-index={index}
                className="absolute inset-0"
              >
                <Image
                  src={shot.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 174px, (max-width: 1023px) 225px, 271px"
                  className="object-contain"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>

          {/* Transparent smartphone frame */}
          <Image
            src={silverPhoneFrame}
            alt="Camrilla application displayed on a smartphone"
            fill
            sizes="(max-width: 767px) 205px, (max-width: 1023px) 265px, 320px"
            className="absolute inset-0 z-20 object-contain drop-shadow-[0_22px_45px_rgba(26,18,21,0.19)]"
            priority
          />
        </div>

        {/* Navigation controls placed cleanly below the phone bezel */}
        <div className="relative z-50 mt-8 flex flex-col items-center gap-3 sm:mt-10">

          <p
            aria-live="polite"
            className="text-xs font-medium tracking-wide text-[#5C4D52] sm:text-sm"
          >
            {SCREENSHOTS[activeIndex]?.title}
          </p>

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous screenshot"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0E4E6] bg-white text-[#CC134E] shadow-sm transition-colors hover:bg-[#FFF0EC] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Seven screenshot indicators */}
            <div
              role="tablist"
              aria-label="Camrilla application screenshots"
              className="flex items-center gap-2"
            >
              {SCREENSHOTS.map((shot, index) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  aria-label={`View ${shot.title}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index
                      ? "camrilla-gradient w-7"
                      : "w-2.5 bg-[#E6D6D8] hover:bg-[#CC134E]/50"
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === LAST_INDEX}
              aria-label="Next screenshot"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0E4E6] bg-white text-[#CC134E] shadow-sm transition-colors hover:bg-[#FFF0EC] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
