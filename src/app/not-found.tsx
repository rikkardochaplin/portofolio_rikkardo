import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AbstractCanvas } from "@/components/AbstractCanvas";

export default function NotFound() {
  return (
    <main className="bg-canvas py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
              Error 404 · Uncatalogued Room
            </span>
            <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,4.2rem)] font-extrabold leading-[0.92] tracking-tight text-sumi">
              OFF THE{" "}
              <span className="font-serif font-normal italic text-ultramarine">
                canvas.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-graphite">
              The exhibition plate or route you requested does not exist in this
              monograph. Return to the main gallery or browse all 23 catalogued
              works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-sumi px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gesso transition-colors hover:bg-ultramarine"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return Home</span>
              </Link>
              <Link
                href="/works"
                className="inline-flex items-center gap-2 border border-sumi/25 bg-gesso px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-sumi transition-colors hover:border-sumi"
              >
                <span>Browse 23 Works</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full shadow-[10px_10px_0_0_#D9381E]">
              <AbstractCanvas className="h-full w-full" initialSeed={44} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
