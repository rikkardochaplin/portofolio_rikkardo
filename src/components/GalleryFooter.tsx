"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { PORTFOLIO_META, PROJECTS, VISUAL_STORIES } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function GalleryFooter() {
  return (
    <footer className="border-t border-sumi/15 bg-obsidian text-gesso">
      {/* Subtle 3-pigment architectural edge rule */}
      <div aria-hidden="true" className="grid h-1 w-full grid-cols-12">
        <div className="col-span-5 bg-ultramarine" />
        <div className="col-span-4 bg-vermilion" />
        <div className="col-span-3 bg-ochre" />
      </div>

      <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        {/* Unified Hiring & Contact Closing Band */}
        <div className="grid gap-10 border-b border-gesso/16 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
              Open for Full-Time Engineering Roles &amp; Freelance Work
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,3.1rem)] font-bold leading-[1.02] tracking-tight text-gesso">
              Let’s talk about a role or build.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-gesso/80">
              Based in {PORTFOLIO_META.location} ({PORTFOLIO_META.timezone}),
              responding within 24 hours.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <div className="flex w-full flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-gesso px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-sumi transition-colors hover:bg-ochre sm:flex-none"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-gesso/35 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-gesso transition-colors hover:border-ochre hover:text-ochre sm:flex-none"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
            <CopyEmailButton
              label={PORTFOLIO_META.email}
              className="min-h-[44px] font-mono text-xs text-gesso/85 hover:text-ochre lg:min-h-[36px]"
            />
          </div>
        </div>

        {/* Navigation & Colophon */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="font-display text-2xl font-extrabold tracking-tight text-gesso">
              RIKKARDO L{" "}
              <span className="font-serif font-normal italic text-vermilion">
                Tobing
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-gesso/75">
              {PORTFOLIO_META.role} · {PORTFOLIO_META.phone}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/70">
                Pages
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-gesso/90">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-[44px] items-center transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/works"
                    className="inline-flex min-h-[44px] items-center transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    Projects ({PROJECTS.length})
                  </Link>
                </li>
                <li>
                  <Link
                    href="/practice"
                    className="inline-flex min-h-[44px] items-center transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    Experience &amp; Skills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/photography"
                    className="inline-flex min-h-[44px] items-center transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    Photography ({String(VISUAL_STORIES.length).padStart(2, "0")})
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/70">
                Profiles
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-gesso/90">
                <li>
                  <a
                    href={PORTFOLIO_META.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ochre lg:min-h-[32px]"
                  >
                    WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-gesso/70">
                Location
              </h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-gesso/80">
                Jakarta, Indonesia
                <br />
                {PORTFOLIO_META.timezone}
                <br />
                {PORTFOLIO_META.coordinates}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-gesso/16 pt-6 font-mono text-[11px] text-gesso/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {PORTFOLIO_META.name}. All rights reserved.</span>
          <span>Next.js · Editorial Monograph</span>
        </div>
      </div>
    </footer>
  );
}
