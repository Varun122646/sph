"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";

export function BlogHero({ post }: { post: BlogPost }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <header
      ref={ref}
      className="relative isolate overflow-hidden bg-ink"
    >
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/35 to-ink/90" />
      </motion.div>

      <motion.div
        style={{ y }}
        className="relative z-10 pt-[140px] pb-24 md:pt-[200px]"
      >
        <div className="editorial-container">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest2 text-bone-100/55"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition hover:text-mustard-200">
              Home
            </Link>
            <ArrowRight size={11} className="text-bone-100/35" />
            <Link href="/journal" className="transition hover:text-mustard-200">
              The Journal
            </Link>
            <ArrowRight size={11} className="text-bone-100/35" />
            <span className="text-mustard-200">{post.category}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
              {post.category}
            </span>
            {post.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-100/70 backdrop-blur-md"
              >
                {t}
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1.1,
              delay: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-[20ch] font-display text-[40px] font-medium leading-[0.98] tracking-tight text-bone-50 sm:text-[56px] md:text-[76px] lg:text-[88px]"
          >
            {post.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="mt-8 max-w-[58ch] font-serif text-lg italic leading-relaxed text-bone-100/80 md:text-xl"
          >
            {post.excerpt}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/20">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-base text-bone-50">
                  {post.author.name}
                </p>
                <p className="text-[11px] uppercase tracking-widest2 text-bone-100/55">
                  {post.author.role}
                </p>
              </div>
            </div>
            <span className="hidden h-8 w-px bg-white/20 sm:block" />
            <p className="text-[11px] uppercase tracking-widest2 text-bone-100/65">
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <span className="hidden h-8 w-px bg-white/20 sm:block" />
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-bone-100/65">
              <Clock size={12} /> {post.readTime} read
            </span>
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
}
