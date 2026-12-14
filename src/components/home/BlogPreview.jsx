"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import thumb1Img from "@/assets/images/Photography_Studio_Management_App_1.png";
import thumb2Img from "@/assets/images/Photography_CRM_Software.png";
import thumb3Img from "@/assets/images/Photography_Studio_Management_App_4.png";
import { BLOG_POSTS, BLOG_URL } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BLOG_THUMBS = [thumb1Img, thumb2Img, thumb3Img];

export default function BlogPreview() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = gsap.utils.toArray(
        section.querySelectorAll("[data-blog-card]")
      );
      if (!cards.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(cards, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="blog"
      aria-labelledby="blog-heading"
      className="relative overflow-x-clip bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="blog-heading"
            className="font-serif text-3xl font-normal italic tracking-[-0.015em] text-[#1A1215] sm:text-4xl lg:text-[3.1rem]"
          >
            Our Latest{" "}
            <span className="camrilla-gradient-text">Posts</span>
          </h2>
          <p className="mt-2.5 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
            <span className="camrilla-gradient-text">BLOG</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1A1215]" aria-hidden="true" />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.id}
              data-blog-card
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E4E6] bg-white shadow-[0_12px_32px_rgba(26,18,21,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(204,19,78,0.09)] will-change-[opacity,transform]"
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

                  <h3 className="mt-3 font-serif text-xl leading-snug font-normal text-[#1A1215] transition-colors group-hover:text-[#CC134E]">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D52]">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={post.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#CC134E] transition-colors hover:text-[#A0044E]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/blog"
            className="camrilla-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            <span>View All Posts</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7D5DA] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1215] transition-colors hover:border-[#CC134E] hover:text-[#CC134E]"
          >
            <span>camrilla.com/blog</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
