"use client";

import { motion } from "framer-motion";
import { concierges } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Concierges() {
  return (
    <section
      aria-label="Curators in residence"
      className="relative overflow-hidden bg-bone-100 py-20 md:py-28"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">Destination Specialists</p>
              <h3 className="h-display mt-4 max-w-[18ch] text-3xl text-ink sm:text-4xl md:text-5xl">
                Eight signature regions,{" "}
                <span className="font-serif italic text-gold-warm">
                  one private number.
                </span>
              </h3>
            </div>
            <p className="max-w-md font-serif text-base italic leading-relaxed text-ink/60">
              Certified specialists across Aussie Premier, Swiss Travel Excellence,
              South African, Canadian, Japan, California, Fiji, Qatar and more —
              recognised by the tourism boards we represent.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-8">
          {concierges.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-bone-50/80 px-4 py-5 text-center backdrop-blur transition hover:border-mustard hover:bg-white"
            >
              <span className="absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-mustard transition-transform duration-500 group-hover:scale-x-100" />
              <p className="text-[10px] font-medium uppercase tracking-widest2 text-ink/40">
                N°{String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 font-display text-lg text-ink transition group-hover:text-gold-warm">
                {c}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
