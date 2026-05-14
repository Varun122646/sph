"use client";

import { motion } from "framer-motion";
import { Award, Star, Sparkles, Compass } from "lucide-react";
import { Reveal } from "./Reveal";

const accolades = [
  { icon: Award, label: "LUX Life · 2020" },
  { icon: Star, label: "CEO Today · 2020" },
  { icon: Sparkles, label: "TravTour IMA · 2020" },
  { icon: Compass, label: "Aussie Specialist Premier" },
];

const stats = [
  { value: "16", label: "Years curating" },
  { value: "59", label: "Countries served" },
  { value: "3", label: "Awards in 2020 alone" },
  { value: "1", label: "Co-created at a time" },
];

export function Heritage() {
  return (
    <section
      id="heritage"
      className="relative isolate overflow-hidden bg-bone-100 py-24 md:py-32 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0 gradient-radial-warm" />
      <div className="editorial-container relative">
        <div className="relative grid grid-cols-1 gap-10 rounded-[36px] border border-ink/8 bg-bone/70 p-7 backdrop-blur-md md:grid-cols-[1.05fr_1.5fr] md:gap-14 md:p-12 lg:p-16">
          <Reveal>
            <div className="relative flex flex-col items-start gap-8">
              <div className="relative flex h-[220px] w-[220px] items-center justify-center md:h-[260px] md:w-[260px]">
                <motion.div
                  initial={{ rotate: -8, scale: 0.92 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full border border-mustard/50"
                />
                <motion.div
                  initial={{ rotate: 8, scale: 0.94 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-3 rounded-full border border-mustard/30"
                />
                <div className="absolute inset-6 rounded-full bg-gradient-to-br from-bone-50 to-bone-200/60 shadow-[inset_0_2px_30px_rgba(11,11,12,0.1)]" />
                <div className="absolute inset-6 rounded-full bg-noise opacity-30 mix-blend-overlay" />
                <div className="relative flex flex-col items-center text-center">
                  <p className="eyebrow text-gold-warm">Anno</p>
                  <p className="mt-1 font-display text-[68px] font-semibold leading-none tracking-tight text-ink md:text-[80px]">
                    2010
                  </p>
                  <p className="font-serif text-sm italic text-ink/55">
                    Atelier Founded
                  </p>
                </div>
                <span className="absolute -right-2 top-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-mustard text-ink shadow-lg shadow-mustard/30">
                  <Sparkles size={18} />
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {accolades.map((a) => (
                  <div
                    key={a.label}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-bone-50 px-4 py-2 text-[11px] font-medium uppercase tracking-widest2 text-ink/70"
                  >
                    <a.icon size={13} className="text-mustard-500" />
                    {a.label}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="eyebrow">Our Heritage of Precision</p>
              <h2 className="h-display mt-5 max-w-[24ch] text-3xl text-ink sm:text-4xl md:text-5xl">
                Sixteen quiet years of orchestrating travel as a{" "}
                <span className="font-serif italic text-gold-warm">
                  private craft.
                </span>
              </h2>
              <p className="mt-6 max-w-[60ch] font-serif text-lg leading-relaxed text-ink/70 md:text-xl">
                Founded in Mumbai in February 2010 by Jyot Jhaveri, Sunday Pure
                Holidays composes customised journeys for FIT and corporate patrons —
                affordable, flexible, co-created. Three distinguished awards in 2020
                alone. Today, recognised across 59 countries and counting.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative border-t border-ink/15 pt-4"
                  >
                    <p className="font-display text-3xl text-ink md:text-4xl">
                      {s.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
                      {s.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-5">
                <a href="#concierge" className="btn-primary">
                  Speak With a Curator
                </a>
                <a
                  href="/about"
                  className="text-[11px] font-semibold uppercase tracking-widest2 text-ink/60 underline-offset-4 transition hover:text-mustard-500 hover:underline"
                >
                  Read the Manifesto
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
