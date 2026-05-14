"use client";

import { movements } from "@/lib/experiences-data";
import { Reveal } from "../Reveal";
import { BlurReveal } from "../SplitReveal";

export function ExperiencesIntro() {
  return (
    <section className="relative bg-bone-50 py-24 md:py-32">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">The Atelier Vocabulary</p>
            <h2 className="h-display mt-5 max-w-[14ch] text-4xl text-ink sm:text-5xl md:text-[56px]">
              Four movements,{" "}
              <span className="font-serif italic text-gold-warm">
                one composition.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-ink/70 md:text-2xl">
              The experiences below are not destinations. They are{" "}
              <span className="italic text-gold-warm">movements</span> — quiet
              hours, tactile gestures, choreographed silences — that recur in
              every dossier we compose, in every season we keep.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {movements.map((m, i) => (
            <BlurReveal key={m.title} delay={i * 0.08}>
              <div className="group relative h-full bg-bone-50 p-8 transition hover:bg-bone-100 md:p-10">
                <span className="font-display text-4xl italic text-mustard/30 transition group-hover:text-mustard md:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl text-ink md:text-[26px]">
                  {m.title}
                </h3>
                <p className="mt-3 font-serif text-base leading-relaxed text-ink/65 md:text-lg">
                  {m.text}
                </p>
                <div className="mt-6 h-px w-12 bg-mustard transition-all duration-500 group-hover:w-20" />
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
