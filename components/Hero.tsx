"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Play } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-ink"
      aria-label="Hero"
    >
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=85"
          alt="Cinematic luxury cabin window with curated silence"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 pt-[140px] md:pt-[180px]"
      >
        <div className="editorial-container">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow text-mustard-200"
          >
            Est. 2010 · The Atelier of Curated Travel
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
            }}
            className="mt-6 max-w-[18ch] font-display text-[44px] font-medium leading-[0.98] tracking-tight text-bone-50 sm:text-[64px] md:text-[88px] lg:text-[112px]"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="block"
            >
              Curated Silence,
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="block font-serif italic text-mustard-200"
            >
              Purely yours.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-[42ch] font-serif text-lg leading-relaxed text-bone-100/85 md:text-xl"
          >
            A private atelier of cinematic journeys — composed for those who measure travel in
            tactile detail, hushed thresholds, and the quiet luxury of being unseen.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#destinations" className="btn-primary">
              Begin Your Journey
              <ArrowDown size={14} strokeWidth={2.2} className="rotate-[-45deg]" />
            </a>
            {/* <button
              type="button"
              className="group inline-flex items-center gap-3 text-bone-100 transition hover:text-mustard-200"
              aria-label="Watch the atelier film"
            >
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 backdrop-blur-md transition group-hover:border-mustard-200 group-hover:bg-white/10">
                <Play size={14} fill="currentColor" className="ml-0.5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest2">
                The Atelier Film · 2:24
              </span>
            </button> */}
          </motion.div>
        </div>

        <div className="editorial-container mt-24 hidden grid-cols-3 items-end gap-8 pb-12 md:mt-32 md:grid md:pb-16">
          <div className="col-span-2 max-w-md">
            <div className="hairline mb-4 bg-gradient-to-r from-white/40 via-white/15 to-transparent" />
            <p className="font-serif text-base italic leading-relaxed text-bone-100/80">
              &ldquo;Sunday Pure offers a flexible, one-solution approach for both
              affordable and luxury vacations — book the destination you&apos;ll want to
              travel to.&rdquo;
            </p>
            <p className="eyebrow mt-3 text-mustard-200">— Condé Nast Traveller, India</p>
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
