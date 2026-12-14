import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import BlogListingClient from "@/components/blog/BlogListingClient";

export const metadata = {
  title: "Blog — Photography Business Tips & Studio Guides | Camrilla",
  description:
    "Explore all six original Camrilla blog articles covering online presence, Uttarayan photography tips, candid photography, Google My Business, and World Photography Day.",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF9] font-poppins text-[#1A1215]">
      <Navbar />

      <main className="flex-1">
        {/* Blog Hero */}
        <section className="camrilla-hero-bg relative overflow-hidden pt-32 pb-12 sm:pt-36 sm:pb-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#1A1215]"
                aria-hidden="true"
              />
              <span className="camrilla-gradient-text">CAMRILLA BLOG</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#1A1215]"
                aria-hidden="true"
              />
            </p>

            <h1 className="mt-4 font-serif text-3xl leading-[1.16] font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-5xl lg:text-[3.4rem]">
              Our Latest{" "}
              <span className="camrilla-gradient-text">Posts</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5C4D52] sm:text-base">
              Photography tips, studio growth strategies, and insights from Team
              Camrilla.
            </p>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-[#5C4D52]">
              Loading Camrilla blog articles...
            </div>
          }
        >
          <BlogListingClient />
        </Suspense>

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
