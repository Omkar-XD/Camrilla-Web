import { forwardRef } from "react";
import Image from "next/image";
import { CheckCircle2, Smartphone, ArrowUpRight } from "lucide-react";
import appLogo from "@/assets/logo/app-logo.webp";
import { DOWNLOAD_PANEL_COPY, GOOGLE_PLAY_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

const DownloadPanel = forwardRef(function DownloadPanel({ className }, ref) {
  return (
    <div
      ref={ref}
      id="download"
      className={cn(
        "w-full max-w-md rounded-3xl border border-[#F0E4E6] bg-white/95 p-6 shadow-xl shadow-[#CC134E]/5 backdrop-blur-sm sm:p-8",
        className
      )}
    >
      <div className="mb-5 flex items-center gap-3.5">
        <Image
          src={appLogo}
          alt="Camrilla app icon"
          width={48}
          height={48}
          className="h-12 w-12 rounded-2xl object-contain shadow-sm"
        />
        <div>
          <span className="inline-block rounded-full bg-[#FFF0EC] px-3 py-0.5 text-xs font-semibold text-[#CC134E]">
            {DOWNLOAD_PANEL_COPY.eyebrow}
          </span>
          <p className="mt-1 text-xs font-medium text-[#5C4D52]">
            Order Book For Photographers
          </p>
        </div>
      </div>

      <h2 className="font-heading text-2xl font-bold tracking-tight text-[#1A1215] sm:text-3xl">
        {DOWNLOAD_PANEL_COPY.headline}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-[#5C4D52] sm:text-base">
        {DOWNLOAD_PANEL_COPY.description}
      </p>

      <ul className="mt-5 space-y-2.5">
        {DOWNLOAD_PANEL_COPY.highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm text-[#1A1215]"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FB6130]"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="camrilla-gradient inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#CC134E]/20 transition-all hover:opacity-95 hover:shadow-lg hover:shadow-[#CC134E]/25 sm:w-auto"
          aria-label="Download Camrilla on Google Play"
        >
          <Smartphone className="h-4 w-4" aria-hidden="true" />
          <span>{DOWNLOAD_PANEL_COPY.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
});

export default DownloadPanel;
