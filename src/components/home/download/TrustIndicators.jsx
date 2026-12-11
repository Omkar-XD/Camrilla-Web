import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

const STUDIO_BADGES = [
  { initials: "WS", label: "Wedding Studio", bg: "bg-[#FB6130]" },
  { initials: "PS", label: "Portrait Studio", bg: "bg-[#E63849]" },
  { initials: "CS", label: "Commercial Studio", bg: "bg-[#CC134E]" },
  { initials: "EV", label: "Event Photography", bg: "bg-[#A0044E]" },
];

export default function TrustIndicators({ className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2.5 text-center lg:items-start lg:text-left",
        className
      )}
    >
      <div className="flex -space-x-2" aria-hidden="true">
        {STUDIO_BADGES.map((badge) => (
          <span
            key={badge.initials}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white shadow-xs",
              badge.bg
            )}
          >
            {badge.initials}
          </span>
        ))}
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0EC] text-[#CC134E] ring-2 ring-white shadow-xs">
          <Camera className="h-3.5 w-3.5" />
        </span>
      </div>

      <div>
        <h3 className="font-serif text-lg font-normal text-[#1A1215] sm:text-xl">
          Trusted By:{" "}
          <span className="camrilla-gradient-text font-semibold">
            4,500+ Photographers
          </span>
        </h3>
        <p className="mt-0.5 text-xs text-[#5C4D52] sm:text-sm">
          Wedding, Portrait &amp; Commercial Studios
        </p>
      </div>
    </div>
  );
}
