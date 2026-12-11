import Image from "next/image";
import Link from "next/link";
import appLogo from "@/assets/logo/app-logo.webp";
import { GOOGLE_PLAY_URL, NAV_LINKS, SITE_META } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F0E4E6] bg-[#FAF6F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Image
              src={appLogo}
              alt={`${SITE_META.name} logo`}
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl object-contain shadow-sm"
            />
            <div>
              <Link
                href="/"
                className="font-heading text-lg font-bold text-[#1A1215]"
              >
                {SITE_META.name}
              </Link>
              <p className="text-sm text-[#5C4D52]">{SITE_META.tagline}</p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#5C4D52]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#CC134E]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#CC134E] hover:text-[#A0044E]"
            >
              Google Play
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#F0E4E6] pt-6 text-xs text-[#5C4D52]">
          <p>© {year} {SITE_META.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
