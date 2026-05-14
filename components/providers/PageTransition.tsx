"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";

const COVER_MS = 650;
const HOLD_MS = 80;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [renderedChildren, setRenderedChildren] = useState(children);
  const [showCurtain, setShowCurtain] = useState(false);
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (pathname === lastPath.current) {
      setRenderedChildren(children);
      return;
    }

    setShowCurtain(true);

    const swap = setTimeout(() => {
      lastPath.current = pathname;
      setRenderedChildren(children);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, COVER_MS + HOLD_MS);

    const uncover = setTimeout(() => {
      setShowCurtain(false);
    }, COVER_MS + HOLD_MS + 30);

    return () => {
      clearTimeout(swap);
      clearTimeout(uncover);
    };
  }, [pathname, children]);

  return (
    <>
      {renderedChildren}

      <AnimatePresence>
        {showCurtain && (
          <>
            <motion.div
              key="curtain-top"
              className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-1/2 origin-top bg-ink"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
            />
            <motion.div
              key="curtain-bottom"
              className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] h-1/2 origin-bottom bg-ink"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
            />
            <motion.div
              key="curtain-text"
              className="pointer-events-none fixed inset-0 z-[101] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <span className="font-display text-3xl italic text-mustard sm:text-4xl">
                Sunday
                <span className="text-bone-100"> · </span>
                <span className="font-serif">Pure</span>
              </span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
