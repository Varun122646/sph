"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  image: string;
  crumbs?: Crumb[];
  align?: "left" | "center";
  height?: "tall" | "short";
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  align = "left",
  height = "tall",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);

  return (
    <section
      ref={ref}
      className={`relative isolate overflow-hidden bg-ink ${
        height === "tall" ? "min-h-[88vh]" : "min-h-[62vh]"
      }`}
    >
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ y }}
        className={`relative z-10 ${
          height === "tall" ? "pt-[160px] md:pt-[210px]" : "pt-[130px] md:pt-[160px]"
        } pb-20`}
      >
        <div className="editorial-container">
          {crumbs && (
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              aria-label="Breadcrumb"
              className={`flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest2 text-bone-100/55 ${
                align === "center" ? "justify-center" : ""
              }`}
            >
              {crumbs.map((c, i) => (
                <span key={c.label} className="inline-flex items-center gap-2">
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="transition hover:text-mustard-200"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-mustard-200">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && (
                    <ArrowRight size={11} className="text-bone-100/35" />
                  )}
                </span>
              ))}
            </motion.nav>
          )}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`eyebrow mt-7 text-mustard-200 ${
              align === "center" ? "text-center" : ""
            }`}
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1.1,
              delay: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`mt-6 max-w-[18ch] font-display text-[44px] font-medium leading-[0.98] tracking-tight text-bone-50 sm:text-[60px] md:text-[80px] lg:text-[104px] ${
              align === "center" ? "mx-auto text-center" : ""
            }`}
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.0 }}
              className={`mt-8 max-w-[58ch] font-serif text-lg leading-relaxed text-bone-100/80 md:text-xl ${
                align === "center" ? "mx-auto text-center" : ""
              }`}
            >
              {description}
            </motion.p>
          )}
        </div>

        <div
          className={`editorial-container mt-16 hidden items-end justify-between md:flex`}
        >
          <div className="max-w-xs">
            <div className="hairline mb-4 bg-gradient-to-r from-white/40 via-white/15 to-transparent" />
            <p className="font-serif text-base italic leading-relaxed text-bone-100/75">
              Composed across eight ateliers — Paris, Kyoto, Marrakech, and beyond.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 text-right text-bone-100/70">
            <span className="eyebrow text-mustard-200">Scroll</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="block h-12 w-px bg-gradient-to-b from-mustard-200 to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
