"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";
import { BlurReveal } from "../SplitReveal";

export function AboutVision() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const yC = useTransform(scrollYProgress, [0, 1], [80, -40]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-bone-100 py-24 md:py-32 lg:py-40"
    >
      <div className="editorial-container relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Vision · Mission</p>
              <h2 className="h-display mt-5 max-w-[14ch] text-4xl text-ink sm:text-5xl md:text-[56px]">
                A house{" "}
                <span className="font-serif italic text-gold-warm">
                  of three rooms.
                </span>
              </h2>
            </Reveal>

            <div className="mt-10 space-y-8">
              <BlurReveal>
                <div className="border-l border-mustard/40 pl-6">
                  <p className="eyebrow text-gold-warm">Room I · Vision</p>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-ink/75 md:text-xl">
                    To be the most quietly trusted travel atelier in the world —
                    the house chosen not for what it shows, but for what it knows
                    to omit.
                  </p>
                </div>
              </BlurReveal>
              <BlurReveal delay={0.1}>
                <div className="border-l border-mustard/40 pl-6">
                  <p className="eyebrow text-gold-warm">Room II · Mission</p>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-ink/75 md:text-xl">
                    To compose, by hand, fewer than two hundred private dossiers
                    per year — each unrepeatable, each archived, each held to a
                    standard of tactile precision.
                  </p>
                </div>
              </BlurReveal>
              <BlurReveal delay={0.2}>
                <div className="border-l border-mustard/40 pl-6">
                  <p className="eyebrow text-gold-warm">Room III · Patronage</p>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-ink/75 md:text-xl">
                    To remain small enough that every patron knows their curator
                    by voice — and every curator knows their patron's threshold
                    by name.
                  </p>
                </div>
              </BlurReveal>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative grid grid-cols-6 gap-3 md:gap-5">
              <motion.div
                style={{ y: yA }}
                className="col-span-3 row-span-2 aspect-[3/4] overflow-hidden rounded-[28px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  width={800}
                  height={1066}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                style={{ y: yB }}
                className="col-span-3 aspect-[4/3] overflow-hidden rounded-[28px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                style={{ y: yC }}
                className="col-span-3 aspect-square overflow-hidden rounded-[28px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1400&q=80"
                  alt=""
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                style={{ y: yB }}
                className="col-span-6 aspect-[16/8] overflow-hidden rounded-[28px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1452457436390-3c5dad4c2ca8?auto=format&fit=crop&w=2000&q=80"
                  alt=""
                  width={1600}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="pointer-events-none absolute -right-10 -top-10 hidden h-48 w-48 rounded-full bg-mustard/15 blur-3xl md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
