import Image from "next/image";
import Link from "next/link";
import appLogo from "@/assets/logo/app-logo.webp";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import {
  ANDROID_PLAY_STORE_URL,
  CONTACT_INFO,
  SITE_META,
} from "@/lib/constants";

const COMPANY_LINKS = [
  { label: "Why Camrilla", href: "#why-camrilla" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "camrilla.com", href: CONTACT_INFO.website, external: true },
];

const PRODUCT_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Peek Inside", href: "#peek-inside" },
  { label: "Smart Receipts", href: "#auto-receipts" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden border-t border-[#EFE6E8] bg-[#F7F5F4] text-[#1A1215]">
      {/* Subtle bottom-left Camrilla brand accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-[#FB6130]/15 via-[#E63849]/10 to-transparent blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Camrilla Brand + Play Store Download Button */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC134E] rounded-lg"
              >
                <Image
                  src={appLogo}
                  alt={`${SITE_META.name} logo`}
                  width={34}
                  height={34}
                  className="h-8.5 w-8.5 rounded-lg object-contain shadow-xs"
                />
                <span className="font-heading text-lg font-extrabold tracking-tight text-[#1A1215] uppercase">
                  {SITE_META.name}
                </span>
              </Link>
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-[#5C4D52]">
                {SITE_META.tagline} — Assignments, Leads, Payments &amp;
                Reminders in one app.
              </p>
            </div>

            <div>
              <AndroidDownloadButton />
            </div>
          </div>

          {/* Right Side: 3 Clean Link Columns + Bottom Copyright Row */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-bold text-[#1A1215]">
                  Our Company
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-xs text-[#5C4D52]">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="transition-colors hover:text-[#CC134E]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold text-[#1A1215]">Product</h3>
                <ul className="mt-3.5 space-y-2.5 text-xs text-[#5C4D52]">
                  {PRODUCT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#CC134E]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-xs font-bold text-[#1A1215]">Contact</h3>
                <ul className="mt-3.5 space-y-2.5 text-xs text-[#5C4D52]">
                  <li>
                    <a
                      href="#faq"
                      className="transition-colors hover:text-[#CC134E]"
                    >
                      FAQs
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="break-all transition-colors hover:text-[#CC134E]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-[#CC134E]"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </li>
                  <li className="leading-relaxed text-[#5C4D52]/85">
                    {CONTACT_INFO.address}
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9DFE1] pt-5 text-xs text-[#5C4D52]">
              <p>
                ©{year} {SITE_META.name}. All rights reserved.
              </p>

              <div className="flex items-center gap-4 font-medium">
                <a
                  href={ANDROID_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#CC134E] transition-colors hover:text-[#A0044E]"
                >
                  Google Play
                </a>
                <a
                  href={CONTACT_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#CC134E]"
                >
                  camrilla.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
