"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const destinationsList = [
  "Thailand · Bangkok, Chiang Mai, Phuket",
  "AlUla, Saudi Arabia",
  "Switzerland · Swiss Travel System",
  "Australia · Aussie Premier",
  "South Africa & Safari",
  "Japan · Heritage & Wellness",
  "Canada · Coast to Coast",
  "Maldives · Private Atoll",
  "Custom · Multi-Country Itinerary",
];

export function Concierge() {
  const [submitted, setSubmitted] = useState(false);
  const [dest, setDest] = useState(destinationsList[0]);
  const [open, setOpen] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="concierge"
      className="relative isolate overflow-hidden bg-bone-50 py-24 md:py-32 lg:py-40"
      aria-labelledby="concierge-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 gradient-radial-warm opacity-70"
      />

      <div className="editorial-container relative">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[36px] border border-ink/8 bg-white p-7 shadow-[0_50px_120px_-60px_rgba(11,11,12,0.35)] md:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-mustard-100 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-mustard-50 blur-3xl" />

            <div className="relative text-center">
              <p className="eyebrow">By Invitation · By Inquiry</p>
              <h2
                id="concierge-title"
                className="h-display mx-auto mt-5 max-w-[18ch] text-4xl text-ink sm:text-5xl md:text-[56px]"
              >
                The{" "}
                <span className="font-serif italic text-gold-warm">
                  Concierge
                </span>{" "}
                Desk.
              </h2>
              <p className="mx-auto mt-5 max-w-xl font-serif text-base italic leading-relaxed text-ink/65 md:text-lg">
                Share your vision. A curator will reach out within 24 hours to
                begin a private dossier — bespoke, considered, and unhurried.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto mt-12 flex max-w-md flex-col items-center gap-4 rounded-2xl border border-mustard/30 bg-bone-50 px-8 py-10 text-center"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-mustard text-ink">
                  <Check size={22} strokeWidth={2.4} />
                </span>
                <p className="font-display text-2xl text-ink">
                  Your dossier has been opened.
                </p>
                <p className="font-serif text-base italic text-ink/60">
                  A curator will write within the hour. We do not work in queues
                  — only in conversation.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="relative mt-12 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2"
              >
                <div>
                  <label className="label-luxe" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Élise Travers"
                    className="input-luxe"
                  />
                </div>
                <div>
                  <label className="label-luxe" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="elise@private.example"
                    className="input-luxe"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="label-luxe" htmlFor="destination">
                    Desired Destination
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpen((o) => !o)}
                      className="input-luxe flex items-center justify-between text-left"
                      aria-haspopup="listbox"
                      aria-expanded={open}
                    >
                      <span>{dest}</span>
                      <ChevronDown
                        size={16}
                        className={`text-ink/45 transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <motion.ul
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl shadow-ink/10"
                        role="listbox"
                      >
                        {destinationsList.map((d) => (
                          <li key={d}>
                            <button
                              type="button"
                              onClick={() => {
                                setDest(d);
                                setOpen(false);
                              }}
                              className={`flex w-full items-center justify-between px-5 py-3 text-left text-sm transition hover:bg-bone-100 ${
                                dest === d ? "text-mustard-500" : "text-ink/80"
                              }`}
                            >
                              {d}
                              {dest === d && <Check size={14} />}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="label-luxe" htmlFor="message">
                    A Note to the Curator
                    <span className="ml-2 normal-case tracking-normal text-ink/30">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Travel dates, party size, mood, or any private notes…"
                    className="input-luxe resize-none"
                  />
                </div>

                <div className="md:col-span-2 mt-2 flex flex-col items-center gap-5">
                  <button type="submit" className="btn-primary">
                    Request Private Consultation
                    <ArrowUpRight size={14} strokeWidth={2.2} />
                  </button>
                  <p className="max-w-md text-center text-[11px] uppercase tracking-widest2 text-ink/35">
                    Your details remain within the atelier. We do not share, advertise, or solicit.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
