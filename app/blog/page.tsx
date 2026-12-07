import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "Blog | Lenders Global Consulting Services Inc",
  description:
    "Explore business banking guides, UAE mortgage insights, credit score tips, and SME financing trends from Lenders Global Consulting Services Inc.",
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activePath="/blog" />

      <main className="flex-1 bg-white">
        <PageBanner title="Blog" currentPage="Blog" />

        <section className="py-14 md:py-20">
          <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-[4px] border border-slate-100 shadow-[0_10px_35px_rgba(15,23,42,0.06)] overflow-hidden"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block relative w-full aspect-[16/9] overflow-hidden bg-slate-100 group"
                >
                  <Image
                    src={post.image}
                    alt={post.cardTitle}
                    fill
                    sizes="(max-width: 960px) 100vw, 920px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-6 sm:p-8">
                  {/* Meta Row: Comments + Date */}
                  <div className="flex flex-wrap items-center gap-5 text-[13.5px] text-slate-500">
                    <Link
                      href={`/blog/${post.slug}#comments`}
                      className="inline-flex items-center gap-1.5 hover:text-[#21b2bb] transition-colors"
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
                    </Link>

                    <div className="inline-flex items-center gap-1.5">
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
                  </div>

                  {/* Title */}
                  <h2 className="mt-3 text-[22px] sm:text-[26px] font-bold text-[#141b24] leading-[1.3]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#21b2bb] transition-colors"
                    >
                      {post.cardTitle}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5b6573]">
                    {post.excerpt}
                  </p>

                  {/* READ MORE Link */}
                  <div className="mt-5">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#21b2bb] hover:text-[#1998a0] transition-colors"
                    >
                      <span>READ MORE</span>
                      <svg
                        viewBox="0 0 20 14"
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M1 7h17" />
                        <path d="M12 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
