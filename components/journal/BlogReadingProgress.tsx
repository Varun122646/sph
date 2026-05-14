"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export function BlogReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const target = document.querySelector("article[data-blog-body]") as HTMLElement | null;
    if (!target || !ref.current) return;
    ref.current.style.height = `${target.offsetHeight}px`;
    ref.current.style.top = `${target.offsetTop}px`;
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-0" aria-hidden>
      <motion.div
        style={{ scaleX: x }}
        className="sticky top-[78px] z-20 h-[2px] origin-left bg-mustard"
      />
    </div>
  );
}
