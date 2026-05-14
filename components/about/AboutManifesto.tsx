"use client";

import { motion } from "framer-motion";
import { CountUp } from "../CountUp";
import { Reveal } from "../Reveal";

const stats = [
  { value: 15, label: "Years curating", suffix: "+" },
  { value: 8, label: "Resident ateliers" },
  { value: 1400, label: "Hand-crafted dossiers", suffix: "+" },
  { value: 98, label: "Patron return rate", suffix: "%" },
];

export function AboutManifesto() {
  return (
    <section className="relative bg-bone-50 py-24 md:py-32 lg:py-40">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">The Manifesto</p>
            <h2 className="h-display mt-5 max-w-[14ch] text-4xl text-ink sm:text-5xl md:text-[56px]">
              We sell time,{" "}
              <span className="font-serif italic text-gold-warm">
                not itineraries.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-ink/75 md:text-2xl">
              Sunday Pure was founded in 2010 on a single principle —{" "}
              <span className="text-gold-warm italic">
                travel is private commission, not retail.
              </span>{" "}
              For fifteen quiet years, we have refused to scale, to advertise, or
              to list our partners. We do not run promotions. We do not chase
              algorithms. We accept fewer than two hundred dossiers per year, and
              every one is composed by hand.
            </p>
            <p className="mt-6 font-serif text-lg leading-relaxed text-ink/55">
              What follows is not a brochure. It is a slow walk through the
              house, the philosophy, and the eight curators who keep it.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/10 pt-12 md:mt-24 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className="relative"
            >
              <CountUp
                value={s.value}
                suffix={s.suffix}
                className="font-display text-5xl text-ink md:text-6xl"
              />
              <p className="mt-3 text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
