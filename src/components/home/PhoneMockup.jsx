import { forwardRef } from "react";
import Image from "next/image";
import splashPhoneImg from "@/assets/images/splashscreen.png";
import { cn } from "@/lib/utils";

/**
 * Exact screen aperture inside splashscreen.png (941x1672):
 * x: 161..779 (w=619), y: 284..1383 (h=1100)
 */
const SCREEN_BOUNDS = {
  left: "17.11%",
  top: "16.99%",
  width: "65.78%",
  height: "65.79%",
};

const FRAME_CLIP_PATH =
  "polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 17.11% 16.99%, 17.11% 82.78%, 82.89% 82.78%, 82.89% 16.99%, 17.11% 16.99%)";

const PhoneMockup = forwardRef(function PhoneMockup(
  { children, className },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[941/1672] w-full select-none",
        className
      )}
    >
      {/* Clipped screen viewport sitting behind the transparent phone bezel */}
      <div
        className="absolute z-10 overflow-hidden bg-[#1A1215]"
        style={SCREEN_BOUNDS}
      >
        {children}
      </div>

      {/* Transparent white smartphone bezel frame layered above screen content */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ clipPath: FRAME_CLIP_PATH }}
        aria-hidden="true"
      >
        <Image
          src={splashPhoneImg}
          alt=""
          fill
          sizes="(max-width: 767px) 76vw, clamp(340px, 37vw, 560px)"
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
});

export default PhoneMockup;
