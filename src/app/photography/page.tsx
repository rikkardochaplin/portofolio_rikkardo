import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DarkroomGallery } from "@/components/DarkroomGallery";

export const metadata: Metadata = {
  title: "The Darkroom — Jakarta Photography",
  description:
    "Urban photography and visual stories from around Jakarta by Rikkardo L. Tobing — street scenes, transit geometry, and golden hour plates.",
};

export default function PhotographyPage() {
  return (
    <main className="bg-obsidian text-gesso">
      <header className="relative overflow-hidden border-b border-gesso/14 py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-12 h-72 w-72 rounded-full bg-ochre/10 blur-3xl"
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
                Darkroom Archive · Plates I through IX
              </span>
              <h1 className="mt-4 font-display text-[clamp(1.95rem,5.6vw,4.75rem)] font-extrabold leading-[0.92] tracking-tight text-gesso">
                JAKARTA{" "}
                <span className="font-serif font-normal italic text-ochre">
                  field notes.
                </span>
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/70">
                Street scenes, commuter transit symmetry, exhibition dusk, and
                golden hour studies photographed across Jakarta.
              </p>
            </div>
          </div>
        </div>
      </header>

      <DarkroomGallery />
    </main>
  );
}
