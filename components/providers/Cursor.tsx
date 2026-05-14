"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 36, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 350, damping: 36, mass: 0.4 });

  const [variant, setVariant] = useState<"default" | "link" | "image">("default");
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const supportsFine = window.matchMedia("(pointer: fine)").matches;
    if (!supportsFine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        "a, button, [data-cursor='link'], input, textarea, select, [role='button']"
      ) as HTMLElement | null;
      const image = t.closest("[data-cursor='image']") as HTMLElement | null;
      if (image) {
        setVariant("image");
        setLabel(image.dataset.cursorLabel ?? "View");
      } else if (interactive) {
        setVariant("link");
        setLabel(null);
      } else {
        setVariant("default");
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          animate={{
            width: variant === "image" ? 88 : variant === "link" ? 40 : 12,
            height: variant === "image" ? 88 : variant === "link" ? 40 : 12,
            borderColor:
              variant === "default" ? "rgba(246,241,231,0.9)" : "rgba(200,162,75,0.95)",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border bg-transparent"
        >
          {label && (
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold uppercase tracking-widest2 text-bone-50">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
        style={{ x, y }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-bone-50/90 transition-opacity"
          style={{
            width: variant === "default" ? 4 : 0,
            height: variant === "default" ? 4 : 0,
          }}
        />
      </motion.div>
    </>
  );
}
