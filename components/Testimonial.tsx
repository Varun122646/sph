"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "With a vision to make luxury travel affordable and flexible for Indian travellers, Jyot and Purvi Jhaveri set into motion the Sunday story — focusing purely on innovation and ethics in business.",
    author: "Reema Lokesh",
    location: "Express Travelworld · Corporate File",
  },
  {
    quote:
      "Luxury travel as we see it today is about experience; it's about how you feel the wonder. It evolves around enrichment, exclusivity and authenticity. It's all about co-creating an ideal meaningful trip.",
    author: "Purvi Jhaveri",
    location: "Director · Express Travelworld",
  },
  {
    quote:
      "Adding the Sunday Pure Holidays touch can help elevate your vacation into an experience of bliss — and leave you with bags full of precious memories.",
    author: "Peaklife Magazine",
    location: "Amazing Thailand × Sunday Pure",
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
