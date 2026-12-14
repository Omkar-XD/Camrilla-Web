"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRight, Calendar, User, X } from "lucide-react";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { BLOG_ARTICLES, getArticleImage } from "@/data/blog-posts";

export default function BlogListingClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") || "";
  const urlArchive = searchParams.get("archive") || "";
  const urlCategory = searchParams.get("category") || "";
  const [liveQuery, setLiveQuery] = useState(urlQuery);

  const activeQuery = liveQuery || urlQuery;

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      if (urlArchive && article.archiveMonth !== urlArchive) return false;
      if (urlCategory && article.category !== urlCategory) return false;
      if (activeQuery.trim()) {
        const q = activeQuery.trim().toLowerCase();
        const inTitle = article.title.toLowerCase().includes(q);
        const inExcerpt = article.excerpt.toLowerCase().includes(q);
        if (!inTitle && !inExcerpt) return false;
      }
      return true;
    });
  }, [activeQuery, urlArchive, urlCategory]);

  const hasFilters = Boolean(activeQuery.trim() || urlArchive || urlCategory);

  const clearFilters = () => {
    setLiveQuery("");
    router.push("/blog");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {hasFilters && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E4E6] bg-[#FFF8F6] px-5 py-3.5 text-sm">
          <div className="flex flex-wrap items-center gap-2 text-[#5C4D52]">
            <span>Showing {filteredArticles.length} of {BLOG_ARTICLES.length} posts</span>
            {urlArchive && (
              <span className="rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-[#CC134E] shadow-2xs">
                Archive: {urlArchive}
              </span>
            )}
            {activeQuery.trim() && (
              <span className="rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-[#CC134E] shadow-2xs">
                Search: &ldquo;{activeQuery.trim()}&rdquo;
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC134E] hover:text-[#A0044E]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        </div>
      )}

      <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
        {/* LEFT COLUMN – Articles Grid / List */}
        <div className="w-full min-w-0 flex-1 space-y-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-[#F0E4E6] bg-white p-10 text-center">
              <p className="font-serif text-xl font-bold text-[#1A1215]">
                No matching posts found
              </p>
              <p className="mt-2 text-sm text-[#5C4D52]">
                Try another keyword or clear your active filter.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="camrilla-gradient mt-5 inline-flex items-center rounded-full px-6 py-2 text-xs font-semibold text-white"
              >
                Show All 6 Articles
              </button>
            </div>
          ) : (
            <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2">
              {filteredArticles.map((article) => {
                const img = getArticleImage(article);
                return (
                  <article
                    key={article.id}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E4E6] bg-white shadow-[0_12px_32px_rgba(26,18,21,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(204,19,78,0.09)]"
                  >
                    <Link
                      href={`/blog/${article.slug}`}
                      className="relative block h-52 w-full overflow-hidden bg-[#FFF9F8]"
                    >
                      <Image
                        src={img}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C4D52]">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#CC134E]">
                            <User className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{article.author}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#CC134E]" aria-hidden="true" />
                            <span>{article.publishedAt}</span>
                          </span>
                        </div>

                        <h2 className="mt-3 font-serif text-xl leading-snug font-bold text-[#1A1215] transition-colors group-hover:text-[#CC134E]">
                          <Link href={`/blog/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h2>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D52]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#F4EAED] pt-4">
                        <Link
                          href={`/blog/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CC134E] transition-colors hover:text-[#A0044E]"
                        >
                          <span>Read More</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN – Sidebar */}
        <div className="w-full shrink-0 lg:w-[320px]">
          <BlogSidebar
            initialQuery={activeQuery}
            activeArchive={urlArchive}
            onSearch={setLiveQuery}
          />
        </div>
      </div>
    </div>
  );
}
