"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { BlogCard } from "./BlogCard";
import { Reveal } from "../Reveal";

export function RelatedBlogs({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="relative bg-bone-100 py-20 md:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Continue Reading · From the Archive</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-3xl text-ink sm:text-4xl md:text-5xl">
                More from{" "}
                <span className="font-serif italic text-gold-warm">
                  the curators.
                </span>
              </h2>
            </div>
            <Link
              href="/journal"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-ink/65 transition hover:text-mustard-500"
            >
              The full archive
              <ArrowRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <BlogCard post={p} index={i} key={p.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
