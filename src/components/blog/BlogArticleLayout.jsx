import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, FolderOpen, User } from "lucide-react";
import BlogArticleContent from "@/components/blog/BlogArticleContent";
import BlogShare from "@/components/blog/BlogShare";
import BlogComments from "@/components/blog/BlogComments";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { getArticleImage } from "@/data/blog-posts";

export default function BlogArticleLayout({ article }) {
  const featuredImage = getArticleImage(article);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CC134E] transition-colors hover:text-[#A0044E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Blog Posts</span>
        </Link>
      </div>

      <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
        {/* LEFT COLUMN – Main Article */}
        <article className="w-full min-w-0 flex-1">
          <div className="overflow-hidden rounded-3xl border border-[#F0E4E6] bg-white p-6 shadow-[0_14px_38px_rgba(26,18,21,0.05)] sm:p-8 lg:p-10">
            {/* Featured Image */}
            <div className="relative mb-7 overflow-hidden rounded-2xl border border-[#F4EAED] bg-[#FFF9F8]">
              <Image
                src={featuredImage}
                alt={article.title}
                className="h-auto max-h-[440px] w-full object-contain"
                priority
              />
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5C4D52]">
              <span className="inline-flex items-center gap-1.5 text-[#CC134E]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>By: {article.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#CC134E]" aria-hidden="true" />
                <span>{article.publishedAt}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FolderOpen
                  className="h-3.5 w-3.5 text-[#CC134E]"
                  aria-hidden="true"
                />
                <span>{article.category}</span>
              </span>
            </div>

            {/* Article Title */}
            <h1 className="mt-4 font-serif text-2xl leading-snug font-bold text-[#1A1215] sm:text-4xl">
              {article.title}
            </h1>

            <div className="mt-6">
              <BlogArticleContent blocks={article.content} />
            </div>

            {/* Social Sharing */}
            <BlogShare url={article.originalUrl} title={article.title} />

            {/* Comments */}
            <BlogComments comments={article.comments} />
          </div>
        </article>

        {/* RIGHT COLUMN – Sidebar */}
        <div className="w-full shrink-0 lg:w-[320px]">
          <BlogSidebar currentSlug={article.slug} />
        </div>
      </div>
    </div>
  );
}
