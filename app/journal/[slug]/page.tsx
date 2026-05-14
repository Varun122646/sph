import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogs, getBlogBySlug, getRelatedBlogs } from "@/lib/blogs";
import { BlogHero } from "@/components/journal/BlogHero";
import { BlogContent } from "@/components/journal/BlogContent";
import { RelatedBlogs } from "@/components/journal/RelatedBlogs";
import { AboutCta } from "@/components/about/AboutCta";

export const dynamicParams = false;

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: "Dispatch Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
      type: "article",
    },
  };
}

export default function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();
  const related = getRelatedBlogs(params.slug, 3);

  const idx = blogs.findIndex((b) => b.slug === params.slug);
  const prev = idx > 0 ? blogs[idx - 1] : null;
  const next = idx < blogs.length - 1 ? blogs[idx + 1] : null;

  return (
    <>
      <BlogHero post={post} />
      <BlogContent post={post} />

      <section className="bg-bone-50 pb-20 md:pb-28">
        <div className="editorial-container">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-8">
              <p className="eyebrow">Filed Under</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-ink/15 px-3 py-1 text-[11px] font-medium uppercase tracking-widest2 text-ink/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={`/journal/${prev.slug}`}
                  className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-mustard hover:shadow-[0_18px_42px_-30px_rgba(11,11,12,0.35)]"
                >
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest2 text-ink/45">
                    <ArrowLeft size={12} /> Previous Dispatch
                  </span>
                  <span className="mt-3 font-display text-lg text-ink transition group-hover:text-gold-warm">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/journal/${next.slug}`}
                  className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-6 text-right transition hover:border-mustard hover:shadow-[0_18px_42px_-30px_rgba(11,11,12,0.35)]"
                >
                  <span className="inline-flex items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-widest2 text-ink/45">
                    Next Dispatch <ArrowRight size={12} />
                  </span>
                  <span className="mt-3 font-display text-lg text-ink transition group-hover:text-gold-warm">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
            </div>
          </div>
        </div>
      </section>

      <RelatedBlogs posts={related} />
      <AboutCta />
    </>
  );
}
