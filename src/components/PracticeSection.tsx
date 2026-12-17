"use client";

import { useState } from "react";
import { MEDIUMS, PHILOSOPHY, TECH_STACK, type PigmentTone } from "@/data/portfolio";

const PIGMENT_BAR: Record<PigmentTone, string> = {
  ultramarine: "bg-ultramarine",
  vermilion: "bg-vermilion",
  ochre: "bg-ochre",
  sumi: "bg-sumi",
};

const PIGMENT_TEXT: Record<PigmentTone, string> = {
  ultramarine: "text-ultramarine",
  vermilion: "text-vermilion",
  ochre: "text-ochre",
  sumi: "text-sumi",
};

type PracticeTab = "mediums" | "stack" | "principles";

export function PracticeSection() {
  const [tab, setTab] = useState<PracticeTab>("mediums");

  return (
    <section
      id="practice"
      className="relative border-b border-sumi/12 bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Room Header */}
        <div className="grid gap-8 border-b border-sumi/14 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
              <span className="inline-block h-2 w-6 bg-vermilion" />
              <span>Room II · Practice &amp; Mediums</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,4.4vw,3.5rem)] font-extrabold leading-[0.95] tracking-tight text-sumi">
              Crafted across{" "}
              <span className="font-serif font-normal italic text-ultramarine">
                four mediums.
              </span>
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end">
            <p className="max-w-md text-sm leading-relaxed text-graphite lg:text-right">
              Whether commissioning a standalone product or strengthening an
              engineering team, every build balances architectural clarity with
              production reliability.
            </p>
            {/* Exhibition Ledger Switcher */}
            <div
              role="tablist"
              aria-label="Practice view switcher"
              className="mt-6 inline-flex border border-sumi/20 bg-gesso p-1"
            >
              {(
                [
                  { id: "mediums", label: "01 Mediums" },
                  { id: "stack", label: "02 Tech Index" },
                  { id: "principles", label: "03 Ethos" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer sm:px-4 ${
                    tab === item.id
                      ? "bg-sumi text-gesso"
                      : "text-graphite hover:text-sumi"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 01: Four Artistic/Engineering Mediums */}
        {tab === "mediums" && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {MEDIUMS.map((m, idx) => (
              <article
                key={m.id}
                className={`group relative flex flex-col justify-between border border-sumi/14 bg-gesso p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sumi sm:p-9 ${
                  idx % 2 === 1 ? "md:translate-y-5" : ""
                }`}
              >
                {/* Top Pigment Accent Bar */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-1.5 w-24 transition-all duration-300 group-hover:w-full ${PIGMENT_BAR[m.pigment]}`}
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] ${PIGMENT_TEXT[m.pigment]}`}
                    >
                      {m.code}
                    </span>
                    <span className="font-serif text-4xl italic leading-none text-sumi/20 transition-colors group-hover:text-sumi/60">
                      {m.roman}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-sumi sm:text-[26px]">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">
                    {m.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-sumi/10 pt-5">
                  {m.items.map((skill) => (
                    <span
                      key={skill}
                      className="border border-sumi/15 bg-canvas px-2.5 py-1 font-mono text-[11px] text-sumi/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Panel 02: Full Technical Inventory */}
        {tab === "stack" && (
          <div className="mt-12 grid gap-px border border-sumi/14 bg-sumi/14 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div key={group.category} className="bg-gesso p-7 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ultramarine">
                  {group.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-sumi">
                  {group.category}
                </h3>
                <ul className="mt-5 space-y-2 border-t border-sumi/10 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-graphite"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-vermilion" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Panel 03: Engineering Philosophy */}
        {tab === "principles" && (
          <div className="mt-12 divide-y divide-sumi/14 border-y border-sumi/14">
            {PHILOSOPHY.map((note) => (
              <div
                key={note.number}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-serif text-4xl italic text-vermilion md:col-span-2">
                  {note.number}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight text-sumi md:col-span-4">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-graphite md:col-span-6">
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
