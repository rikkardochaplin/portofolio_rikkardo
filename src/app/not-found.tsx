import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { AbstractCanvas } from "@/components/AbstractCanvas";

export default function NotFound() {
  return (
    <main className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              Error 404 · Page Not Found
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,6vw,3.75rem)] font-bold leading-[0.98] tracking-tight text-sumi">
              This route doesn’t exist.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-graphite">
              The page or project link you requested could not be found. Return
              to the overview or browse all {PROJECTS.length} shipped projects.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center gap-2 bg-sumi px-5 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-gesso transition-colors hover:bg-ultramarine"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return Home</span>
              </Link>
              <Link
                href="/works"
                className="inline-flex min-h-[44px] items-center gap-2 border border-sumi/25 bg-gesso px-5 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-sumi transition-colors hover:border-sumi"
              >
                <span>Browse {PROJECTS.length} Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="aspect-[4/3] w-full">
              <AbstractCanvas className="h-full w-full" initialSeed={44} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
