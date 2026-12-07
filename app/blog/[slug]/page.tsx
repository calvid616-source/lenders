import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blogPosts";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogComments } from "@/components/BlogComments";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Lenders Global Consulting Services Inc",
    };
  }

  return {
    title: `${post.title} | Lenders Global Consulting Services Inc`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);

  if (postIndex === -1) {
    notFound();
  }

  const post = BLOG_POSTS[postIndex];
  const nextPost = BLOG_POSTS[(postIndex + 1) % BLOG_POSTS.length];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/blog" />

      <main className="flex-1 py-10 md:py-16">
        <article className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-[13px] text-slate-500"
          >
            <Link href="/" className="hover:text-[#21b2bb] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/blog"
              className="hover:text-[#21b2bb] transition-colors"
            >
              Blog
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium truncate">
              {post.cardTitle}
            </span>
          </nav>

          {/* Featured Cover Image */}
          <div className="relative w-full aspect-[16/9] rounded-[4px] overflow-hidden bg-slate-100 shadow-sm">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 920px) 100vw, 920px"
              className="object-cover object-center"
              loading="eager"
            />
          </div>

          {/* Meta Row: Comments + Date */}
          <div className="mt-6 flex flex-wrap items-center gap-6 text-[13.5px] text-slate-500">
            <a
              href="#comments"
              className="inline-flex items-center gap-2 hover:text-[#21b2bb] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#21b2bb]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>0 Comments</span>
            </a>

            <div className="inline-flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#21b2bb]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <span>{post.dateFull}</span>
            </div>

            <span className="inline-block rounded-full bg-[#21b2bb]/10 text-[#21b2bb] text-[12px] font-semibold px-3 py-0.5">
              {post.category}
            </span>
          </div>

          {/* Article Title */}
          <h1 className="mt-4 text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-[#141b24] leading-[1.22] tracking-[-0.015em]">
            {post.title}
          </h1>

          {/* Article Body */}
          <div className="mt-6 space-y-6 text-[15px] leading-[1.82] text-[#5b6573]">
            {post.blocks.map((block, blockIdx) => (
              <div key={blockIdx} className="space-y-4">
                {block.heading && (
                  <h2 className="pt-2 text-[20px] sm:text-[22px] font-bold text-[#141b24] leading-snug">
                    {block.heading}
                  </h2>
                )}
                {block.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Social Network Share Row */}
          <div className="mt-12 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[14px]">
            <span className="font-bold text-[#141b24]">Social Network:</span>
            <div className="flex items-center gap-3.5 text-[#1e293b]">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-7 h-7 rounded-full bg-slate-800 hover:bg-[#21b2bb] text-white flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.5-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.1H7.6V13h2.7v8h3.2z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Twitter"
                className="text-slate-700 hover:text-[#21b2bb] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3 4.79a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.27 4.27 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2l-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
                </svg>
              </a>
              <a
                href="https://www.pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Pinterest"
                className="w-6 h-6 rounded-full bg-slate-800 hover:bg-[#21b2bb] text-white text-[11px] font-bold flex items-center justify-center transition-colors"
              >
                P
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="text-slate-700 hover:text-[#21b2bb] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.1c0-3.1-1.7-4.8-4.2-4.8-1.9 0-2.8 1-3.3 1.8V8.5H9.6V19h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V19h3.6v-5.9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Divider + Next Post Link */}
          <div className="my-9 border-y border-slate-200 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/blog"
              className="text-[14px] font-semibold text-slate-600 hover:text-[#21b2bb] transition-colors"
            >
              &larr; All Blog Posts
            </Link>

            <Link
              href={`/blog/${nextPost.slug}`}
              className="group inline-flex items-center gap-4 text-right"
            >
              <div>
                <span className="block text-[14px] font-bold text-[#141b24] group-hover:text-[#21b2bb] transition-colors">
                  Next Post
                </span>
                <span className="block text-[12.5px] text-slate-500 max-w-[230px] truncate">
                  {nextPost.cardTitle}
                </span>
              </div>

              <div className="relative w-20 h-14 rounded-[3px] overflow-hidden bg-slate-100 shrink-0 shadow-xs">
                <Image
                  src={nextPost.image}
                  alt={nextPost.cardTitle}
                  fill
                  sizes="80px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
          </div>

          {/* Interactive Leave A Comment Form */}
          <BlogComments slug={post.slug} />
        </article>
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
