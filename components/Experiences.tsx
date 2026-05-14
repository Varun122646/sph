"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Moon } from "lucide-react";
import { experiences } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export function Experiences() {
  return (
    <section
      id="experiences"
      className="relative bg-bone-50 py-24 md:py-32 lg:py-36"
      aria-labelledby="experiences-title"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The Atelier · Signature Itineraries</p>
              <h2
                id="experiences-title"
                className="h-display mt-5 max-w-[20ch] text-4xl text-ink sm:text-5xl md:text-6xl"
              >
                Two dossiers,{" "}
                <span className="font-serif italic text-gold-warm">
                  in current circulation.
                </span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/65">
                Each itinerary is unrepeatable — assembled for a single party, then
                archived. These two are still open for late-2025 reservation.
              </p>
              <Link
                href="/experiences"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-mustard-500 transition hover:text-ink"
              >
                Enter the Experiences Atlas
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:rotate-45"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        <Stagger
          stagger={0.18}
          delay={0.2}
          className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          {experiences.map((e, i) => (
            <StaggerItem key={e.id}>
              <ExperienceCard exp={e} index={i + 1} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[32px] border border-ink/8 bg-white shadow-[0_30px_80px_-50px_rgba(11,11,12,0.35)]"
    >
      <div className="relative h-[380px] overflow-hidden md:h-[440px]">
        <Image
          src={exp.image}
          alt={exp.title}
          fill
          sizes="(min-width: 1024px) 45vw, 92vw"
          className="img-zoom object-cover transition-transform duration-[1600ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/10" />
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
          <span className="text-mustard-200">N°</span>
          {String(index).padStart(2, "0")} / {exp.eyebrow}
        </div>
        <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-100 backdrop-blur-md">
          <MapPin size={11} className="text-mustard-200" /> {exp.meta}
        </div>
        <div className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-100 backdrop-blur-md">
          <Moon size={11} className="text-mustard-200" /> {exp.duration}
        </div>
      </div>

      <div className="relative p-7 md:p-10">
        <p className="eyebrow text-gold-warm">{exp.eyebrow}</p>
        <h3 className="mt-4 font-display text-3xl text-ink md:text-[36px]">
          {exp.title}
        </h3>
        <p className="mt-4 max-w-[52ch] font-serif text-base leading-relaxed text-ink/65 md:text-lg">
          {exp.description}
        </p>

        <div className="mt-7 flex items-center justify-between">
          <a
            href={`#${exp.id}`}
            className="group/cta inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-mustard-500 transition hover:text-ink"
          >
            Discover the Itinerary
            <ArrowUpRight
              size={14}
              strokeWidth={2.2}
              className="transition-transform duration-500 group-hover/cta:rotate-45"
            />
          </a>
          <div className="flex -space-x-2 hidden">
            {[1, 2, 3].map((id) => (
              <span
                key={id}
                className="inline-block h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-mustard-200 to-mustard-500"
              />
            ))}
            {/* <span className="ml-3 inline-flex items-center text-[10px] font-medium uppercase tracking-widest2 text-ink/50">
              4 curators
            </span> */}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
