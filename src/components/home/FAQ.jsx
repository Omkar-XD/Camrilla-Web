"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-[#FFF9F7] to-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & Short Intro */}
          <div className="lg:col-span-5">
            <h2
              id="faq-heading"
              className="font-serif text-3xl leading-tight font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[2.95rem]"
            >
              Frequently Asked{" "}
              <span className="camrilla-gradient-text">Questions</span>
            </h2>

            <p className="mt-2.5 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
              <span className="camrilla-gradient-text">FAQ</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C4D52] sm:text-base">
              Everything photographers and studio owners ask about Camrilla’s
              plans, cloud data safety, and support.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#1A1215] p-5 text-white shadow-[0_14px_34px_rgba(26,18,21,0.14)]">
              <p className="text-xs font-semibold tracking-wider text-[#FB6130] uppercase">
                Need direct help?
              </p>
              <p className="mt-1.5 text-sm text-white/75">
                Reach our team at{" "}
                <a
                  href="mailto:camrilla.app@gmail.com"
                  className="font-semibold text-white underline decoration-[#FB6130] underline-offset-4 hover:text-[#FB6130]"
                >
                  camrilla.app@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Accessible Accordion */}
          <div className="space-y-3.5 lg:col-span-7">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const triggerId = `faq-trigger-${index}`;

              return (
                <div
                  key={item.question}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-[#1A1215] text-white transition-shadow",
                    isOpen
                      ? "border-[#FB6130]/45 shadow-[0_14px_36px_rgba(204,19,78,0.16)]"
                      : "border-white/10 shadow-[0_8px_24px_rgba(26,18,21,0.1)]"
                  )}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB6130]"
                  >
                    <span className="font-heading text-base font-bold text-white sm:text-[17px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#FB6130] transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-white/75 sm:px-6 sm:pb-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
