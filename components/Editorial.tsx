"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { blogs } from "@/lib/blogs";
import { Reveal } from "./Reveal";

export function Editorial() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const featured = blogs.slice(0, 3);

  return (
    <section
      ref={ref}
      id="journal"
      className="relative isolate overflow-hidden bg-ink py-24 text-bone-50 md:py-32 lg:py-40"
    >
      <motion.div
        style={{ y }}
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 hidden h-[420px] w-[420px] rounded-full bg-mustard/15 blur-3xl md:block"
      />

      <div className="editorial-container relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-mustard-200">
                The Journal · Field Dispatches
              </p>
              <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-bone-50 sm:text-5xl md:text-6xl">
                Slow reading,{" "}
                <span className="font-serif italic text-mustard-200">
                  for the long route home.
                </span>
              </h2>
            </div>
            <Link
              href="/journal"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-bone-100 transition hover:text-mustard-200"
            >
              Read the Archive
              <ArrowRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-3">
          {featured.map((j, i) => (
            <motion.div
              key={j.slug}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.95,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href={`/journal/${j.slug}`} className="group block" data-cursor="image" data-cursor-label="Read">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Image
                    src={j.cover}
                    alt={j.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, 92vw"
                    className="img-zoom object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
                    {j.category}
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-widest2 text-mustard-200">
                    {new Date(j.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}{" "}
                    · {j.readTime}
                  </p>
                  <span className="font-display text-xs text-bone-100/40">
                    N°{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug text-bone-50 transition group-hover:text-mustard-200 md:text-[28px]">
                  {j.title}
                </h3>
                <p className="mt-3 max-w-[42ch] font-serif text-base italic leading-relaxed text-bone-100/65">
                  {j.excerpt}
                </p>
                <div className="mt-4 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-mustard-200 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
