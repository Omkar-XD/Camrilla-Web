"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import appLogo from "@/assets/logo/app-logo.webp";
import { GOOGLE_PLAY_URL, NAV_LINKS, SITE_META } from "@/lib/constants";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 font-poppins sm:px-8 sm:pt-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Independent Top-Left Camrilla Logo */}
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63849]"
          aria-label={`${SITE_META.name} home`}
        >
          <Image
            src={appLogo}
            alt={`${SITE_META.name} logo`}
            width={38}
            height={38}
            className="h-9 w-9 rounded-xl object-contain shadow-sm sm:h-10 sm:w-10"
            priority
          />
          <span className="font-heading text-xl font-bold tracking-tight text-[#1A1215]">
            {SITE_META.name}
          </span>
        </Link>

        {/* Independent Top-Right Floating White Navigation Pill */}
        <div className="pointer-events-auto flex items-center rounded-full bg-white p-1.5 shadow-[0_8px_28px_rgba(26,18,21,0.06)]">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 pl-6 pr-4 lg:flex"
          >
            {NAV_LINKS.map((item, index) => {
              const isActive =
                item.href === "/our-story"
                  ? pathname === "/our-story"
                  : item.href === "/blog"
                  ? pathname.startsWith("/blog")
                  : index === 0 && pathname === "/";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 font-poppins text-[15.5px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "camrilla-gradient-text"
                      : "text-[#111111] hover:text-[#CC134E]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="camrilla-gradient hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#CC134E]/20 transition-all hover:opacity-95 hover:shadow-md hover:shadow-[#CC134E]/25 sm:inline-flex"
            aria-label="Download Camrilla App on Google Play"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download App</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1A1215] transition-colors hover:bg-[#FFF0EC] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto ml-auto mt-2.5 w-full max-w-xs rounded-3xl border border-[#F0E4E6] bg-white/95 p-4 shadow-xl shadow-[#1A1215]/10 backdrop-blur-md lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#1A1215] transition-colors hover:bg-[#FFF0EC] hover:text-[#CC134E]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="camrilla-gradient mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm sm:hidden"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download App</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
