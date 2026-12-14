import Link from "next/link";
import { Calendar } from "lucide-react";
import { BLOG_ARCHIVES } from "@/data/blog-posts";

export default function BlogArchive({ activeArchive = "" }) {
  return (
    <div className="rounded-3xl border border-[#F0E4E6] bg-white p-6 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
      <h2 className="font-serif text-lg font-bold text-[#1A1215]">Archive</h2>
      <ul className="mt-4 space-y-2.5">
        {BLOG_ARCHIVES.map((month) => {
          const isActive = activeArchive === month;
          return (
            <li key={month}>
              <Link
                href={`/blog?archive=${encodeURIComponent(month)}`}
                className={`flex items-center gap-2.5 text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-[#CC134E]"
                    : "text-[#5C4D52] hover:text-[#CC134E]"
                }`}
              >
                <Calendar className="h-3.5 w-3.5 text-[#CC134E]" aria-hidden="true" />
                <span>{month}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
