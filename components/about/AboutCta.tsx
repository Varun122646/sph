"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";

export function AboutCta() {
  return (
    <section
      id="careers"
      className="relative isolate overflow-hidden bg-ink py-24 text-bone-50 md:py-32 lg:py-40"
    >
      <Image
        src="https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=2200&q=85"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/75 to-ink/90" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />

      <div className="editorial-container relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-mustard-200">By Invitation</p>
            <h2 className="h-display mt-5 text-balance text-4xl text-bone-50 sm:text-5xl md:text-6xl">
              Begin a quiet conversation with{" "}
              <span className="font-serif italic text-mustard-200">
                the atelier.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg italic text-bone-100/75 md:text-xl">
              We accept correspondence year-round. A curator will respond within
              twenty-four hours, by name and by hand.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link href="/#concierge" className="btn-primary">
                Open a Dossier
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </Link>
              <Link href="/experiences" className="btn-outline-light">
                Browse Experiences
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
