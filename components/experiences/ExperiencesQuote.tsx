"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ExperiencesQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[80vh] overflow-hidden bg-ink text-bone-50"
    >
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=2400&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/30 to-ink/85" />
      </motion.div>

      <div className="relative flex min-h-[80vh] items-center">
        <div className="editorial-container">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="eyebrow text-mustard-200"
          >
            A note from the founder
          </motion.p>
          <motion.blockquote
            initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[22ch] font-display text-4xl leading-tight text-bone-50 sm:text-5xl md:text-[64px] lg:text-[76px]"
          >
            <span className="font-serif italic text-mustard-200">&ldquo;</span>
            We do not sell views. We compose the quiet around them.
            <span className="font-serif italic text-mustard-200">&rdquo;</span>
          </motion.blockquote>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-8 text-[11px] uppercase tracking-widest2 text-bone-100/65"
          >
            — Léa Saint-Germain, Founder
          </motion.p>
        </div>
      </div>
    </section>
  );
}
