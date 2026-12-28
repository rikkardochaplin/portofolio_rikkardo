"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import {
  PORTFOLIO_META,
  PORTFOLIO_STATS,
  PROJECTS,
} from "@/data/portfolio";
import { AbstractCanvas } from "@/components/AbstractCanvas";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AtriumFoyer() {
  const reduced = useReducedMotion();
  const dur = (d: number) => (reduced ? 0 : d);
  const del = (d: number) => (reduced ? 0 : d);

  return (
    <section
      aria-label="Profile Overview"
      className="border-b border-sumi/14 bg-canvas"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 pt-5 pb-10 sm:px-8 lg:px-8 lg:pt-7 lg:pb-12 xl:px-12">
        {/* Quiet Top Status Rule */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-sumi/14 pb-3 font-mono text-[10px] uppercase tracking-[0.13em] text-graphite sm:text-[11px]">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-verdigris"
            />
            <span className="font-medium text-sumi">
              {PORTFOLIO_META.availability}
            </span>
          </div>
          <span className="shrink-0">
            {PORTFOLIO_META.location} · {PORTFOLIO_META.timezone}
          </span>
        </div>

        {/* Main Hero Composition — Fits cleanly from 320px to 1440px+ */}
        <div className="grid gap-8 py-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-9 xl:gap-12">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ultramarine">
              {PORTFOLIO_META.role}
            </p>

            {/* Iconic Monograph Display Mark — fluid scale prevents right-edge clipping at 320px */}
            <h1 className="mt-3 font-display text-[clamp(1.65rem,8.4vw,3.85rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-sumi sm:text-[clamp(2.4rem,4.6vw,4.1rem)]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: dur(0.65),
                    delay: del(0.06),
                    ease: EASE_EDITORIAL,
                  }}
                  className="block"
                >
                  RIKKARDO
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: dur(0.7),
                    delay: del(0.14),
                    ease: EASE_EDITORIAL,
                  }}
                  className="flex items-baseline gap-2.5 sm:gap-3"
                >
                  <span className="font-serif text-[0.78em] font-normal italic text-sumi/80">
                    L
                  </span>
                  <span className="font-serif text-[1.26em] font-normal italic tracking-[-0.02em] text-vermilion">
                    Tobing
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Concise, Concrete Summary */}
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-sumi sm:text-base">
              Building production Next.js SaaS products, maintaining 8+ B2B
              exhibition portals serving 500K+ annual visitors at 99.9% uptime,
              and shipping internal ops tools and applied AI systems.
            </p>

            {/* Unboxed Typographic Metadata Ledger */}
            <dl className="mt-5 space-y-2.5 border-t border-sumi/14 pt-4 text-sm">
              <div className="grid gap-0.5 sm:grid-cols-12 sm:gap-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite sm:col-span-3 sm:pt-0.5">
                  Currently
                </dt>
                <dd className="font-medium text-sumi sm:col-span-9">
                  Data &amp; Tech Support at Informa Markets Asia · Web
                  Developer at PT Pamerindo Indonesia
                </dd>
              </div>
              <div className="grid gap-0.5 sm:grid-cols-12 sm:gap-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite sm:col-span-3 sm:pt-0.5">
                  Core Stack
                </dt>
                <dd className="text-graphite sm:col-span-9">
                  {PORTFOLIO_META.coreStackSummary.join(" · ")}
                </dd>
              </div>
              <div className="grid gap-0.5 sm:grid-cols-12 sm:gap-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite sm:col-span-3 sm:pt-0.5">
                  Education
                </dt>
                <dd className="text-graphite sm:col-span-9">
                  B.Comp.Eng, Universitas Gunadarma (GPA 3.78/4.00 · Full
                  Scholarship)
                </dd>
              </div>
            </dl>

            {/* Two Focused Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/works"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap bg-sumi px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.13em] text-gesso transition-colors hover:bg-ultramarine"
              >
                <span>View All Projects ({PROJECTS.length})</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap border border-sumi/30 bg-gesso px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.13em] text-sumi transition-colors hover:border-sumi hover:bg-sumi hover:text-gesso"
              >
                <FileDown className="h-3.5 w-3.5 shrink-0" />
                <span>Download Resume PDF</span>
              </a>
            </div>

            {/* Direct Contact & Profile Links (44px touch targets on mobile & tablet) */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-0.5 font-mono text-xs text-graphite">
              <CopyEmailButton
                label={PORTFOLIO_META.email}
                className="min-h-[44px] break-all text-sumi hover:text-ultramarine lg:min-h-[36px]"
              />
              <a
                href={PORTFOLIO_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-sumi lg:min-h-[36px]"
              >
                LinkedIn ↗
              </a>
              <a
                href={PORTFOLIO_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-sumi lg:min-h-[36px]"
              >
                GitHub ↗
              </a>
              <a
                href={PORTFOLIO_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-sumi lg:min-h-[36px]"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>

          {/* Right Column: Clean Museum-Framed Interactive Kinetic Artwork */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-[520px] lg:mr-0 lg:ml-auto">
              <div className="relative aspect-[16/11] w-full">
                <AbstractCanvas
                  className="h-full w-full"
                  initialSeed={14}
                  showControls
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-graphite">
                <span>Click canvas for a new pigment study</span>
                <a
                  href="#selected-works"
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap font-medium text-sumi underline decoration-sumi/35 underline-offset-4 hover:text-ultramarine lg:min-h-[36px]"
                >
                  Jump to projects ↓
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated 4-Column Typographic Impact Bar — 2×2 on mobile & tablet (768px), 4-col on desktop (1024px+) */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-sumi/14 pt-6 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-sumi/14">
          {PORTFOLIO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx === 0 ? "lg:pr-6" : "lg:px-6"}
            >
              <dd className="font-display text-2xl font-extrabold tracking-tight text-sumi sm:text-[28px]">
                {stat.value}
              </dd>
              <dt className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-sumi">
                {stat.label}
              </dt>
              <p className="mt-0.5 text-xs text-graphite">{stat.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
