"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { destinations } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export function Destinations() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="relative bg-bone-50 py-24 md:py-32 lg:py-40"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The Collection · IV Continents</p>
              <h2
                id="destinations-title"
                className="h-display mt-5 max-w-[14ch] text-4xl text-ink sm:text-5xl md:text-6xl lg:text-[64px]"
              >
                Cinematic{" "}
                <span className="font-serif italic text-gold-warm">Windows</span>{" "}
                onto the world.
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <p className="hidden max-w-xs font-serif text-base italic leading-relaxed text-ink/65 md:block">
                Every threshold framed. Every horizon composed. Choose the continent
                that calls — we orchestrate the rest.
              </p>
              <a
                href="#all-collections"
                className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-ink transition hover:text-gold-warm"
              >
                View All
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:rotate-45"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <Stagger
          delay={0.15}
          stagger={0.12}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {destinations.map((d, i) => (
            <StaggerItem key={d.id}>
              <DestinationCard d={d} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function DestinationCard({
  d,
  index,
}: {
  d: (typeof destinations)[number];
  index: number;
}) {
  return (
    <motion.a
      href={`#${d.id}`}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block overflow-hidden rounded-[28px] bg-ink"
      aria-label={`Explore ${d.name}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={d.image}
          alt={d.name}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
          className="img-zoom object-cover transition-transform duration-[1400ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_-10%,rgba(200,162,75,0.25),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-bone-50 backdrop-blur-md transition group-hover:border-mustard group-hover:bg-mustard group-hover:text-ink">
          <ArrowUpRight size={15} />
        </div>

        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-100 backdrop-blur-md">
          <MapPin size={11} />
          {String(index + 1).padStart(2, "0")} · {d.count}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <h3 className="font-display text-3xl text-bone-50 md:text-[34px]">
            {d.name}
          </h3>
          <div className="mt-1 flex items-center justify-between">
            <p className="font-serif text-sm italic text-mustard-200">
              {d.tagline}
            </p>
            <span className="text-[10px] font-medium uppercase tracking-widest2 text-bone-100/60">
              Discover
            </span>
          </div>
          <div className="mt-4 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-mustard via-mustard-200/60 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
        </div>
      </div>
    </motion.a>
  );
}
