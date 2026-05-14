"use client";

import Link from "next/link";
import { Instagram, Globe, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const columns: {
  title: string;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Atelier",
    links: [
      { label: "Destinations", href: "/#destinations" },
      { label: "Experiences", href: "/experiences" },
      { label: "The Journal", href: "/journal" },
      { label: "Manifesto", href: "/about" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About Sunday Pure", href: "/about" },
      { label: "Curators in Residence", href: "/about#curators" },
      { label: "Press", href: "/about#press" },
      { label: "Careers", href: "/about#careers" },
    ],
  },
  {
    title: "Inner Circle",
    links: [
      { label: "Privacy Policy", href: "/#concierge" },
      { label: "Terms of Service", href: "/#concierge" },
      { label: "Sustainability", href: "/about" },
      { label: "Contact", href: "/#concierge" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-bone-100">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-noise opacity-10 mix-blend-overlay"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[120vw] -translate-x-1/2 bg-mustard/10 blur-3xl"
      />

      <div className="editorial-container relative py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-sm font-serif text-base italic leading-relaxed text-bone-100/65 md:text-lg">
              A private holiday house of curated journeys. Composed quietly from
              Mumbai since 2010, serving patrons across 59 countries.
            </p>
            <p className="mt-4 max-w-sm text-[11px] uppercase tracking-widest2 text-bone-100/55">
              Office No. 213, 2nd Floor, Air Condition Market,<br />
              Tardeo Main Road, Mumbai — 400 034<br />
              +91 99206 05550 · +91 22 6529 2950
            </p>

            <form className="mt-8 flex max-w-sm items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-md focus-within:border-mustard">
              <input
                type="email"
                placeholder="Your private address"
                aria-label="Email for the journal"
                className="flex-1 bg-transparent px-5 py-2.5 text-sm text-bone-50 placeholder:text-bone-100/40 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-mustard px-5 text-[10px] font-semibold uppercase tracking-widest2 text-ink transition hover:bg-mustard-200"
              >
                Subscribe <ArrowUpRight size={12} />
              </button>
            </form>
            <p className="mt-3 text-[11px] uppercase tracking-widest2 text-bone-100/40">
              Quarterly Dispatches · Curated Experiences · Member Updates
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="eyebrow text-mustard-200">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-2 text-sm text-bone-100/75 transition hover:text-mustard-200"
                      >
                        {l.label}
                        <ArrowUpRight
                          size={12}
                          className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-[11px] uppercase tracking-widest2 text-bone-100/45">
            © {new Date().getFullYear()} Sunday Pure Holidays® · Mumbai, India ·
            All Rights Reserved
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-bone-100/70 transition hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Instagram size={15} />
            </a>
            <a
              href="#"
              aria-label="Website"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-bone-100/70 transition hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Globe size={15} />
            </a>
            <a
              href="mailto:info@sundaypureholidays.com"
              aria-label="Email the concierge"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-bone-100/70 transition hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div
          aria-hidden
          className="mt-12 select-none overflow-hidden text-center font-display text-[18vw] leading-none tracking-tighter text-white/[0.04] sm:text-[16vw] md:text-[14vw]"
        >
          Sunday<span className="font-serif italic text-mustard/30">Pure</span>
        </div>
      </div>
    </footer>
  );
}
