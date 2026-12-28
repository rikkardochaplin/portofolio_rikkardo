"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileDown } from "lucide-react";
import { PORTFOLIO_META, PROJECTS, VISUAL_STORIES } from "@/data/portfolio";

const EASE_GALLERY: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NAV_ITEMS = [
  {
    label: "Projects",
    mobileLabel: "Projects",
    href: "/works",
    count: String(PROJECTS.length),
    dot: "bg-ultramarine",
  },
  {
    label: "Experience",
    mobileLabel: "Experience & Skills",
    href: "/practice",
    count: "CV",
    dot: "bg-vermilion",
  },
  {
    label: "Photography",
    mobileLabel: "Photography",
    href: "/photography",
    count: String(VISUAL_STORIES.length).padStart(2, "0"),
    dot: "bg-ochre-ink",
  },
  {
    label: "Contact",
    mobileLabel: "Contact",
    href: "/contact",
    count: "Open",
    dot: "bg-verdigris",
  },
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
    {
      label: "Overview",
      mobileLabel: "Overview",
      href: "/",
      count: "Home",
      dot: "bg-sumi",
    },
    ...NAV_ITEMS,
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sumi/12 bg-canvas/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-8 lg:gap-4 lg:px-8 xl:px-12">
          {/* Monogram & Wordmark — shrink-safe on 320px and 1024px */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] min-w-0 items-center gap-2.5 py-1 sm:gap-3"
            aria-label="Rikkardo L Tobing — Home Overview"
          >
            <span className="flex h-9 w-10 shrink-0 items-center justify-center bg-sumi font-display text-[11px] font-extrabold tracking-tight text-gesso transition-colors group-hover:bg-ultramarine">
              {PORTFOLIO_META.monogram}
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-sm font-bold tracking-tight text-sumi">
                Rikkardo L Tobing
              </span>
              <span className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.11em] text-graphite">
                <span>Full-Stack</span>
                <span className="hidden min-[360px]:inline lg:hidden xl:inline">
                  {" "}
                  &amp; Systems
                </span>
                <span className="hidden sm:inline">
                  {" "}
                  · JKT {jktTime || "UTC+7"}
                </span>
              </span>
            </span>
          </Link>

          {/* Desktop Primary Navigation (zero collision at 1024px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.13em] transition-colors ${
                    active
                      ? "font-semibold text-ultramarine"
                      : "text-sumi/80 hover:text-sumi"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== "Open" && item.count !== "CV" && (
                    <sup className="font-medium text-[9px] text-vermilion">
                      {item.count}
                    </sup>
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1.5 left-0 h-[1.5px] bg-ultramarine transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions (single-line guaranteed at 1024px+) */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-5">
            <a
              href={PORTFOLIO_META.resumeUrl}
              download
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-sumi transition-colors hover:text-vermilion"
            >
              <FileDown className="h-3.5 w-3.5 shrink-0 text-vermilion" />
              <span>Resume PDF</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap bg-sumi px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] text-gesso transition-colors hover:bg-ultramarine xl:px-4"
            >
              <span>Hire / Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button (strict 44x44px shrink-0 touch target even at 320px) */}
          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-200 cursor-pointer lg:hidden ${
              open
                ? "border-sumi bg-sumi text-gesso"
                : "border-sumi/22 bg-gesso text-sumi hover:border-sumi"
            }`}
          >
            <div className="relative h-3.5 w-4">
              <motion.span
                animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: EASE_GALLERY }}
                className="absolute top-0 left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={
                  open
                    ? { opacity: 0, x: 6, scaleX: 0.2 }
                    : { opacity: 1, x: 0, scaleX: 1 }
                }
                transition={{ duration: reduced ? 0 : 0.2, ease: EASE_GALLERY }}
                className="absolute top-[6px] left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: EASE_GALLERY }}
                className="absolute bottom-0 left-0 block h-[1.75px] w-4 origin-center rounded-full bg-current"
              />
            </div>
          </motion.button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.24 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-obsidian/45 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: reduced ? 0 : 0.3, ease: EASE_GALLERY }}
              className="fixed inset-x-0 top-16 z-50 max-h-[calc(100svh-64px)] overflow-y-auto border-t border-sumi/14 bg-gesso shadow-xl lg:hidden"
            >
              <div className="px-4 py-6 sm:px-8">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                  <span>Navigation</span>
                  <span>Jakarta · {PORTFOLIO_META.timezone}</span>
                </div>

                <nav className="flex flex-col divide-y divide-sumi/10">
                  {mobileLinks.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex min-h-[52px] items-center justify-between gap-3 py-3"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`}
                          />
                          <span
                            className={`truncate font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                              active
                                ? "text-ultramarine"
                                : "text-sumi group-hover:text-ultramarine"
                            }`}
                          >
                            {item.mobileLabel}
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-graphite">
                          <span>{item.count}</span>
                          <ArrowUpRight className="h-4 w-4 text-graphite transition-colors group-hover:text-sumi" />
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap bg-sumi px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-gesso transition-colors active:bg-ultramarine"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                  <a
                    href={PORTFOLIO_META.resumeUrl}
                    download
                    onClick={() => setOpen(false)}
                    className="flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap border border-sumi/25 bg-canvas px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-sumi transition-colors active:border-sumi"
                  >
                    <FileDown className="h-3.5 w-3.5 shrink-0 text-vermilion" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
