import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import { CheckCircle2, Globe, Sparkles, ArrowUpRight } from "lucide-react";
import { ANDROID_PLAY_STORE_URL } from "@/lib/constants";

export const metadata = {
  title: "Our Story — Know About Our Journey in Making of Camrilla",
  description:
    "How Camrilla started from a photography association seminar in Pune, evolved from Orderbook (2017), and became the First Photographer’s Personal Assistant App.",
};

const BUSINESS_QUESTIONS = [
  "How much orders I have?",
  "How much orders I have closed?",
  "What is the turnover of business this month?",
  "What is the pending amount yet to receive?",
  "What is my schedule for next months?",
  "Reminding about events in advance?",
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/camrillatheapp/",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/camrillatheapp/",
  },
  {
    label: "Twitter",
    url: "https://twitter.com/CamrillaA?s=08",
  },
  {
    label: "Website",
    url: "https://www.camrilla.com/",
  },
];

export default function OurStoryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1215]">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Hero Header */}
        <section className="camrilla-hero-bg relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#1A1215]"
                aria-hidden="true"
              />
              <span className="camrilla-gradient-text">OUR STORY</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#1A1215]"
                aria-hidden="true"
              />
            </p>

            <h1 className="mt-4 font-serif text-3xl leading-[1.16] font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-5xl lg:text-[3.4rem]">
              Know about our journey in making of{" "}
              <span className="camrilla-gradient-text">Camrilla</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[#5C4D52]">
              <span className="rounded-full border border-[#F0E4E6] bg-white/90 px-4 py-1.5 shadow-2xs">
                Pune, India Seminar
              </span>
              <span className="rounded-full border border-[#F0E4E6] bg-white/90 px-4 py-1.5 shadow-2xs">
                Orderbook (2017) &rarr; Camrilla
              </span>
              <span className="rounded-full border border-[#F0E4E6] bg-white/90 px-4 py-1.5 shadow-2xs">
                First Photographer&apos;s Personal Assistant App
              </span>
            </div>
          </div>
        </section>

        {/* Story Narrative Section */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
            {/* Origin Block */}
            <div className="rounded-3xl border border-[#F0E4E6] bg-[#FFFDFC] p-7 shadow-[0_12px_34px_rgba(26,18,21,0.04)] sm:p-10">
              <p className="text-xs font-semibold tracking-wider text-[#CC134E] uppercase">
                How It Started
              </p>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#3A3035] sm:text-base">
                <p>
                  It all started a year ago when our team was invited to give
                  seminar on &ldquo;Digital Presence for Photography
                  Business&rdquo; by Photography &amp; Videography Association
                  Pune, India. By closely understanding the photography business
                  as a third person&apos;s view. We really appreciated the work
                  they are doing and energy they are putting into their
                  business. We wanted to help photographers to manage their
                  business more easily and effectively so to start with we came
                  up with idea to &ldquo;replace photographer&apos;s diaries and
                  excel sheets by better and smart way to be organised&rdquo;.
                </p>
                <p>
                  We launched the app called <strong>Orderbook in 2017</strong>{" "}
                  which got really good response and good reviews. Many
                  photographers were suggesting us changes and improvements. App
                  users were very happy and they were sharing the app with their
                  colleagues and groups.
                </p>
                <p>
                  We understand the value of role of this app into the business
                  of photographers and decided to give it a more specialized
                  approach.
                </p>
              </div>
            </div>

            {/* Meaning & Mission Highlight */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-[#FBF3E8] p-7 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#CC134E] shadow-2xs">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1A1215]">
                  Here comes Camrilla
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3A3035]">
                  First Photographer&apos;s Personal Assistant App. Camrilla is
                  word derived from word <strong>CAMARILLA</strong> &mdash;
                  meaning community or group of people. Camrilla satisfies all
                  basic needs of photographers and videographers.
                </p>
              </div>

              <div className="rounded-3xl bg-[#FCEEEF] p-7 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#CC134E] shadow-2xs">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1A1215]">
                  Why Organization Matters
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3A3035]">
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

            {/* Six Questions Card (Dark Theme) */}
            <div className="relative overflow-hidden rounded-3xl bg-[#1A1215] p-7 text-white shadow-[0_20px_50px_rgba(26,18,21,0.18)] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#FB6130]/15 blur-3xl"
              />
              <div className="relative z-10">
                <p className="text-xs font-semibold tracking-wider text-[#FB6130] uppercase">
                  Top View of Your Business
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal italic text-white sm:text-3xl">
                  With Camrilla, photographers &amp; videographers get instant
                  answers to:
                </h2>

                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {BUSINESS_QUESTIONS.map((question) => (
                    <li
                      key={question}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FB6130]"
                        aria-hidden="true"
                      />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm leading-relaxed text-white/75">
                  Truly Camrilla is one stop solution for all this and we
                  promise to make this app even better and more helpful to all
                  shutterbugs out there. It is only possible with all your help
                  and support and suggestions. Looking forward to have an
                  amazing journey with you all!
                </p>
              </div>
            </div>

            {/* Social & Community Links */}
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#F0E4E6] bg-[#FFF8F6] p-7 text-center sm:flex-row sm:text-left">
              <div>
                <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider text-[#CC134E] uppercase sm:justify-start">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>We are everywhere</span>
                </p>
                <p className="mt-1.5 text-sm text-[#5C4D52]">
                  Follow Camrilla on Facebook, Instagram, and Twitter, or
                  download the app on Google Play.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#E7D5DA] bg-white px-4 py-2 text-xs font-semibold text-[#1A1215] transition-colors hover:border-[#CC134E] hover:text-[#CC134E]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={ANDROID_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="camrilla-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white shadow-sm"
                >
                  <span>Google Play</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
