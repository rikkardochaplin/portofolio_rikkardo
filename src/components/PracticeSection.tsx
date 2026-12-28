"use client";

import { useState } from "react";
import { MEDIUMS, PHILOSOPHY, TECH_STACK } from "@/data/portfolio";

type PracticeTab = "all" | "stack" | "mediums" | "principles";

export function PracticeSection() {
  const [tab, setTab] = useState<PracticeTab>("all");

  const showStack = tab === "all" || tab === "stack";
  const showMediums = tab === "all" || tab === "mediums";
  const showPrinciples = tab === "all" || tab === "principles";

  return (
    <section
      id="practice"
      className="border-b border-sumi/12 bg-canvas py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-sumi/14 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ultramarine">
              02 / Skills &amp; Principles
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
              Technical Stack &amp; Scope
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical profile view"
            className="inline-flex flex-wrap border border-sumi/20 bg-gesso p-1"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "stack", label: "Tech Stack" },
                { id: "mediums", label: "Capabilities" },
                { id: "principles", label: "Principles" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`min-h-[44px] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer lg:min-h-[38px] ${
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

        {/* Full Technical Stack Specification Ledger */}
        {showStack && (
          <div className="mt-10">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
              Full Technical Inventory
            </h3>
            <dl className="mt-4 divide-y divide-sumi/12 border-y border-sumi/14">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-1.5 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <dt className="font-display text-sm font-bold text-sumi md:col-span-4">
                    {group.category}
                  </dt>
                  <dd className="text-sm leading-relaxed text-graphite md:col-span-8">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Four Core Engineering Capabilities */}
        {showMediums && (
          <div className="mt-12">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
              Core Areas of Ownership
            </h3>
            <div className="mt-5 grid gap-8 border-t border-sumi/14 pt-6 md:grid-cols-2">
              {MEDIUMS.map((m, i) => (
                <article key={m.id} className="border-b border-sumi/12 pb-6">
                  <span className="font-mono text-xs font-medium text-graphite">
                    0{i + 1} · {m.shortTitle}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-sumi">
                    {m.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-graphite">
                    {m.summary}
                  </p>
                  <p className="mt-3 font-mono text-xs text-sumi/85">
                    {m.items.join(" · ")}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Engineering Principles */}
        {showPrinciples && (
          <div className="mt-12">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
              Engineering Principles
            </h3>
            <div className="mt-4 divide-y divide-sumi/14 border-y border-sumi/14">
              {PHILOSOPHY.map((note) => (
                <div
                  key={note.number}
                  className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <span className="font-mono text-sm font-semibold text-vermilion md:col-span-1">
                    {note.number}
                  </span>
                  <h4 className="font-display text-lg font-bold tracking-tight text-sumi md:col-span-4">
                    {note.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-graphite md:col-span-7">
                    {note.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
