import { ANDROID_PLAY_STORE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function AndroidDownloadButton({ className }) {
  return (
    <a
      href={ANDROID_PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Camrilla on Google Play"
      className={cn(
        "group inline-flex min-w-[186px] items-center gap-3 rounded-xl border border-white/10 bg-[#0B0B0C] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB6130] active:translate-y-0",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.52.23-.998.61-1.34z"
        />
        <path
          fill="#34A853"
          d="M17.246 8.547L13.793 12l3.453 3.453 3.896-2.226c.86-.491.86-1.763 0-2.254l-3.896-2.426z"
        />
        <path
          fill="#FBBC05"
          d="M3.61 22.186L13.793 12l3.453 3.453-11.98 6.846c-.56.32-1.227.27-1.656-.113z"
        />
        <path
          fill="#EA4335"
          d="M17.246 8.547L5.266 1.701c-.429-.383-1.096-.433-1.656-.113L13.793 12l3.453-3.453z"
        />
      </svg>

      <span className="flex flex-col text-left leading-tight">
        <span className="text-[10px] font-medium tracking-wider text-white/80 uppercase">
          GET IT ON
        </span>
        <span className="text-[17px] font-semibold tracking-tight text-white">
          Google Play
        </span>
      </span>
    </a>
  );
}
