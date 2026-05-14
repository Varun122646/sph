"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { BlurReveal } from "../SplitReveal";

export function JournalFeatured({ post }: { post: BlogPost }) {
  return (
    <section className="relative bg-bone-50 py-20 md:py-28">
      <div className="editorial-container">
        <BlurReveal>
          <p className="eyebrow">In Current Circulation · The Feature</p>
        </BlurReveal>

        <Link
          href={`/journal/${post.slug}`}
          className="group mt-8 block"
          data-cursor="image"
          data-cursor-label="Read"
        >
          <div className="grid grid-cols-1 gap-7 overflow-hidden rounded-[32px] border border-ink/8 bg-white shadow-[0_30px_80px_-50px_rgba(11,11,12,0.35)] md:grid-cols-2 md:gap-0">
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[520px]">
              <Image
                src={post.cover}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 92vw"
                className="img-zoom object-cover"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
                {post.category} · Featured
              </span>
            </div>

            <div className="relative flex flex-col justify-between p-7 md:p-12 lg:p-14">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-warm">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <h2 className="mt-5 font-display text-3xl leading-[1.05] text-ink transition group-hover:text-gold-warm sm:text-4xl md:text-[44px]">
                  {post.title}
                </h2>
                <p className="mt-6 max-w-[48ch] font-serif text-lg leading-relaxed text-ink/65 md:text-xl">
                  {post.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-medium uppercase tracking-widest2 text-ink/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-6">
                <div className="flex items-center gap-3">
                  <span className="relative h-10 w-10 overflow-hidden rounded-full bg-bone-200">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-display text-base text-ink">
                      {post.author.name}
                    </p>
                    <p className="text-[11px] uppercase tracking-widest2 text-ink/45">
                      {post.author.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-ink/55">
                    <Clock size={12} /> {post.readTime}
                  </span>
                  <motion.span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-mustard-500 transition group-hover:text-ink">
                    Read the Dossier
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
