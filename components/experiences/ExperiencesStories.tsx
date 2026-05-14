"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, CalendarDays } from "lucide-react";
import { clientStories } from "@/lib/experiences-data";
import { Reveal } from "../Reveal";

export function ExperiencesStories() {
  const [i, setI] = useState(0);
  const story = clientStories[i];
  const next = () => setI((p) => (p + 1) % clientStories.length);
  const prev = () => setI((p) => (p - 1 + clientStories.length) % clientStories.length);

  return (
    <section
      id="stories"
      className="relative isolate overflow-hidden bg-ink py-24 text-bone-50 md:py-32 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0 gradient-radial-warm opacity-30" />

      <div className="editorial-container relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-mustard-200">Patron Dossiers · Selected</p>
              <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-bone-50 sm:text-5xl md:text-6xl">
                Stories told,{" "}
                <span className="font-serif italic text-mustard-200">
                  with permission.
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-bone-100/70">
              Three families, three journeys, three quiet permissions. Names
              softened. Frames original.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-md lg:grid-cols-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={story.id + "-img"}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[420px] md:h-[560px]"
            >
              <Image
                src={story.cover}
                alt={story.client}
                fill
                sizes="(min-width: 1024px) 50vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest2 text-bone-50 backdrop-blur-md">
                Dossier N°{String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          </AnimatePresence>

          <div className="relative flex flex-col justify-between p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={story.id + "-content"}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest2 text-bone-100/65">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={11} className="text-mustard-200" />
                    {story.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={11} className="text-mustard-200" />
                    {story.date}
                  </span>
                </div>
                <blockquote className="mt-6 font-display text-2xl leading-snug text-bone-50 md:text-3xl">
                  <span className="font-serif italic text-mustard-200">
                    &ldquo;
                  </span>
                  {story.quote}
                  <span className="font-serif italic text-mustard-200">
                    &rdquo;
                  </span>
                </blockquote>
                <p className="mt-6 font-serif text-lg italic leading-relaxed text-bone-100/70">
                  {story.details}
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-white/20">
                    <Image
                      src={story.portrait}
                      alt={story.client}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-display text-base text-bone-50">
                      {story.client}
                    </p>
                    <p className="text-[11px] uppercase tracking-widest2 text-bone-100/55">
                      Patron of the atelier
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                {clientStories.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setI(idx)}
                    className={`h-1 transition-all duration-500 ${
                      idx === i ? "w-10 bg-mustard" : "w-4 bg-white/15"
                    }`}
                    aria-label={`Dossier ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-bone-50 transition hover:border-mustard hover:bg-mustard hover:text-ink"
                  aria-label="Previous dossier"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-bone-50 transition hover:border-mustard hover:bg-mustard hover:text-ink"
                  aria-label="Next dossier"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
