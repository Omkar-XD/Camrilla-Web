import { IOS_APP_STORE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function IOSDownloadButton({ className }) {
  const isAvailable = Boolean(IOS_APP_STORE_URL);

  const buttonContent = (
    <>
      <svg
        viewBox="0 0 384 512"
        className="h-6 w-6 shrink-0 fill-current transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>

      <span className="flex flex-col text-left leading-tight">
        <span className="text-[10px] font-medium text-white/80">
          {isAvailable ? "Download on the" : "Coming Soon on"}
        </span>
        <span className="text-[17px] font-semibold tracking-tight text-white">
          App Store
        </span>
      </span>
    </>
  );

  if (!isAvailable) {
    return (
      <div
        role="button"
        aria-disabled="true"
        title="Camrilla for iOS is coming soon"
        className={cn(
          "group inline-flex min-w-[186px] cursor-not-allowed items-center gap-3 rounded-xl border border-white/10 bg-[#0B0B0C]/80 px-4 py-2.5 text-white/85 shadow-sm select-none",
          className
        )}
      >
        {buttonContent}
      </div>
    );
  }

  return (
    <a
      href={IOS_APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Camrilla on the App Store"
      className={cn(
        "group inline-flex min-w-[186px] items-center gap-3 rounded-xl border border-white/10 bg-[#0B0B0C] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB6130] active:translate-y-0",
        className
      )}
    >
      {buttonContent}
    </a>
  );
}
