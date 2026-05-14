"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [pageKey, setPageKey] = useState(pathname);
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    if (pathname === pageKey) return;
    setShowCurtain(true);
    const t = setTimeout(() => {
      setPageKey(pathname);
      setShowCurtain(false);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 650);
    return () => clearTimeout(t);
  }, [pathname, pageKey]);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pageKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showCurtain && (
          <>
            <motion.div
              key="curtain-top"
              className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-1/2 origin-top bg-ink"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, transformOrigin: "top" }}
              transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
            />
            <motion.div
              key="curtain-bottom"
              className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] h-1/2 origin-bottom bg-ink"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, transformOrigin: "bottom" }}
              transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
            />
            <motion.div
              key="curtain-text"
              className="pointer-events-none fixed inset-0 z-[101] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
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
