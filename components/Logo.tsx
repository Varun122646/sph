import Link from "next/link";

type Props = {
  variant?: "dark" | "light";
  compact?: boolean;
};

export function Logo({ variant = "dark", compact = false }: Props) {
  const text = variant === "dark" ? "text-ink" : "text-bone-50";
  const arc = variant === "dark" ? "stroke-mustard" : "stroke-mustard-200";
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Sunday Pure home">
      <span className="relative inline-flex h-10 w-10 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" aria-hidden>
          <path
            d="M6 38 C 10 14, 54 14, 58 38"
            className={arc}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="32"
            y="44"
            textAnchor="middle"
            className={`${text} font-display`}
            fontSize="22"
            fontStyle="italic"
            fontWeight="500"
          >
            S
          </text>
        </svg>
      </span>
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="font-display text-[19px] italic tracking-tight">
          Sunday<span className="ml-0.5 not-italic text-mustard">·</span>
        </span>
        {!compact && (
          <span className="mt-0.5 font-serif text-[10px] italic tracking-[0.22em] opacity-70">
            pure&nbsp;holidays
          </span>
        )}
      </span>
    </Link>
  );
}
