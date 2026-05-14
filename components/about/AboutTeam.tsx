"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { team } from "@/lib/about-data";
import { Reveal } from "../Reveal";

export function AboutTeam() {
  return (
    <section
      id="curators"
      className="relative bg-bone-50 py-24 md:py-32 lg:py-40"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The People · The Partners</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-ink sm:text-5xl md:text-6xl">
                The custodians{" "}
                <span className="font-serif italic text-gold-warm">
                  of the house.
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/65">
              Founded and run by the Jhaveris from Mumbai — backed by a bench of
              certified destination specialists and preferred hotel programs.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.figure
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-ink">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                  className="img-zoom object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
                  N°{String(i + 1).padStart(2, "0")}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-bone-50">
                  <p className="font-display text-xl">{m.name}</p>
                  <p className="text-[11px] font-medium uppercase tracking-widest2 text-mustard-200">
                    {m.role}
                  </p>
                </figcaption>
              </div>
              <p className="mt-4 max-w-xs font-serif text-sm italic leading-relaxed text-ink/60 md:text-base">
                {m.bio}
              </p>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
