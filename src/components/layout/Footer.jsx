import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import appLogo from "@/assets/logo/app-logo.webp";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import {
  ANDROID_PLAY_STORE_URL,
  CONTACT_INFO,
  DOWNLOAD_QR_URL,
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
    <footer className="relative w-full overflow-visible border-t border-white/10 bg-[#1A1215] text-white">
      {/* Subtle Camrilla warm ambient glow matching Testimonials */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/4 h-72 w-72 rounded-full bg-[#FB6130]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#CC134E]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-12 pt-1 sm:px-8 sm:pb-14 lg:px-10">
        {/* Straddling Rounded Camrilla Gradient CTA Banner */}
        <div className="camrilla-gradient -mt-24 mb-14 flex flex-col items-center justify-between gap-8 rounded-[24px] px-7 py-8 text-white shadow-[0_24px_60px_rgba(204,19,78,0.22)] sm:px-10 sm:py-9 lg:flex-row">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="font-sans text-2xl leading-tight font-bold tracking-tight text-white sm:text-[1.75rem]">
              Ready to Organize Your Photography Business?
            </h2>
            <p className="mt-2.5 font-poppins text-sm leading-relaxed text-white/90 sm:text-[15px]">
              Download Camrilla and manage your assignments, leads, payments,
              and reminders effortlessly.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-4 rounded-2xl border border-white/25 bg-white/15 p-4 backdrop-blur-sm sm:flex-row sm:gap-5">
            <AndroidDownloadButton className="min-w-[205px] rounded-xl px-5 py-3 shadow-md" />

            <div className="flex flex-col items-center">
              <div className="rounded-xl bg-white p-2 shadow-sm">
                <QRCodeSVG
                  value={DOWNLOAD_QR_URL}
                  size={84}
                  bgColor="#FFFFFF"
                  fgColor="#1A1215"
                  level="M"
                  aria-label="Scan QR code to download Camrilla on Google Play"
                />
              </div>
              <span className="mt-1.5 text-[11px] font-medium text-white/95">
                Scan to Download
              </span>
            </div>
          </div>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Camrilla Brand + Contact Email */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB6130]"
              >
                <Image
                  src={appLogo}
                  alt={`${SITE_META.name} logo`}
                  width={34}
                  height={34}
                  className="h-8.5 w-8.5 rounded-lg object-contain shadow-xs"
                />
                <span className="font-heading text-lg font-extrabold tracking-tight text-white uppercase">
                  {SITE_META.name}
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/70">
                {SITE_META.tagline} — Assignments, Leads, Payments &amp;
                Reminders in one app.
              </p>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="mt-4 inline-flex items-center gap-2.5 text-xs font-medium text-white/80 transition-colors hover:text-[#FB6130]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#FB6130]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Side: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-bold text-white">Our Company</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="transition-colors hover:text-[#FB6130]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white">Product</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#FB6130]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold text-white">Contact</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
                <li>
                  <a
                    href="#faq"
                    className="transition-colors hover:text-[#FB6130]"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-[#FB6130]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li className="leading-relaxed text-white/60">
                  {CONTACT_INFO.address}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65">
          <p>
            © {year} {SITE_META.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 font-medium">
            <a
              href={ANDROID_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FB6130] transition-colors hover:text-white"
            >
              Google Play
            </a>
            <a
              href={CONTACT_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FB6130]"
            >
              camrilla.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
