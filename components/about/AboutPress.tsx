"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
              Awards and editorial features earned alongside the tourism boards
              and consulates whose destinations we represent.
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

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.8,
              delay: (aboutPress.length % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative isolate overflow-hidden bg-ink px-7 py-7 text-bone-50"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mustard/25 blur-3xl"
            />
            <Link
              href="/#concierge"
              className="group relative flex h-full items-center justify-between gap-6"
            >
              <div>
                <p className="eyebrow text-mustard-200">Press · Partnerships</p>
                <p className="mt-2 font-display text-2xl italic text-bone-50 transition group-hover:text-mustard-200">
                  Request the press kit
                </p>
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-bone-50 transition group-hover:border-mustard group-hover:bg-mustard group-hover:text-ink">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
