import { Mail, Share2 } from "lucide-react";

export default function BlogShare({ url, title }) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "Facebook",
      href: `https://facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      className: "bg-[#1877F2] text-white hover:opacity-90",
    },
    {
      label: "Twitter",
      href: `https://twitter.com/share?url=${encodedUrl}&text=${encodedTitle}`,
      className: "bg-[#1A1215] text-white hover:opacity-90",
    },
    {
      label: "Pinterest",
      href: `https://pinterest.com/pin/create/bookmarklet/?url=${encodedUrl}&description=${encodedTitle}`,
      className: "bg-[#E60023] text-white hover:opacity-90",
    },
    {
      label: "Mail to Friends",
      href: `mailto:?Subject=${encodedTitle}&Body=I%20saw%20this%20and%20thought%20of%20you!%20${encodedUrl}`,
      className:
        "border border-[#E7D5DA] bg-white text-[#1A1215] hover:border-[#CC134E] hover:text-[#CC134E]",
    },
  ];

  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#F0E4E6] py-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1215]">
        <Share2 className="h-4 w-4 text-[#CC134E]" aria-hidden="true" />
        <span>Share this:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {shareLinks.map((item) => {
          const isMail = item.href.startsWith("mailto:");
          return (
            <a
              key={item.label}
              href={item.href}
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noopener noreferrer"}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${item.className}`}
            >
              {isMail && <Mail className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
