import Image from "next/image";
import avatar1 from "@/assets/trusted images/1.webp";
import avatar2 from "@/assets/trusted images/2.webp";
import avatar3 from "@/assets/trusted images/3.webp";
import avatar4 from "@/assets/trusted images/4.webp";
import avatar5 from "@/assets/trusted images/5.webp";
import { cn } from "@/lib/utils";

const TRUSTED_AVATARS = [
  { src: avatar1, alt: "Camrilla photographer 1" },
  { src: avatar2, alt: "Camrilla photographer 2" },
  { src: avatar3, alt: "Camrilla photographer 3" },
  { src: avatar4, alt: "Camrilla photographer 4" },
  { src: avatar5, alt: "Camrilla photographer 5" },
];

export default function TrustIndicators({ className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 text-center lg:items-start lg:text-left",
        className
      )}
    >
      <div className="flex -space-x-2.5">
        {TRUSTED_AVATARS.map((avatar, index) => (
          <div
            key={index}
            className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-white shadow-sm sm:h-11 sm:w-11"
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-xl leading-snug text-[#1A1215] sm:text-[22px]">
          <span className="font-sans font-normal">Trusted By: </span>
          <span className="camrilla-gradient-text font-serif font-semibold">
            4,500+ Photographers
          </span>
        </h3>
        <p className="mt-0.5 text-xs text-[#5C4D52] sm:text-[13px]">
          Wedding, Portrait &amp; Commercial Studios
        </p>
      </div>
    </div>
  );
}
