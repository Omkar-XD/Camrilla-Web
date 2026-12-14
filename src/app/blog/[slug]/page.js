import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DownloadCTA from "@/components/home/DownloadCTA";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/blog-posts";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Blog Post Not Found | Camrilla" };
  }
  return {
    title: `${article.title} | Camrilla Blog`,
    description: article.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF9] font-poppins text-[#1A1215]">
      <Navbar />

      <main className="flex-1 pt-20 sm:pt-24">
        <BlogArticleLayout article={article} />
        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
