"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CARD_STYLES = [
  {
    bg: "bg-[#FFB3D9]",
    text: "text-[#2A0A18]",
    subtext: "text-[#2A0A18]/80",
    shapeColor: "bg-[#FF6E8D]/80",
    shapeClass: "-right-10 -bottom-10 h-44 w-52 rounded-tl-[64px] -rotate-12",
  },
  {
    bg: "bg-[#FF8C24]",
    text: "text-[#240B06]",
    subtext: "text-[#240B06]/85",
    shapeColor: "bg-[#E64D1E]/80",
    shapeClass: "right-4 -top-8 h-36 w-36 rounded-b-[48px] rotate-6",
  },
  {
    bg: "bg-[#FFE6D6]",
    text: "text-[#1A1215]",
    subtext: "text-[#5C4D52]",
    shapeColor: "bg-[#FB6130]/35",
    shapeClass: "-right-8 -top-6 h-40 w-40 rounded-bl-[56px] rotate-12",
  },
  {
    bg: "bg-[#FFE0E8]",
    text: "text-[#240915]",
    subtext: "text-[#240915]/80",
    shapeColor: "bg-[#CC134E]/30",
    shapeClass: "-left-10 -bottom-10 h-40 w-48 rounded-tr-[64px] rotate-12",
  },
  {
    bg: "bg-[#FFD4B8]",
    text: "text-[#1A1215]",
    subtext: "text-[#5C4D52]",
    shapeColor: "bg-[#F0463D]/35",
    shapeClass: "-right-8 -bottom-8 h-40 w-44 rounded-tl-[52px] -rotate-6",
  },
];

const LOOP_ITEMS = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

export default function Testimonials() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isPausedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const tweenRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getLoopWidth = () => track.scrollWidth / 2;

    const tick = (_time, deltaTime) => {
      if (prefersReduced || isDraggingRef.current || isPausedRef.current) return;
      const loopWidth = getLoopWidth();
      if (!loopWidth) return;

      // Smooth constant circular drift (~48px/sec)
      const step = (deltaTime / 1000) * 48;
      offsetRef.current = gsap.utils.wrap(
        -loopWidth,
        0,
        offsetRef.current - step
      );
      gsap.set(track, { x: offsetRef.current });
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, []);

  const handlePointerDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    if (tweenRef.current) tweenRef.current.kill();

    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    const loopWidth = track.scrollWidth / 2;
    if (!loopWidth) return;

    const dx = e.clientX - dragStartXRef.current;
    offsetRef.current = gsap.utils.wrap(
      -loopWidth,
      0,
      dragStartOffsetRef.current + dx
    );
    gsap.set(track, { x: offsetRef.current });
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const nudgeBy = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = track.scrollWidth / 2;
    if (!loopWidth) return;

    if (tweenRef.current) tweenRef.current.kill();

    const stepPx = 360 * direction;
    const proxy = { val: offsetRef.current };

    tweenRef.current = gsap.to(proxy, {
      val: offsetRef.current + stepPx,
      duration: 0.55,
      ease: "power2.out",
      onUpdate: () => {
        offsetRef.current = gsap.utils.wrap(-loopWidth, 0, proxy.val);
        gsap.set(track, { x: offsetRef.current });
      },
    });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#1A1215] py-16 text-white sm:py-22"
    >
      {/* Subtle Camrilla warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#FB6130]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#CC134E]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="testimonials-heading"
              className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-white sm:text-4xl lg:text-[3.1rem]"
            >
              Some Talk of Our{" "}
              <span className="camrilla-gradient-text">
                Honorable Clients
              </span>
            </h2>
            <p className="mt-2.5 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#FFB299] uppercase sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              <span>TESTIMONIALS</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            </p>
          </div>

          {/* Circular Prev / Next Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => nudgeBy(1)}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1A1215] shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudgeBy(-1)}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1A1215] shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Circular Auto-Moving & Draggable Card Strip */}
      <div
        ref={viewportRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative z-10 mt-10 w-full cursor-grab overflow-hidden select-none active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
      >
        <div ref={trackRef} className="flex w-max gap-5 px-4 will-change-transform">
          {LOOP_ITEMS.map((client, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length];
            return (
              <article
                key={`${client.name}-${index}`}
                className={cn(
                  "relative flex h-[290px] w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-7 shadow-[0_18px_40px_rgba(0,0,0,0.22)] sm:h-[310px] sm:w-[345px] sm:p-8",
                  style.bg
                )}
              >
                {/* Bold geometric organic accent shape matching reference */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute z-0",
                    style.shapeColor,
                    style.shapeClass
                  )}
                />

                {/* Top: Bold Quote Icon + Statement */}
                <div className="relative z-10">
                  <svg
                    viewBox="0 0 32 24"
                    className={cn("h-6 w-8 fill-current", style.text)}
                    aria-hidden="true"
                  >
                    <path d="M11.6 0C5.4 2.8 1.6 8.2 1.6 15.2c0 4.6 3.1 8 7.2 8 3.8 0 6.8-2.9 6.8-6.7 0-3.6-2.7-6.4-6.2-6.4-.8 0-1.6.2-2.2.5.7-3.4 2.9-6.2 6.3-7.8L11.6 0zm17.2 0C22.6 2.8 18.8 8.2 18.8 15.2c0 4.6 3.1 8 7.2 8 3.8 0 6.8-2.9 6.8-6.7 0-3.6-2.7-6.4-6.2-6.4-.8 0-1.6.2-2.2.5.7-3.4 2.9-6.2 6.3-7.8L28.8 0z" />
                  </svg>

                  <p
                    className={cn(
                      "mt-4 font-heading text-lg leading-snug font-bold tracking-tight sm:text-[19px]",
                      style.text
                    )}
                  >
                    Camrilla keeps our photography assignments, client leads,
                    and payment schedules organized in one place.
                  </p>
                </div>

                {/* Bottom: Client Name & Role */}
                <div className="relative z-10">
                  <h3 className={cn("text-sm font-bold", style.text)}>
                    {client.name}
                  </h3>
                  <p className={cn("text-xs font-medium", style.subtext)}>
                    {client.role}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
