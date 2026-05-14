"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";

export function BlogCard({
  post,
  index = 0,
  size = "default",
}: {
  post: BlogPost;
  index?: number;
  size?: "default" | "wide";
}) {
  const aspect = size === "wide" ? "aspect-[16/10]" : "aspect-[4/5]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.95,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/journal/${post.slug}`}
        className="group block"
        data-cursor="image"
        data-cursor-label="Read"
      >
        <div className={`relative ${aspect} overflow-hidden rounded-[24px] bg-ink`}>
          <Image
            src={post.cover}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 92vw"
            className="img-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
            {post.category}
          </span>
          <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-bone-50 backdrop-blur-md transition group-hover:border-mustard group-hover:bg-mustard group-hover:text-ink">
            <ArrowUpRight size={14} />
          </span>
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-warm">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}{" "}
            · {post.readTime}
          </p>
          <span className="font-display text-xs text-ink/30">
            N°{String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl leading-snug text-ink transition group-hover:text-gold-warm md:text-[26px]">
          {post.title}
        </h3>
        <p className="mt-3 max-w-[44ch] font-serif text-base italic leading-relaxed text-ink/65">
          {post.excerpt}
        </p>
        <div className="mt-4 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-mustard via-mustard-200/60 to-transparent transition-transform duration-700 group-hover:scale-x-100" />

        <div className="mt-4 flex items-center gap-3">
          <span className="relative h-7 w-7 overflow-hidden rounded-full bg-bone-200">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              sizes="28px"
              className="object-cover"
            />
          </span>
          <p className="text-[11px] uppercase tracking-widest2 text-ink/55">
            {post.author.name} · {post.author.role}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
