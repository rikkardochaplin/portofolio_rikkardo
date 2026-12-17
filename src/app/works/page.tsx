import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WorksCatalogue } from "@/components/WorksCatalogue";

export const metadata: Metadata = {
  title: "Works Catalogue (01—23)",
  description:
    "Browse all 23 catalogued full-stack SaaS, enterprise exhibition portals, internal tools, IoT hubs, and applied AI systems engineered by Rikkardo L. Tobing.",
};

export default function WorksPage() {
  return (
    <main>
      <header className="relative overflow-hidden border-b border-sumi/14 bg-obsidian py-16 text-gesso lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-ultramarine/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full border border-vermilion/35"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gesso/65 transition-colors hover:text-ochre"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Overview</span>
          </Link>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ochre">
                Complete Index · Works 01 through 23
              </span>
              <h1 className="mt-4 font-display text-[clamp(1.8rem,4.7vw,4.45rem)] font-extrabold leading-[0.92] tracking-tight text-gesso">
                CATALOGUE{" "}
                <span className="font-serif font-normal italic text-vermilion">
                  raisonné.
                </span>
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/70">
                Production SaaS products, enterprise trade exhibition portals,
                multi-gate QR tools, biometric &amp; IoT systems, ERP simulators,
                and applied AI prototypes.
              </p>
            </div>
          </div>
        </div>
      </header>

      <WorksCatalogue />
    </main>
  );
}
