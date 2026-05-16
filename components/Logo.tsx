import Link from "next/link";
import Image from "next/image";

type Props = {
  variant?: "dark" | "light";
  compact?: boolean;
};

export function Logo({ variant = "dark", compact = false }: Props) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center"
      aria-label="Sunday Pure Holidays home"
    >
      <Image
        src="/logo.png"
        alt="Sunday Pure Holidays"
        width={660}
        height={380}
        priority
        className={`h-16 w-auto transition group-hover:opacity-90 ${
          compact ? "md:h-10" : "md:h-14"
        } ${variant === "light" ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
