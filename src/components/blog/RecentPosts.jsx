import Link from "next/link";
import { BLOG_ARTICLES } from "@/data/blog-posts";

export default function RecentPosts({ currentSlug }) {
  return (
    <div className="rounded-3xl border border-[#F0E4E6] bg-white p-6 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
      <h2 className="font-serif text-lg font-bold text-[#1A1215]">
        Recent Post
      </h2>
      <ul className="mt-4 divide-y divide-[#F4EAED]">
        {BLOG_ARTICLES.map((post) => {
          const isCurrent = post.slug === currentSlug;
          return (
            <li key={post.id} className="py-3 first:pt-0 last:pb-0">
              <Link
                href={`/blog/${post.slug}`}
                className={`block text-sm leading-snug font-medium transition-colors ${
                  isCurrent
                    ? "text-[#CC134E]"
                    : "text-[#1A1215] hover:text-[#CC134E]"
                }`}
              >
                {post.title}
              </Link>
              <span className="mt-1 block text-xs text-[#5C4D52]">
                {post.publishedAt}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
