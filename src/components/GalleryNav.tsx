"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Works", href: "/works", count: "23" },
  { label: "Practice", href: "/practice", count: "04" },
  { label: "Darkroom", href: "/photography", count: "09" },
  { label: "Studio", href: "/contact" },
];

export function GalleryNav() {
  const pathname = usePathname();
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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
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
                {item.count && (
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

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-sumi/20 text-sumi transition-colors hover:border-sumi lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Full Drawer */}
      {open && (
        <div className="border-t border-sumi/12 bg-gesso px-5 py-6 lg:hidden">
          <nav className="flex flex-col divide-y divide-sumi/10">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-4"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-sumi">
                Atrium
              </span>
              <span className="font-mono text-xs text-graphite">00</span>
            </Link>
            {NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4"
              >
                <span className="font-display text-2xl font-bold tracking-tight text-sumi">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-vermilion">
                  {item.count ? item.count : `0${idx + 1}`}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 bg-sumi px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gesso"
            >
              Contact <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={PORTFOLIO_META.resumeUrl}
              download
              className="flex items-center justify-center border border-sumi/25 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-sumi"
            >
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
