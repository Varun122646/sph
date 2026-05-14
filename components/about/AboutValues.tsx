"use client";

import { motion } from "framer-motion";
import { aboutValues } from "@/lib/about-data";
import { Reveal } from "../Reveal";

export function AboutValues() {
  return (
    <section className="relative bg-bone-50 py-24 md:py-32 lg:py-40">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Six Principles · One Vocabulary</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-ink sm:text-5xl md:text-6xl">
                The values{" "}
                <span className="font-serif italic text-gold-warm">
                  by which we compose.
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/65">
              Drafted in 2010. Revisited every autumn at the founder&apos;s desk,
              over a single sheet of paper.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
          {aboutValues.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.9,
                delay: (i % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative bg-bone-50 p-8 transition hover:bg-bone-100 md:p-10"
            >
              <span className="absolute right-7 top-7 font-display text-3xl italic text-ink/15 transition group-hover:text-mustard md:text-4xl">
                {v.number}
              </span>
              <div className="mt-4 inline-flex h-px w-12 bg-mustard transition-all duration-500 group-hover:w-20" />
              <h3 className="mt-6 font-display text-2xl text-ink md:text-[26px]">
                {v.title}
              </h3>
              <p className="mt-4 max-w-[42ch] font-serif text-base leading-relaxed text-ink/65 md:text-lg">
                {v.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
