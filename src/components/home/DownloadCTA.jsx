"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CONTACT_INFO, NEWSLETTER_COPY } from "@/lib/constants";

export default function DownloadCTA() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatusMessage("Please enter a valid email address.");
      return;
    }
    setStatusMessage(
      `Newsletter backend is not yet connected — reach us directly at ${CONTACT_INFO.email}.`
    );
  };

  return (
    <section
      id="community"
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFF4EC] via-[#FFF2F4] to-[#FDECF3] pt-16 pb-32 sm:pt-20 sm:pb-36"
    >
      {/* Subtle ambient Camrilla glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#FB6130]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#CC134E]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#F0DFE3] bg-white/85 px-6 py-10 text-center shadow-[0_24px_60px_rgba(204,19,78,0.08)] backdrop-blur-md sm:px-12 sm:py-14">
          <h2
            id="newsletter-heading"
            className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[2.95rem]"
          >
            {NEWSLETTER_COPY.headingPrefix}{" "}
            <span className="camrilla-gradient-text">
              {NEWSLETTER_COPY.headingHighlight}
            </span>
          </h2>

          <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            <span className="camrilla-gradient-text">{NEWSLETTER_COPY.eyebrow}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          </p>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C4D52] sm:text-base">
            {NEWSLETTER_COPY.description}
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (statusMessage) setStatusMessage("");
              }}
              placeholder={NEWSLETTER_COPY.placeholder}
              className="h-12 flex-1 rounded-full border border-[#EBDADF] bg-white px-5 text-sm text-[#1A1215] shadow-xs placeholder:text-[#8A797F] focus:border-[#CC134E] focus:outline-none focus:ring-2 focus:ring-[#CC134E]/20"
            />
            <button
              type="submit"
              className="camrilla-gradient inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-white shadow-md shadow-[#CC134E]/20 transition-all hover:opacity-95 hover:shadow-lg hover:shadow-[#CC134E]/25"
            >
              <span>{NEWSLETTER_COPY.buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {statusMessage && (
            <p
              role="status"
              className="mt-3 text-xs font-medium text-[#CC134E] sm:text-sm"
            >
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
