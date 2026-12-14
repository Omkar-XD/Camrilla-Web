import Link from "next/link";
import { FolderOpen } from "lucide-react";
import BlogSearch from "@/components/blog/BlogSearch";
import RecentPosts from "@/components/blog/RecentPosts";
import BlogArchive from "@/components/blog/BlogArchive";
import { BLOG_CATEGORIES } from "@/data/blog-posts";

export default function BlogSidebar({
  currentSlug = "",
  initialQuery = "",
  activeArchive = "",
  onSearch,
}) {
  return (
    <aside aria-label="Blog sidebar" className="w-full space-y-6">
      <BlogSearch initialQuery={initialQuery} onSearch={onSearch} />

      {/* Category */}
      <div className="rounded-3xl border border-[#F0E4E6] bg-white p-6 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
        <h2 className="font-serif text-lg font-bold text-[#1A1215]">
          Category
        </h2>
        <ul className="mt-4 space-y-2.5">
          {BLOG_CATEGORIES.map((cat) => (
            <li key={cat.name}>
              <Link
                href={`/blog?category=${encodeURIComponent(cat.name)}`}
                className="flex items-center justify-between text-sm text-[#5C4D52] transition-colors hover:text-[#CC134E]"
              >
                <span className="flex items-center gap-2">
                  <FolderOpen
                    className="h-3.5 w-3.5 text-[#CC134E]"
                    aria-hidden="true"
                  />
                  <span>{cat.name}</span>
                </span>
                <span className="rounded-full bg-[#FFF0EC] px-2.5 py-0.5 text-xs font-semibold text-[#CC134E]">
                  {cat.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <RecentPosts currentSlug={currentSlug} />
      <BlogArchive activeArchive={activeArchive} />
    </aside>
  );
}
