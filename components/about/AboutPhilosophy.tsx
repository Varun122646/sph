"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { aboutPhilosophy } from "@/lib/about-data";
import { Reveal } from "../Reveal";

export function AboutPhilosophy() {
  return (
    <section
      id="philosophy"
      className="relative isolate overflow-hidden bg-ink py-24 text-bone-50 md:py-32 lg:py-40"
    >
      <Image
        src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=2400&q=80"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/95 via-ink/85 to-ink/95" />
      <div className="pointer-events-none absolute inset-0 gradient-radial-warm opacity-30" />

      <div className="editorial-container relative">
        <Reveal>
          <p className="eyebrow text-mustard-200">The Three Principles</p>
          <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-bone-50 sm:text-5xl md:text-6xl">
            Our philosophy of{" "}
            <span className="font-serif italic text-mustard-200">
              quiet travel.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
          {aboutPhilosophy.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.95,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition hover:border-mustard-200/40 hover:bg-white/[0.07] md:p-10"
            >
              <span className="absolute -top-5 left-7 inline-flex h-10 items-center justify-center rounded-full bg-mustard px-5 font-display text-sm italic text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-2xl text-bone-50 md:text-[26px]">
                {p.title}
              </h3>
              <p className="mt-5 font-serif text-base leading-relaxed text-bone-100/75 md:text-lg">
                {p.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
