"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [shown, setShown] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("sp-loader-shown")) {
      setShown(false);
      return;
    }
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.random() * 18 + 6);
      setProgress(Math.round(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => {
          sessionStorage.setItem("sp-loader-shown", "1");
          setShown(false);
        }, 420);
      }
    }, 180);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink text-bone-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden>
              <motion.path
                d="M6 38 C 10 14, 54 14, 58 38"
                stroke="#C8A24B"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <p className="mt-6 font-display text-2xl italic text-bone-50 sm:text-3xl">
              Sunday
              <span className="text-mustard"> · </span>
              <span className="font-serif">Pure</span>
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-widest2 text-bone-100/55">
              Composing your journey
            </p>
          </motion.div>

          <div className="mt-12 w-56 max-w-[60vw]">
            <div className="h-px w-full bg-white/15">
              <motion.div
                className="h-px bg-mustard"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-widest2 text-bone-100/55">
              <span>Atelier</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
