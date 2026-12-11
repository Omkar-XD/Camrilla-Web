"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import appLogo from "@/assets/logo/app-logo.webp";
import AndroidDownloadButton from "@/components/home/download/AndroidDownloadButton";
import IOSDownloadButton from "@/components/home/download/IOSDownloadButton";
import {
  ANDROID_PLAY_STORE_URL,
  IOS_APP_STORE_URL,
  SITE_META,
} from "@/lib/constants";

function detectPlatform() {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/.test(ua)) return "ios";
  return "desktop";
}

export default function DownloadPage() {
  const [platform] = useState(() => detectPlatform());

  useEffect(() => {
    if (platform === "android") {
      window.location.replace(ANDROID_PLAY_STORE_URL);
    } else if (platform === "ios" && IOS_APP_STORE_URL) {
      window.location.replace(IOS_APP_STORE_URL);
    }
  }, [platform]);

  return (
    <main className="camrilla-hero-bg flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <div className="w-full max-w-md rounded-3xl border border-[#F0E4E6] bg-white p-8 shadow-[0_20px_50px_rgba(26,18,21,0.08)]">
        <Image
          src={appLogo}
          alt={`${SITE_META.name} logo`}
          width={56}
          height={56}
          className="mx-auto h-14 w-14 rounded-2xl object-contain shadow-sm"
          priority
        />

        <h1 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#1A1215]">
          Download {SITE_META.name}
        </h1>

        {platform === "android" && (
          <p className="mt-2 text-sm text-[#5C4D52]">
            Redirecting you to Google Play Store… If you are not redirected
            automatically, tap below.
          </p>
        )}

        {platform === "ios" && !IOS_APP_STORE_URL && (
          <p className="mt-2 text-sm text-[#5C4D52]">
            Camrilla for iOS is coming soon. Meanwhile, Camrilla is available on
            Android via Google Play.
          </p>
        )}

        {platform === "desktop" && (
          <p className="mt-2 text-sm text-[#5C4D52]">
            Choose your platform below to get {SITE_META.name} on your phone.
          </p>
        )}

        <div className="mt-6 flex flex-col items-center gap-3">
          <AndroidDownloadButton className="w-full justify-center" />
          <IOSDownloadButton className="w-full justify-center" />
        </div>

        <Link
          href="/"
          className="mt-6 inline-block text-xs font-semibold text-[#CC134E] hover:underline"
        >
          ← Back to Camrilla Home
        </Link>
      </div>
    </main>
  );
}
