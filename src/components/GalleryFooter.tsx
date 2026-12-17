"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";

export function GalleryFooter() {
  const pathname = usePathname();

  // Ultra-clean whisper-quiet colophon on the Homepage Atrium so it stays airy and uncrowded
  if (pathname === "/") {
    return (
      <footer className="border-t border-sumi/12 bg-canvas">
        <div className="mx-auto flex min-h-12 max-w-[1380px] flex-wrap items-center justify-between gap-2 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite sm:px-8 lg:px-12">
          <span>© 2026 {PORTFOLIO_META.name} · Jakarta ({PORTFOLIO_META.timezone})</span>
          <span className="hidden sm:inline">
            Click the artwork above to compose a new pigment study
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative overflow-hidden border-t border-sumi/15 bg-obsidian text-gesso">
      {/* Abstract mineral pigment edge rule */}
      <div aria-hidden="true" className="grid h-1.5 w-full grid-cols-12">
        <div className="col-span-5 bg-ultramarine" />
        <div className="col-span-4 bg-vermilion" />
        <div className="col-span-3 bg-ochre" />
      </div>

      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ochre">
              Colophon · Monograph Edition 2026
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,5.2vw,4.15rem)] font-extrabold leading-[0.95] tracking-tight text-gesso">
              RIKKARDO L{" "}
              <span className="font-serif font-normal italic text-vermilion">
                Tobing
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-gesso/70">
              {PORTFOLIO_META.poeticSubtitle} Crafting production web systems,
              high-traffic exhibition platforms, internal tools, and applied AI
              from Jakarta, Indonesia ({PORTFOLIO_META.timezone}).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/45">
                Rooms
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-gesso/80">
                <li>
                  <Link href="/" className="transition-colors hover:text-ochre">
                    Atrium
                  </Link>
                </li>
                <li>
                  <Link href="/works" className="transition-colors hover:text-ochre">
                    Works (23)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/practice"
                    className="transition-colors hover:text-ochre"
                  >
                    Practice
                  </Link>
                </li>
                <li>
                  <Link
                    href="/photography"
                    className="transition-colors hover:text-ochre"
                  >
                    Darkroom (09)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-ochre"
                  >
                    Studio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/45">
                Channels
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-gesso/80">
                <li>
                  <a
                    href={PORTFOLIO_META.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ochre"
                  >
                    LinkedIn <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ochre"
                  >
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ochre"
                  >
                    WhatsApp <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_META.resumeUrl}
                    download
                    className="inline-flex items-center gap-1 transition-colors hover:text-ochre"
                  >
                    Resume PDF <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/45">
                Coordinates
              </h3>
              <p className="mt-4 font-mono text-xs leading-relaxed text-gesso/70">
                South Jakarta
                <br />
                {PORTFOLIO_META.coordinates}
                <br />
                {PORTFOLIO_META.timezone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-gesso/12 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-gesso/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {PORTFOLIO_META.name}. All rights reserved.</span>
          <span>Built with Next.js · Abstract Monograph</span>
        </div>
      </div>
    </footer>
  );
}
