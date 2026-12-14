import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import thumb1Img from "@/assets/images/Photography_Studio_Management_App_1.png";
import thumb2Img from "@/assets/images/Photography_CRM_Software.png";
import thumb3Img from "@/assets/images/Photography_Studio_Management_App_4.png";
import { BLOG_POSTS, BLOG_URL } from "@/lib/constants";

const BLOG_THUMBS = [thumb1Img, thumb2Img, thumb3Img];

export const metadata = {
  title: "Blog — Photography Business Tips & Studio Management Guides | Camrilla",
  description:
    "Read photography business tips, candid photography guides, and studio workflow insights from Team Camrilla.",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1215]">
      <Navbar />

      <main className="flex-1">
        {/* Blog Hero */}
        <section className="camrilla-hero-bg relative overflow-hidden pt-32 pb-14 sm:pt-36 sm:pb-18">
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
              Photography tips, studio growth strategies, and workflow guides to
              help you run a more organized photography business.
            </p>

            <div className="mt-6 flex justify-center">
              <a
                href={BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E7D5DA] bg-white px-5 py-2 text-xs font-semibold text-[#1A1215] shadow-2xs transition-colors hover:border-[#CC134E] hover:text-[#CC134E]"
              >
                <span>Official Archive: camrilla.com/blog</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.map((post, index) => (
                <article
                  key={post.id}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E4E6] bg-white shadow-[0_12px_32px_rgba(26,18,21,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(204,19,78,0.09)]"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-[#FFF2E8] via-[#FFF0F3] to-[#FCE4EE]">
                    <Image
                      src={BLOG_THUMBS[index % BLOG_THUMBS.length]}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4 drop-shadow-[0_12px_24px_rgba(26,18,21,0.12)] transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#CC134E]">
                        <span>{post.category}</span>
                        <span className="font-normal text-[#5C4D52]">
                          {post.date}
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-xl leading-snug font-normal text-[#1A1215] transition-colors group-hover:text-[#CC134E]">
                        {post.title}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D52]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F4EAED] pt-4">
                      <Link
                        href={post.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CC134E] transition-colors hover:text-[#A0044E]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <a
                        href={post.externalHref || BLOG_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#5C4D52] transition-colors hover:text-[#CC134E]"
                      >
                        <span>camrilla.com/blog</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
