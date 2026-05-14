import { pressLogos } from "@/lib/data";

export function Marquee() {
  const items = [...pressLogos, ...pressLogos];
  return (
    <section
      aria-label="Press features"
      className="relative overflow-hidden border-y border-ink/10 bg-bone-50 py-10"
    >
      <p className="eyebrow mb-6 text-center text-ink/50">
        As featured in — Selected Press · 2010 — 2025
      </p>
      <div className="mask-fade-r relative">
        <div className="marquee-track gap-16 whitespace-nowrap">
          {items.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="font-display text-2xl italic text-ink/55 transition hover:text-mustard md:text-[28px]"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
