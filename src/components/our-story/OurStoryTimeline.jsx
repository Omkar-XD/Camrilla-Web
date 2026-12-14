"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Bell,
  Calendar,
  CheckSquare,
  ClipboardList,
  IndianRupee,
  TrendingUp,
} from "lucide-react";
import facebookLogo from "@/assets/logo/facebook.png";
import instagramLogo from "@/assets/logo/instagram.png";
import twitterLogo from "@/assets/logo/twitter.png";
import seminarImg from "@/assets/story-image/download.png";
import orderbookImg from "@/assets/story-image/2.png";
import camrillaHandImg from "@/assets/story-image/3.png";
import cameraBagImg from "@/assets/story-image/4.png";
import cashflowImg from "@/assets/story-image/5.png";
import mountainJourneyImg from "@/assets/story-image/6.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const KEY_QUESTIONS = [
  { text: "How much orders I have?", Icon: ClipboardList },
  { text: "How much orders I have closed?", Icon: CheckSquare },
  { text: "What is the turnover of business this month?", Icon: TrendingUp },
  { text: "What is the pending amount yet to receive?", Icon: IndianRupee },
  { text: "What is my schedule for next months?", Icon: Calendar },
  { text: "Reminding about events in advance?", Icon: Bell },
];

const SOCIAL_ITEMS = [
  {
    name: "Facebook",
    handle: "@camrillatheapp",
    href: "https://www.facebook.com/camrillatheapp/",
    logo: facebookLogo,
  },
  {
    name: "Instagram",
    handle: "@camrillatheapp",
    href: "https://www.instagram.com/camrillatheapp/",
    logo: instagramLogo,
  },
  {
    name: "Twitter",
    handle: "@CamrillaA",
    href: "https://twitter.com/CamrillaA?s=08",
    logo: twitterLogo,
  },
];

/* Story illustration helper using real assets from src/assets/story-image/ */

export default function OurStoryTimeline() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const rows = Array.from(container.querySelectorAll("[data-story-row]"));
      if (!rows.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(rows, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 84%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-6xl px-4 pb-8 font-poppins sm:px-6 sm:pb-10 lg:px-8"
    >
      {/* Winding Vertical Dotted Timeline Spine with Pink Milestone Dots directly on the path */}
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 1960"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute left-1/2 top-6 hidden h-[94%] w-32 -translate-x-1/2 md:block"
        >
          {/* Smooth winding dotted path passing directly through each milestone center */}
          <path
            d="M 62 18 C 94 75, 92 145, 78 215 C 62 295, 28 360, 40 455 C 52 545, 96 615, 80 710 C 66 795, 24 875, 38 975 C 52 1070, 96 1145, 80 1245 C 64 1340, 26 1415, 40 1515 C 54 1610, 92 1695, 76 1795 C 68 1845, 58 1895, 56 1940"
            stroke="#5C4D52"
            strokeOpacity="0.48"
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeLinecap="round"
          />

          {/* 7 Pink Milestone Dots positioned directly on the dotted curve */}
          {[
            { cx: 82, cy: 175 },
            { cx: 40, cy: 455 },
            { cx: 80, cy: 710 },
            { cx: 38, cy: 975 },
            { cx: 80, cy: 1245 },
            { cx: 40, cy: 1515 },
            { cx: 76, cy: 1795 },
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.cx} cy={pt.cy} r="10.5" fill="#F7A1AE" fillOpacity="0.82" />
              <circle cx={pt.cx} cy={pt.cy} r="5.5" fill="#B81D4E" />
            </g>
          ))}
        </svg>

        <div className="space-y-16 md:space-y-22">
          {/* ROW 1: Illustration Left | Content Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="flex justify-center">
              <Image
                src={seminarImg}
                alt="Digital Presence for Photography Business seminar illustration"
                className="h-auto w-full max-w-[420px] mix-blend-multiply lg:max-w-[460px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                THE BEGINNING
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                A Seminar That Sparked an Idea
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                It all started a year ago when our team was invited to give
                seminar on &ldquo;Digital Presence for Photography
                Business&rdquo; by Photography &amp; Videography Association
                Pune, India.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                By closely understanding the photography business as a third
                person&apos;s view, we really appreciated the work they are
                doing and energy they are putting into their business.
              </p>
            </div>
          </div>

          {/* ROW 2: Content Left | Illustration Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="order-2 md:order-1">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                THE FIRST STEP
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                From an Idea to{" "}
                <span className="camrilla-gradient-text">Orderbook (2017)</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                We wanted to help photographers to manage their business more
                easily and effectively, so to start with we came up with idea to
                &ldquo;replace photographer&apos;s diaries and excel sheets by a
                better and smart way to be organised&rdquo;.
              </p>
            </div>

            <div className="order-1 flex justify-center md:order-2">
              <Image
                src={orderbookImg}
                alt="Orderbook 2017 laptop and camera illustration"
                className="h-auto w-full max-w-[420px] mix-blend-multiply lg:max-w-[460px]"
              />
            </div>
          </div>

          {/* ROW 3: Illustration Left | Content Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="flex justify-center">
              <Image
                src={camrillaHandImg}
                alt="Hand holding smartphone with Camrilla app"
                className="h-auto w-full max-w-[330px] mix-blend-multiply lg:max-w-[370px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                A MORE SPECIALIZED APPROACH
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                Here Comes{" "}
                <span className="camrilla-gradient-text">Camrilla</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                We launched the app called Orderbook in 2017 which got really
                good response and good reviews. Many photographers were
                suggesting us changes and improvements. App users were very
                happy and they were sharing the app with their colleagues and
                groups.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                We understand the value of role of this app into the business of
                photographers and decided to give it a more specialized
                approach.
              </p>
            </div>
          </div>

          {/* ROW 4: Content Left | Illustration Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="order-2 md:order-1">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                WHAT IS CAMRILLA?
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                A Personal Assistant for Photographers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                Camrilla is word derived from word CAMARILLA &mdash; meaning
                community or group of people.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                Camrilla satisfies all basic needs of photographers and
                videographers.
              </p>
            </div>

            <div className="order-1 flex justify-center md:order-2">
              <Image
                src={cameraBagImg}
                alt="DSLR camera and photography gear bag"
                className="h-auto w-full max-w-[420px] mix-blend-multiply lg:max-w-[460px]"
              />
            </div>
          </div>

          {/* ROW 5: Illustration Left | Content Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="flex justify-center">
              <Image
                src={cashflowImg}
                alt="Photographer reviewing studio analytics and cashflow on laptop"
                className="h-auto w-full max-w-[420px] mix-blend-multiply lg:max-w-[460px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                WHY ORGANIZATION MATTERS
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                The Real Problem We Solve
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                For successful and profitable business being organised is very
                important. Simple task of getting orders and receiving payment
                plays very important role in every business. Most of the
                business owners even don&apos;t know what are the payments yet
                their clients have not paid them. Receiving pending payments
                helps business owners and freelancers to maintain their
                cashflow.
              </p>
            </div>
          </div>

          {/* ROW 6: Content Left | 6 Questions Box Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                A TOP VIEW OF YOUR BUSINESS
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                Answers to the Key Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                With this first version of Camrilla we are trying to give
                photographers and videographers top view of their business. It
                gives answers to:
              </p>
            </div>

            <div className="rounded-3xl border border-[#F4DDE2] bg-[#FCEEEF]/90 p-5 shadow-[0_12px_34px_rgba(204,19,78,0.06)] sm:p-6">
              <ul className="space-y-3">
                {KEY_QUESTIONS.map(({ text, Icon }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 text-sm font-medium text-[#1A1215]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#CC134E] shadow-2xs">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ROW 7: Illustration Left | Content Right */}
          <div
            data-story-row
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
          >
            <div className="flex justify-center">
              <Image
                src={mountainJourneyImg}
                alt="Photographer standing on mountain ridge at sunrise"
                className="h-auto w-full max-w-[420px] mix-blend-multiply lg:max-w-[460px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#CC134E] uppercase">
                THE JOURNEY CONTINUES
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-snug font-bold italic text-[#1A1215] sm:text-[1.9rem]">
                A One Stop Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D52]">
                Truly Camrilla is one stop solution for all this and we promise
                to make this app even better and more helpful to all shutterbugs
                out there. It is only possible with all your help and support
                and suggestions.
              </p>
              <p className="mt-3 text-sm font-medium text-[#1A1215]">
                Looking forward to have an amazing journey with you all!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom "We Are Everywhere" Rounded Strip */}
      <div
        data-story-row
        className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#F4DDE2] bg-[#FCEEEF]/85 px-7 py-7 text-center shadow-[0_14px_38px_rgba(204,19,78,0.06)] sm:flex-row sm:px-10 sm:text-left"
      >
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1A1215]">
            We Are Everywhere
          </h2>
          <p className="mt-1 text-sm text-[#5C4D52]">
            You can follow us on Facebook, Instagram and Twitter.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {SOCIAL_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
                <Image
                  src={item.logo}
                  alt={`${item.name} logo`}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="mt-1.5 text-xs font-bold text-[#1A1215]">
                {item.name}
              </span>
              <span className="text-[11px] text-[#5C4D52]">{item.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
