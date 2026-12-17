"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";
import { AbstractCanvas } from "@/components/AbstractCanvas";
import { KineticBackdrop } from "@/components/KineticBackdrop";

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ExhibitionPortal {
  num: string;
  title: string;
  count: string;
  subtitle: string;
  href: string;
  spanClass: string;
  shapeClass: string;
  restTransform: string;
  surfaceClass: string;
  hoverFillClass: string;
  titleClass: string;
  subClass: string;
  dotClass: string;
  ornament: "circle" | "arch" | "moon" | "diamond";
}

const EXHIBITION_ROOMS: ExhibitionPortal[] = [
  {
    num: "01",
    title: "Works",
    count: "23",
    subtitle: "SaaS, portals, AI & IoT archive",
    href: "/works",
    spanClass: "lg:col-span-4",
    shapeClass: "rounded-tl-[30px] rounded-br-[30px] rounded-tr-sm rounded-bl-sm",
    restTransform: "lg:-rotate-[0.8deg] lg:-translate-y-1",
    surfaceClass: "border-sumi/18 bg-gesso text-sumi hover:border-ultramarine",
    hoverFillClass: "bg-ultramarine",
    titleClass: "text-sumi group-hover:text-gesso",
    subClass: "text-graphite group-hover:text-gesso/80",
    dotClass: "bg-ultramarine group-hover:bg-ochre",
    ornament: "circle",
  },
  {
    num: "02",
    title: "Practice",
    count: "04",
    subtitle: "Mediums, stack & curriculum",
    href: "/practice",
    spanClass: "lg:col-span-3",
    shapeClass: "rounded-tr-[32px] rounded-bl-[32px] rounded-tl-sm rounded-br-sm",
    restTransform: "lg:rotate-[1.1deg] lg:translate-y-2",
    surfaceClass: "border-sumi/18 bg-linen/75 text-sumi hover:border-vermilion",
    hoverFillClass: "bg-vermilion",
    titleClass: "text-sumi group-hover:text-gesso",
    subClass: "text-graphite group-hover:text-gesso/85",
    dotClass: "bg-vermilion group-hover:bg-gesso",
    ornament: "diamond",
  },
  {
    num: "03",
    title: "Darkroom",
    count: "09",
    subtitle: "Jakarta visual stories & light",
    href: "/photography",
    spanClass: "lg:col-span-3",
    shapeClass: "rounded-t-[34px] rounded-b-md",
    restTransform: "lg:-rotate-[1deg] lg:-translate-y-1.5",
    surfaceClass: "border-obsidian bg-obsidian text-gesso hover:border-ochre",
    hoverFillClass: "bg-ochre",
    titleClass: "text-gesso group-hover:text-sumi",
    subClass: "text-gesso/65 group-hover:text-sumi/80",
    dotClass: "bg-ochre group-hover:bg-sumi",
    ornament: "moon",
  },
  {
    num: "04",
    title: "Studio",
    count: "Open",
    subtitle: "Commissions & roles",
    href: "/contact",
    spanClass: "lg:col-span-2",
    shapeClass: "rounded-[32px]",
    restTransform: "lg:rotate-[1.4deg] lg:translate-y-1",
    surfaceClass: "border-sumi/22 bg-gesso text-sumi hover:border-sumi",
    hoverFillClass: "bg-sumi",
    titleClass: "text-sumi group-hover:text-gesso",
    subClass: "text-graphite group-hover:text-gesso/75",
    dotClass: "bg-verdigris group-hover:bg-ochre",
    ornament: "arch",
  },
];

export function AtriumFoyer() {
  const reduced = useReducedMotion();

  const dur = (d: number) => (reduced ? 0 : d);
  const del = (d: number) => (reduced ? 0 : d);

  return (
    <main className="relative flex min-h-[calc(100svh-112px)] flex-col justify-between overflow-hidden bg-canvas">
      {/* Ambient Calder/Miró Kinetic Background */}
      <KineticBackdrop />

      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 pt-6 pb-10 sm:px-8 lg:px-12 lg:pt-8 lg:pb-11">
        {/* Whisper-quiet Archival Top Rule with Self-Drawing Hairline */}
        <div className="relative pb-3.5">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.55), ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite"
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-verdigris opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-verdigris" />
              </span>
              <span className="font-medium text-sumi">
                {PORTFOLIO_META.availability}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span>Monograph · 2026</span>
              <span className="text-sumi/30">/</span>
              <span>{PORTFOLIO_META.coordinates}</span>
            </div>
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: dur(0.85), ease: EASE_EDITORIAL }}
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-sumi/14"
          />
        </div>

        {/* Centerpiece: Choreographed Abstract Foyer Sculpture */}
        <div className="my-auto grid gap-10 py-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-7">
          {/* Left Typographic Sculpture */}
          <div className="min-w-0 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.55), delay: del(0.08), ease: EASE_EDITORIAL }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-ultramarine"
            >
              Full-Stack Web · Systems · Applied AI
            </motion.p>

            {/* Masked Editorial Display Reveal */}
            <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,4.25rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-sumi">
              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: dur(0.75), delay: del(0.14), ease: EASE_EDITORIAL }}
                  className="block"
                >
                  RIKKARDO
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden py-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: dur(0.8), delay: del(0.24), ease: EASE_EDITORIAL }}
                  className="flex items-baseline gap-3"
                >
                  <span className="font-serif text-[0.78em] font-normal italic text-sumi/75">
                    L
                  </span>
                  <span className="font-serif text-[1.3em] font-normal italic tracking-[-0.02em] text-vermilion">
                    Tobing
                  </span>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    animate={
                      reduced
                        ? { scale: 1 }
                        : { scale: [1, 1.22, 1], y: [0, -3, 0] }
                    }
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                          }
                    }
                    className="inline-block h-3.5 w-3.5 rounded-full bg-ultramarine sm:h-4 sm:w-4"
                  />
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.65), delay: del(0.34), ease: EASE_EDITORIAL }}
              className="mt-5 font-serif text-2xl italic leading-snug text-sumi sm:text-[28px]"
            >
              {PORTFOLIO_META.poeticSubtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.65), delay: del(0.42), ease: EASE_EDITORIAL }}
              className="mt-3 max-w-md text-sm leading-relaxed text-graphite"
            >
              Shaping resilient web products, enterprise exhibition systems, and
              applied AI from Jakarta — step into any gallery room below to
              explore the work.
            </motion.p>

            {/* Focused Primary Doorways */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.65), delay: del(0.5), ease: EASE_EDITORIAL }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/works"
                className="group inline-flex items-center gap-2 border border-sumi bg-sumi px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-gesso transition-all duration-300 hover:-translate-y-0.5 hover:border-ultramarine hover:bg-ultramarine hover:shadow-[4px_4px_0_0_#141210]"
              >
                <span>Enter Works (23)</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border border-sumi/30 bg-gesso px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-sumi transition-all duration-300 hover:-translate-y-0.5 hover:border-sumi hover:bg-sumi hover:text-gesso"
              >
                <span>Commission / Hire</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Quiet Utility Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: dur(0.6), delay: del(0.62) }}
              className="mt-6 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite"
            >
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 transition-colors hover:text-vermilion"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
              <a
                href={PORTFOLIO_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sumi"
              >
                GitHub ↗
              </a>
              <a
                href={PORTFOLIO_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sumi"
              >
                LinkedIn ↗
              </a>
            </motion.div>
          </div>

          {/* Right: Living Kinetic Abstract Pigment Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: dur(0.9), delay: del(0.22), ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-[540px] lg:mr-0 lg:ml-auto lg:max-w-[560px]">
              <div className="relative aspect-[5/4] w-[calc(100%-10px)] shadow-[10px_10px_0_0_#141210] transition-shadow duration-500 hover:shadow-[14px_14px_0_0_#1B3BFA] sm:w-full sm:shadow-[12px_12px_0_0_#141210]">
                <AbstractCanvas
                  className="h-full w-full"
                  initialSeed={14}
                  showControls
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sculptural Asymmetric Exhibition Portals (Organic Gallery Constellation) */}
        <nav aria-label="Exhibition Rooms" className="relative pt-4 pb-2">
          {/* Delicate Miró/Calder calligraphic connecting thread behind the 4 rooms */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-28 w-full -translate-y-1/2 lg:block"
          >
            <motion.path
              d="M 20 68 C 220 12, 370 112, 580 54 C 780 0, 960 105, 1180 48"
              stroke="#141210"
              strokeOpacity="0.18"
              strokeWidth="1.25"
              strokeDasharray="4 6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: dur(1.4), delay: del(0.4), ease: EASE_EDITORIAL }}
            />
          </svg>

          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-5">
            {EXHIBITION_ROOMS.map((room, idx) => (
              <motion.div
                key={room.href}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: dur(0.7),
                  delay: del(0.46 + idx * 0.09),
                  ease: EASE_EDITORIAL,
                }}
                className={room.spanClass}
              >
                <Link
                  href={room.href}
                  className={`group relative block overflow-hidden border px-5 py-4.5 shadow-[0_12px_28px_-20px_rgba(20,18,16,0.45)] transition-all duration-500 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#141210] ${room.shapeClass} ${room.restTransform} ${room.surfaceClass}`}
                >
                  {/* Sliding Mineral Pigment Flood Layer on Hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${room.hoverFillClass}`}
                  />

                  {/* Subtle Geometric Abstract Watermark Inside Each Plinth */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -bottom-4 opacity-[0.09] transition-transform duration-500 group-hover:scale-125 group-hover:opacity-20"
                  >
                    {room.ornament === "circle" && (
                      <span className="block h-20 w-20 rounded-full border-[10px] border-current" />
                    )}
                    {room.ornament === "diamond" && (
                      <span className="block h-16 w-16 rotate-45 border-[6px] border-current" />
                    )}
                    {room.ornament === "moon" && (
                      <span className="block h-20 w-20 rounded-full bg-ochre" />
                    )}
                    {room.ornament === "arch" && (
                      <span className="block h-16 w-16 rounded-t-full border-[6px] border-current" />
                    )}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className={`inline-flex items-center gap-2 transition-colors duration-300 ${room.subClass}`}>
                        <span
                          className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${room.dotClass}`}
                        />
                        {room.num}
                      </span>
                      <span className={`transition-colors duration-300 ${room.subClass}`}>
                        {room.count}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span
                        className={`font-display text-xl font-bold tracking-tight transition-colors duration-300 ${room.titleClass}`}
                      >
                        {room.title}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${room.titleClass}`}
                      />
                    </div>

                    <p className={`mt-1 text-xs transition-colors duration-300 ${room.subClass}`}>
                      {room.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
