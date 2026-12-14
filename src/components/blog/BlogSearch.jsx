"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function BlogSearch({ initialQuery = "", onSearch }) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      return;
    }
    router.push(trimmed ? `/blog?q=${encodeURIComponent(trimmed)}` : "/blog");
  };

  return (
    <div className="rounded-3xl border border-[#F0E4E6] bg-white p-6 shadow-[0_10px_28px_rgba(26,18,21,0.04)]">
      <h2 className="font-serif text-lg font-bold text-[#1A1215]">Search</h2>
      <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
        <label htmlFor="blog-sidebar-search" className="sr-only">
          Search blog posts
        </label>
        <input
          id="blog-sidebar-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (onSearch) onSearch(e.target.value);
          }}
          placeholder="Search..."
          className="h-10 min-w-0 flex-1 rounded-xl border border-[#E7D5DA] bg-[#FFFDFC] px-3.5 text-sm text-[#1A1215] focus:border-[#CC134E] focus:outline-none focus:ring-2 focus:ring-[#CC134E]/15"
        />
        <button
          type="submit"
          aria-label="Search blog"
          className="camrilla-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs transition-opacity hover:opacity-95"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
