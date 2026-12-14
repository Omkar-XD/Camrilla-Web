import { cn } from "@/lib/utils";

export default function QRDownloadCard({ className }) {
  return (
    <div className={cn("w-full text-center lg:text-left", className)}>
      <h2 className="font-serif text-3xl leading-[1.15] font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[2.65rem]">
        Easy Photography Studio{" "}
        <span className="camrilla-gradient-text">
          Management Software
        </span>
      </h2>

      <p className="mt-3 font-poppins text-sm leading-relaxed text-[#5C4D52] sm:text-[15px]">
        Camrilla, an app designed to serve the need of the photography CRM and
        photography studio management software. Fulfill your CRM for
        photographers need with our specifically curated app that also serves the
        need of the business software for photographers. It is an app that is a
        small and clean solution for all professional photographers out there.
      </p>

      <p className="mt-3 font-poppins text-sm font-medium text-[#1A1215] sm:text-[15px]">
        It solves a simple but quite important problem of{" "}
        <span className="camrilla-gradient-text font-semibold">
          Order – Cash – Reminder.
        </span>
      </p>
    </div>
  );
}
