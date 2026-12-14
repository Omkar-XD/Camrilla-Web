"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2 } from "lucide-react";
import paymentReminderPhoneImg from "@/assets/images/Customer_Payment_Reminder.png";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import { AUTO_RECEIPTS_COPY } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function AppShowcase() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const copyEl = section.querySelector("[data-receipts-copy]");
      const visualEl = section.querySelector("[data-receipts-visual]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (copyEl) gsap.set(copyEl, { opacity: 1, y: 0 });
        if (visualEl) gsap.set(visualEl, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (copyEl) {
          gsap.fromTo(
            copyEl,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (visualEl) {
          gsap.fromTo(
            visualEl,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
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
      id="auto-receipts"
      aria-labelledby="auto-receipts-heading"
      className="relative overflow-x-clip bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          {/* Left: Descriptive Content */}
          <div
            data-receipts-copy
            className="w-full max-w-xl flex-1 will-change-[opacity,transform]"
          >
            <h2
              id="auto-receipts-heading"
              className="font-serif text-3xl leading-tight font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[2.95rem]"
            >
              {AUTO_RECEIPTS_COPY.headingPrefix}{" "}
              <span className="camrilla-gradient-text">
                {AUTO_RECEIPTS_COPY.headingHighlight}
              </span>
            </h2>

            <p className="mt-2.5 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
              <span className="camrilla-gradient-text">{AUTO_RECEIPTS_COPY.eyebrow}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C4D52] sm:text-base">
              {AUTO_RECEIPTS_COPY.description}
            </p>

            <ul className="mt-6 space-y-3">
              {AUTO_RECEIPTS_COPY.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1A1215]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FB6130]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <AndroidDownloadButton />
            </div>
          </div>

          {/* Right: Actual Camrilla Due Payments + Floating Payment Reminder Card (no outer box) */}
          <div
            data-receipts-visual
            className="relative flex w-full max-w-[380px] shrink-0 justify-center sm:max-w-[420px] lg:max-w-[460px] will-change-[opacity,transform]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#FB6130]/16 via-[#E63849]/12 to-[#A0044E]/10 blur-2xl"
            />
            <Image
              src={paymentReminderPhoneImg}
              alt="Camrilla smartphone screen showing Due Payments and floating Payment Reminder receipt card"
              width={460}
              height={684}
              className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(160,4,78,0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
