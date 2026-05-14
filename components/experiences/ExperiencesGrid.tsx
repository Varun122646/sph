"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Plus } from "lucide-react";
import {
  moments,
  experienceCategories,
  type Moment,
} from "@/lib/experiences-data";
import { Reveal } from "../Reveal";

export function ExperiencesGrid() {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<Moment | null>(null);

  const list = useMemo(
    () => (filter === "All" ? moments : moments.filter((m) => m.category === filter)),
    [filter]
  );

  return (
    <section className="relative bg-bone-50 py-24 md:py-32 lg:py-36">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The Atlas of Moments</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-ink sm:text-5xl md:text-6xl">
                A cinematic archive of{" "}
                <span className="font-serif italic text-gold-warm">
                  quiet thresholds.
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/65">
              Composed from twelve seasons of private dossiers. Each frame, a
              memory authored by a curator and held by a patron.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-2">
          {experienceCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`relative rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-widest2 transition ${
                filter === c
                  ? "border-ink bg-ink text-bone-50"
                  : "border-ink/15 bg-white text-ink/70 hover:border-mustard hover:text-mustard-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] md:grid-cols-4 md:gap-5 lg:auto-rows-[280px] lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {list.map((m, i) => {
              const span =
                m.size === "tall"
                  ? "row-span-2 col-span-1 md:col-span-1 lg:col-span-2"
                  : m.size === "wide"
                  ? "col-span-2 md:col-span-2 lg:col-span-3"
                  : "col-span-1 md:col-span-1 lg:col-span-2";
              return (
                <motion.button
                  layout
                  key={m.id}
                  type="button"
                  onClick={() => setOpen(m)}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.6,
                    delay: (i % 6) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative overflow-hidden rounded-2xl bg-ink ${span}`}
                  data-cursor="image"
                  data-cursor-label="View"
                  aria-label={`Open ${m.title}`}
                >
                  <Image
                    src={m.image}
                    alt={m.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 92vw"
                    className="img-zoom object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                  <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-bone-50 backdrop-blur-md transition group-hover:rotate-90 group-hover:border-mustard group-hover:bg-mustard group-hover:text-ink">
                    <Plus size={14} />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-left text-bone-50 md:p-5">
                    <p className="text-[10px] font-medium uppercase tracking-widest2 text-mustard-200">
                      {m.category}
                    </p>
                    <p className="mt-1 font-display text-lg leading-snug md:text-xl">
                      {m.title}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-widest2 text-bone-100/65">
                      <MapPin size={10} /> {m.location}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-2xl"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-[28px] bg-ink"
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={open.image}
                  alt={open.title}
                  fill
                  sizes="92vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-bone-50 md:p-10">
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-mustard-200">
                  {open.category}
                </p>
                <p className="mt-2 font-display text-3xl md:text-4xl">
                  {open.title}
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-bone-100/70">
                  <MapPin size={12} /> {open.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-bone-50 backdrop-blur-md transition hover:border-mustard hover:bg-mustard hover:text-ink"
                aria-label="Close"
              >
                <Plus size={14} className="rotate-45" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
