import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VISUAL_STORIES } from "@/data/portfolio";
import { DarkroomGallery } from "@/components/DarkroomGallery";

export const metadata: Metadata = {
  title: "Photography — Jakarta Field Notes",
  description:
    "Urban photography and visual stories from around Jakarta by Rikkardo L. Tobing — street scenes, transit geometry, and golden hour plates.",
};

export default function PhotographyPage() {
  return (
    <main className="bg-obsidian text-gesso">
      <header className="border-b border-gesso/14 py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-8 xl:px-12">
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
                Darkroom Archive · {String(VISUAL_STORIES.length).padStart(2, "0")}{" "}
                Visual Stories
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[0.98] tracking-tight text-gesso">
                Jakarta Field Notes
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/80">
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
