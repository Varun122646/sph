"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Destinations", href: "/#destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "The Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bone-50/85 shadow-[0_8px_30px_-15px_rgba(11,11,12,0.18)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="editorial-container flex h-[76px] items-center justify-between md:h-[88px]">
          <Logo variant="dark" />

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link font-medium ${isActive(l.href) ? "active" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#concierge"
              className="btn-primary hidden md:inline-flex"
              data-cursor="link"
            >
              Inquire
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white/70 text-ink backdrop-blur-md transition hover:bg-mustard hover:text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
        <div
          className={`h-px w-full bg-gradient-to-r from-transparent via-ink/10 to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[60] bg-ink/95 text-bone backdrop-blur-2xl lg:hidden"
          >
            <div className="editorial-container flex h-[76px] items-center justify-between">
              <Logo variant="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-bone-50 transition hover:bg-mustard hover:text-ink"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
              }}
              className="editorial-container mt-12 flex flex-col gap-1"
            >
              {links.map((l) => (
                <motion.div
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-end justify-between border-b border-white/10 py-6 font-display text-4xl text-bone-50 transition hover:text-mustard sm:text-5xl"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight
                      size={28}
                      className="opacity-50 transition group-hover:rotate-45 group-hover:opacity-100"
                    />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <Link
                  href="/#concierge"
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-mustard px-8 py-4 text-xs font-semibold uppercase tracking-widest2 text-ink"
                >
                  Inquire <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </motion.nav>
            <div className="editorial-container mt-16 grid grid-cols-2 gap-6 text-xs text-bone-200/60">
              <div>
                <p className="eyebrow mb-2 text-mustard-200">Atelier</p>
                <p>1, Rue de l&apos;Atelier<br />Paris · Kyoto · Cape Town</p>
              </div>
              <div>
                <p className="eyebrow mb-2 text-mustard-200">Contact</p>
                <p>concierge@sundaypure.com<br />+33 (0)1 87 24 10 00</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
