"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Sunday Pure does not deliver an itinerary — they deliver a feeling. Every threshold, every silence, every glance of light was already accounted for before we arrived.",
    author: "M. Laurent",
    location: "Patron · Paris",
  },
  {
    quote:
      "The atelier model is rare in this industry. Theirs is the only travel house I trust with my mother, my children, and my anniversary — in the same year.",
    author: "S. Okafor",
    location: "Patron · London",
  },
  {
    quote:
      "Booking with Sunday Pure feels less like planning and more like commissioning a private composition. Four journeys in, and the precision still astonishes.",
    author: "A. Kobayashi",
    location: "Patron · Kyoto",
  },
];

export function Testimonial() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () =>
    setI((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      aria-label="Patron testimonials"
      className="relative overflow-hidden bg-bone-50 py-24 md:py-32"
    >
      <div className="editorial-container">
        <div className="relative mx-auto max-w-3xl text-center">
          <Quote
            className="mx-auto text-mustard-300"
            size={48}
            strokeWidth={1.2}
          />

          <motion.blockquote
            key={t.quote}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-display text-2xl leading-snug text-ink sm:text-3xl md:text-[36px] md:leading-tight"
          >
            <span className="font-serif italic text-gold-warm">&ldquo;</span>
            {t.quote}
            <span className="font-serif italic text-gold-warm">&rdquo;</span>
          </motion.blockquote>

          <motion.div
            key={t.author}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8"
          >
            <p className="font-display text-lg text-ink">{t.author}</p>
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-ink/45">
              {t.location}
            </p>
          </motion.div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white/70 text-ink transition hover:border-mustard hover:bg-mustard hover:text-white"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  className={`h-1 transition-all duration-500 ${
                    idx === i ? "w-10 bg-mustard" : "w-4 bg-ink/15"
                  }`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white/70 text-ink transition hover:border-mustard hover:bg-mustard hover:text-white"
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
