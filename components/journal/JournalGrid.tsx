"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { blogs, blogCategories, type BlogCategory } from "@/lib/blogs";
import { BlogCard } from "./BlogCard";
import { Reveal } from "../Reveal";

type Filter = "All" | BlogCategory;

export function JournalGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const base = filter === "All" ? blogs : blogs.filter((b) => b.category === filter);
    const q = query.trim().toLowerCase();
    if (!q) return base.slice(1);
    return base.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q)) ||
        b.excerpt.toLowerCase().includes(q)
    );
  }, [filter, query]);

  return (
    <section className="relative bg-bone-50 py-20 md:py-24 lg:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The Archive · Latest Dispatches</p>
              <h2 className="h-display mt-5 max-w-[16ch] text-4xl text-ink sm:text-5xl md:text-[56px]">
                Two new dispatches,{" "}
                <span className="font-serif italic text-gold-warm">
                  every week.
                </span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-ink/65">
              Field notes, atelier essays, hôtelier dispatches — written from the
              ground by the curators who keep the house.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="-mx-2 flex flex-wrap items-center gap-2 overflow-x-auto px-2">
            <FilterChip
              label="All"
              active={filter === "All"}
              onClick={() => setFilter("All")}
            />
            {blogCategories.map((c) => (
              <FilterChip
                key={c}
                label={c}
                active={filter === c}
                onClick={() => setFilter(c)}
              />
            ))}
          </div>

          <div className="relative w-full md:w-64 hidden">
            <Search
              size={14}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/45"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the journal…"
              className="w-full rounded-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-[13px] text-ink placeholder:text-ink/40 focus:border-mustard focus:outline-none"
              aria-label="Search the journal"
            />
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((post, i) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <BlogCard post={post} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <div className="mt-16 rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
            <p className="font-display text-2xl text-ink/70">
              No dispatches match.
            </p>
            <p className="mt-2 font-serif text-base italic text-ink/45">
              Try a different category — or write us directly for a quieter
              recommendation.
            </p>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-ink/10 pt-12 text-center">
          <p className="font-display text-xl text-ink md:text-2xl">
            Subscribe to The Sunday Pure Journal
          </p>
          <p className="max-w-md font-serif text-base italic text-ink/55">
            Letterpress, quarterly. Eight dispatches per year, addressed by hand.
          </p>
          <form className="mt-2 flex w-full max-w-md items-center gap-2 rounded-full border border-ink/15 bg-white p-1.5">
            <input
              type="email"
              placeholder="Your private address"
              className="flex-1 bg-transparent px-5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
              aria-label="Email"
            />
            <button className="rounded-full bg-mustard px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest2 text-ink transition hover:bg-mustard-500">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-widest2 transition ${
        active
          ? "border-ink bg-ink text-bone-50"
          : "border-ink/15 bg-white text-ink/70 hover:border-mustard hover:text-mustard-500"
      }`}
    >
      {label}
    </button>
  );
}
