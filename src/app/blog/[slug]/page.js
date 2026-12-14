import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import thumb1Img from "@/assets/images/Photography_Studio_Management_App_1.png";
import thumb2Img from "@/assets/images/Photography_CRM_Software.png";
import thumb3Img from "@/assets/images/Photography_Studio_Management_App_4.png";
import {
  ANDROID_PLAY_STORE_URL,
  BLOG_POSTS,
  BLOG_URL,
} from "@/lib/constants";

const BLOG_THUMBS = [thumb1Img, thumb2Img, thumb3Img];

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.id === slug);
  if (!post) {
    return { title: "Blog Post Not Found | Camrilla" };
  }
  return {
    title: `${post.title} | Camrilla Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((item) => item.id === slug);
  if (postIndex === -1) {
    notFound();
  }

  const post = BLOG_POSTS[postIndex];
  const thumb = BLOG_THUMBS[postIndex % BLOG_THUMBS.length];

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1215]">
      <Navbar />

      <main className="flex-1">
        <article>
          {/* Article Header */}
          <header className="camrilla-hero-bg pt-32 pb-14 sm:pt-36 sm:pb-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CC134E] transition-colors hover:text-[#A0044E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Blog</span>
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#CC134E]">
                <span className="rounded-full bg-white px-3 py-1 shadow-2xs">
                  {post.category}
                </span>
                <span className="font-normal text-[#5C4D52]">{post.date}</span>
                <span className="font-normal text-[#5C4D52]">
                  &bull; {post.author}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl leading-[1.18] font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-5xl">
                {post.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#5C4D52] sm:text-lg">
                {post.excerpt}
              </p>
            </div>
          </header>

          {/* Article Body */}
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="relative mb-10 h-64 w-full overflow-hidden rounded-3xl border border-[#F0E4E6] bg-gradient-to-br from-[#FFF2E8] via-[#FFF0F3] to-[#FCE4EE] sm:h-80">
              <Image
                src={thumb}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain p-6 drop-shadow-[0_16px_30px_rgba(26,18,21,0.12)]"
              />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#3A3035]">
              {(post.content || [post.excerpt]).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* External Blog & App Links */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#F0E4E6] bg-[#FFF8F6] p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#CC134E] uppercase">
                  Camrilla Blog
                </p>
                <p className="mt-1 text-sm text-[#5C4D52]">
                  Explore more articles on{" "}
                  <a
                    href={post.externalHref || BLOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1A1215] underline decoration-[#FB6130] underline-offset-4 hover:text-[#CC134E]"
                  >
                    camrilla.com/blog
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={post.externalHref || BLOG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7D5DA] bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1215] transition-colors hover:border-[#CC134E] hover:text-[#CC134E]"
                >
                  <span>Visit camrilla.com/blog</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={ANDROID_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="camrilla-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-sm"
                >
                  <span>Download App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
