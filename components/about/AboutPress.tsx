"use client";

import { motion } from "framer-motion";
import { aboutPress } from "@/lib/about-data";
import { Reveal } from "../Reveal";

export function AboutPress() {
  return (
    <section
      id="press"
      className="relative bg-bone-100 py-20 md:py-28"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
            <div>
              <p className="eyebrow">In the Press</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-3xl text-ink sm:text-4xl md:text-5xl">
                Quietly listed,{" "}
                <span className="font-serif italic text-gold-warm">
                  consistently kept.
                </span>
              </h2>
            </div>
            <p className="max-w-md font-serif text-base italic leading-relaxed text-ink/60">
              We do not pitch press. The atelier is recognised by editors who
              travel under our care — and write of it on their own time.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
          {aboutPress.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.8,
                delay: (i % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex items-center justify-between gap-6 bg-bone-50 px-7 py-7 transition hover:bg-white"
            >
              <p className="font-display text-2xl italic text-ink transition group-hover:text-gold-warm">
                {p.name}
              </p>
              <p className="text-right text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
                {p.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
