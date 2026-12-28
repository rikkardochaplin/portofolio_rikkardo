import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LIVE_PROJECTS_COUNT, PROJECTS } from "@/data/portfolio";
import { WorksCatalogue } from "@/components/WorksCatalogue";

export const metadata: Metadata = {
  title: "Projects & Case Studies (01—23)",
  description:
    "Browse all 23 full-stack SaaS apps, enterprise exhibition portals, internal ops tools, IoT hubs, and applied AI systems built by Rikkardo L. Tobing — with clear roles, stack, and outcomes.",
};

export default function WorksPage() {
  const internalCount = PROJECTS.length - LIVE_PROJECTS_COUNT;

  return (
    <main>
      <header className="border-b border-sumi/14 bg-obsidian py-14 text-gesso lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gesso/80 transition-colors hover:text-ochre lg:min-h-[40px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Overview</span>
          </Link>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                Archive · {PROJECTS.length} Projects ({LIVE_PROJECTS_COUNT}{" "}
                Live · {internalCount} Internal &amp; Prototypes)
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[0.98] tracking-tight text-gesso">
                Projects &amp; Case Studies
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/80">
                Production SaaS platforms, B2B exhibition portals, internal
                operations tools, biometric &amp; IoT systems, ERP simulators,
                and applied AI builds — each with explicit ownership and results.
              </p>
            </div>
          </div>
        </div>
      </header>

      <WorksCatalogue />
    </main>
  );
}
