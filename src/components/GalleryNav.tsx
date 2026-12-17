"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";

const EASE_GALLERY: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NAV_ITEMS = [
  { label: "Works", href: "/works", count: "23", dot: "bg-ultramarine" },
  { label: "Practice", href: "/practice", count: "04", dot: "bg-vermilion" },
  { label: "Darkroom", href: "/photography", count: "09", dot: "bg-ochre" },
  { label: "Studio", href: "/contact", count: "Open", dot: "bg-verdigris" },
];

export function GalleryNav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [jktTime, setJktTime] = useState<string>("");

  useEffect(() => {
    const formatJakarta = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setJktTime(formatted);
      } catch {
        setJktTime("UTC+7");
      }
    };
    formatJakarta();
    const timer = setInterval(formatJakarta, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const mobileLinks = [
    { label: "Atrium", href: "/", count: "00", dot: "bg-sumi" },
    ...NAV_ITEMS,
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sumi/12 bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Monogram Stamp */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Rikkardo L Tobing — Atrium Home"
        >
          <span className="relative flex h-9 w-11 items-center justify-center border border-sumi bg-sumi font-display text-[11px] font-extrabold tracking-tight text-gesso transition-colors group-hover:border-ultramarine group-hover:bg-ultramarine">
            {PORTFOLIO_META.monogram}
            <span
              aria-hidden="true"
              className="absolute -right-1 -bottom-1 h-2 w-2 bg-vermilion"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-sumi">
              Rikkardo L Tobing
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              Atelier · JKT {jktTime || "UTC+7"}
            </span>
          </div>
        </Link>

        {/* Desktop Exhibition Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative inline-flex items-baseline gap-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "font-semibold text-ultramarine"
                    : "text-sumi/75 hover:text-sumi"
                }`}
              >
                <span>{item.label}</span>
                {item.count !== "Open" && (
                  <sup className="font-medium text-[9px] text-vermilion">
                    {item.count}
                  </sup>
                )}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-[1.5px] bg-ultramarine transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PORTFOLIO_META.resumeUrl}
            download
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite transition-colors hover:text-sumi"
          >
            CV PDF
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border border-sumi bg-sumi px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-gesso transition-all hover:border-ultramarine hover:bg-ultramarine"
          >
            <span>Commission / Hire</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Morphing Kinetic Mobile Menu Button */}
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileTap={reduced ? undefined : { scale: 0.92 }}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className={`relative inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300 cursor-pointer lg:hidden ${
            open
              ? "border-sumi bg-sumi text-gesso"
              : "border-sumi/25 bg-gesso/70 text-sumi hover:border-sumi"
          }`}
        >
          {/* Corner pigment dot that flips between ultramarine & vermilion */}
          <motion.span
            aria-hidden="true"
            animate={{
              scale: open ? 1 : 0.75,
              backgroundColor: open ? "#D9381E" : "#1B3BFA",
            }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="absolute -right-1 -bottom-1 h-2 w-2"
          />

          <div className="relative h-3.5 w-4">
            <motion.span
              animate={
                open
                  ? { y: 6, rotate: 45 }
                  : { y: 0, rotate: 0 }
              }
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE_GALLERY }}
              className="absolute top-0 left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
            />
            <motion.span
              animate={
                open
                  ? { opacity: 0, x: 6, scaleX: 0.2 }
                  : { opacity: 1, x: 0, scaleX: 1 }
              }
              transition={{ duration: reduced ? 0 : 0.22, ease: EASE_GALLERY }}
              className="absolute top-[6px] left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
            />
            <motion.span
              animate={
                open
                  ? { y: -6, rotate: -45 }
                  : { y: 0, rotate: 0 }
              }
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE_GALLERY }}
              className="absolute bottom-0 left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
            />
          </div>
        </motion.button>
      </div>

      </header>

      {/* Animated Kinetic Mobile Exhibition Drawer (Outside header to escape backdrop-filter containing block) */}
      <AnimatePresence>
        {open && (
          <>
            {/* Subtle Tap-Outside Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-obsidian/40 backdrop-blur-[3px] lg:hidden"
            />

            {/* Sculptural Gallery Drawer Panel */}
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -16, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: reduced ? 0 : 0.42, ease: EASE_GALLERY }}
              className="fixed inset-x-0 top-16 z-50 max-h-[calc(100svh-64px)] overflow-y-auto overflow-x-hidden border-t border-sumi/14 bg-gesso shadow-2xl lg:hidden"
            >
              {/* Self-drawing 3-pigment Bauhaus top accent stripe */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: reduced ? 0 : 0.55, ease: EASE_GALLERY }}
                className="grid h-1 w-full origin-left grid-cols-12"
              >
                <div className="col-span-5 bg-ultramarine" />
                <div className="col-span-4 bg-vermilion" />
                <div className="col-span-3 bg-ochre" />
              </motion.div>

              {/* Ambient Abstract Geometry Watermark */}
              <motion.svg
                aria-hidden="true"
                initial={{ opacity: 0, rotate: -18, scale: 0.85 }}
                animate={{ opacity: 0.14, rotate: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.65, ease: EASE_GALLERY }}
                viewBox="0 0 200 200"
                fill="none"
                className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48"
              >
                <circle cx="100" cy="100" r="82" stroke="#1B3BFA" strokeWidth="1.5" strokeDasharray="5 7" />
                <circle cx="158" cy="54" r="14" fill="#D9381E" />
                <path d="M40 140 Q100 70 164 130" stroke="#141210" strokeWidth="2" />
              </motion.svg>

              <div className="relative px-5 py-6 sm:px-8">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                  <span>Exhibition Directory</span>
                  <span>{PORTFOLIO_META.coordinates}</span>
                </div>

                <nav className="flex flex-col divide-y divide-sumi/10">
                  {mobileLinks.map((item, idx) => {
                    const active = isActive(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{
                          duration: reduced ? 0 : 0.36,
                          delay: reduced ? 0 : 0.05 + idx * 0.045,
                          ease: EASE_GALLERY,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between py-3.5 transition-transform active:translate-x-1"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150 ${item.dot}`}
                            />
                            <span
                              className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                                active
                                  ? "text-ultramarine"
                                  : "text-sumi group-hover:text-ultramarine"
                              }`}
                            >
                              {item.label}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-vermilion">
                            <span>{item.count}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-graphite transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sumi" />
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: reduced ? 0 : 0.36,
                    delay: reduced ? 0 : 0.28,
                    ease: EASE_GALLERY,
                  }}
                  className="mt-6 grid grid-cols-2 gap-3"
                >
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-1.5 bg-sumi px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gesso transition-colors active:bg-ultramarine"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={PORTFOLIO_META.resumeUrl}
                    download
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center border border-sumi/25 bg-canvas px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-sumi transition-colors active:border-sumi"
                  >
                    Download CV
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
