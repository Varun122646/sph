"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { aboutTimeline } from "@/lib/about-data";
import { Reveal } from "../Reveal";
import Image from "next/image";

export function AboutTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-bone-100 py-24 md:py-32 lg:py-40"
    >
      <div className="editorial-container">

        <Reveal className="">
          <p className="eyebrow">A Chronicle · 2010 → 2025</p>
          <h2 className="h-display mt-5 max-w-[20ch] text-4xl text-ink sm:text-5xl md:text-6xl">
            Fifteen quiet years,{" "}
            <span className="font-serif italic text-gold-warm">
              in their own time.
            </span>
          </h2>
        </Reveal>

        <div className="relative mt-20">
          <div className="absolute left-4 top-0 h-full w-px bg-ink/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-mustard via-mustard-300 to-mustard/20 md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="space-y-14 md:space-y-20">
            {aboutTimeline.map((t, i) => {
              const isRight = i % 2 === 2;
              return (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.95,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative grid grid-cols-1 items-start gap-4 pl-12 md:grid-cols-2 md:gap-12 md:pl-0 ${
                    isRight ? "md:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <span className="absolute left-[10px] top-1.5 inline-flex h-3 w-3 -translate-x-1/2 rounded-full border-2 border-mustard bg-bone-100 md:left-1/2" />
                  <div className={`${isRight ? "md:pl-16 md:text-left" : "md:pr-16 md:text-right"}`}>
                    <p className="font-display text-5xl text-ink md:text-[60px]">
                      {t.year}
                    </p>
                  </div>
                  <div className={`${isRight ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <h3 className="font-display text-2xl text-ink md:text-[26px]">
                      {t.title}
                    </h3>
                    <p className="mt-3 max-w-md font-serif text-base leading-relaxed text-ink/65 md:text-lg">
                      {t.text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

                <Image
        className="inset-2 absolute z-0 top-0 left-0 w-full h-full object-cover opacity-10"
          src="https://plus.unsplash.com/premium_photo-1661311950994-d263ea9681a1?q=80&w=1470&auto=format&fit=crop"
          alt="Timeline"
          width={1470}
          height={822}
        />
      </div>
    </section>
  );
}
