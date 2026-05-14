"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const tier1 = [
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1200&q=80",
];

const tier2 = [
  "https://images.unsplash.com/photo-1496942656747-5641f7fc41fc?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
];

function Row({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  const list = [...images, ...images];
  return (
    <div className="mask-fade-r overflow-hidden">
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 48, ease: "linear", repeat: Infinity }}
        className="flex w-max gap-5"
      >
        {list.map((src, i) => (
          <div
            key={i}
            className="relative h-[220px] w-[320px] flex-shrink-0 overflow-hidden rounded-2xl md:h-[260px] md:w-[400px]"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="400px"
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function ExperiencesMarquee() {
  return (
    <section className="relative overflow-hidden bg-bone-100 py-20 md:py-24">
      <div className="editorial-container mb-10">
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Cinematic Roll · Frames in Motion</p>
            <h2 className="h-display mt-4 max-w-[20ch] text-3xl text-ink sm:text-4xl md:text-5xl">
              Twelve seasons,{" "}
              <span className="font-serif italic text-gold-warm">
                in passing.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/60">
            Frames from the archive, on the slow conveyor. Each kept with patron
            consent and curator approval.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <Row images={tier1} />
        <Row images={tier2} reverse />
      </div>
    </section>
  );
}
