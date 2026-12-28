"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { VISUAL_STORIES, type StoryFilterCategory } from "@/data/portfolio";

const FILTERS: { id: "all" | StoryFilterCategory; label: string }[] = [
  { id: "all", label: "All Plates (09)" },
  { id: "street", label: "Street" },
  { id: "golden-hour", label: "Golden Hour" },
  { id: "architecture", label: "Architecture" },
  { id: "minimalist", label: "Minimalist" },
];

export function DarkroomGallery() {
  const [filter, setFilter] = useState<"all" | StoryFilterCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleStories =
    filter === "all"
      ? VISUAL_STORIES
      : VISUAL_STORIES.filter((s) => s.filterCat === filter);

  const activePhoto =
    lightboxIdx !== null ? VISUAL_STORIES[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((curr) =>
          curr === null ? null : (curr + 1) % VISUAL_STORIES.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((curr) =>
          curr === null
            ? null
            : (curr - 1 + VISUAL_STORIES.length) % VISUAL_STORIES.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx]);

  const showPrev = () =>
    setLightboxIdx((curr) =>
      curr === null
        ? null
        : (curr - 1 + VISUAL_STORIES.length) % VISUAL_STORIES.length
    );

  const showNext = () =>
    setLightboxIdx((curr) =>
      curr === null ? null : (curr + 1) % VISUAL_STORIES.length
    );

  return (
    <section className="bg-obsidian py-12 text-gesso lg:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-8 xl:px-12">
        {/* Filter Toolbar */}
        <div className="flex flex-col gap-5 border-b border-gesso/14 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter visual stories"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[44px] border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer lg:min-h-[40px] ${
                    active
                      ? "border-ochre bg-ochre font-semibold text-sumi"
                      : "border-gesso/22 bg-obsidian-soft text-gesso/85 hover:border-gesso/60"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.12em] text-gesso/75">
            Showing {visibleStories.length} of {VISUAL_STORIES.length} plates
          </span>
        </div>

        {/* Salon Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story, idx) => {
            const globalIndex = VISUAL_STORIES.findIndex(
              (s) => s.id === story.id
            );
            return (
              <article
                key={story.id}
                className="group flex min-w-0 flex-col border border-gesso/14 bg-obsidian-soft p-3.5 transition-colors hover:border-ochre/65"
              >
                <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-gesso/70">
                  <span>{story.plateNumber}</span>
                  <span>{story.date}</span>
                </div>

                <div className="relative aspect-[4/5] overflow-hidden bg-sumi">
                  <Image
                    src={story.webp}
                    alt={story.title}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(globalIndex)}
                    aria-label={`Quick preview ${story.title}`}
                    className="absolute right-3 bottom-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-gesso/35 bg-obsidian/90 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gesso backdrop-blur-sm transition-colors hover:border-ochre hover:bg-ochre hover:text-sumi cursor-pointer lg:min-h-[36px]"
                  >
                    <Expand className="h-3.5 w-3.5 shrink-0" />
                    <span>Inspect</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between pt-5 pb-1">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-ochre">
                      {story.tag} · {story.location}
                    </div>
                    <h2 className="mt-2 font-serif text-2xl italic leading-snug text-gesso">
                      <Link
                        href={`/photography/${story.id}`}
                        className="transition-colors hover:text-ochre"
                      >
                        {story.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-gesso/75">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-gesso/14 pt-3">
                    <Link
                      href={`/photography/${story.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gesso transition-colors hover:text-ochre lg:min-h-[36px]"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(globalIndex)}
                      className="inline-flex min-h-[44px] items-center px-2 font-mono text-xs uppercase tracking-[0.12em] text-gesso/80 hover:text-ochre cursor-pointer lg:min-h-[36px]"
                    >
                      Lightbox
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Keyboard-Accessible & Mobile-Safe Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-3 backdrop-blur-md sm:p-6"
        >
          <div className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden border border-gesso/22 bg-obsidian-soft">
            {/* Header — shrink-0 44x44px close button prevents squishing on 320px */}
            <div className="flex items-start justify-between gap-3 border-b border-gesso/14 px-4 py-3.5 sm:items-center sm:px-5 sm:py-4">
              <div className="min-w-0">
                <span className="block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-ochre">
                  {activePhoto.plateNumber} · {activePhoto.location}
                </span>
                <h3 className="mt-0.5 font-serif text-xl italic leading-snug text-gesso sm:text-2xl">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gesso/30 text-gesso transition-colors hover:border-ochre hover:text-ochre cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage — Side arrows on sm+; bottom controls on narrow mobile so image is never obstructed */}
            <div className="relative flex min-h-[42vh] flex-1 items-center justify-center bg-sumi p-3 sm:min-h-[55vh] sm:px-16 sm:py-4">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous plate"
                className="absolute left-3 z-10 hidden h-11 w-11 items-center justify-center border border-gesso/30 bg-obsidian/85 text-gesso hover:border-ochre hover:text-ochre cursor-pointer sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-[46vh] w-full sm:h-[58vh]">
                <Image
                  src={activePhoto.webp}
                  alt={activePhoto.title}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next plate"
                className="absolute right-3 z-10 hidden h-11 w-11 items-center justify-center border border-gesso/30 bg-obsidian/85 text-gesso hover:border-ochre hover:text-ochre cursor-pointer sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gesso/14 px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous plate"
                  className="inline-flex h-11 w-11 items-center justify-center border border-gesso/30 bg-obsidian text-gesso hover:border-ochre hover:text-ochre cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next plate"
                  className="inline-flex h-11 w-11 items-center justify-center border border-gesso/30 bg-obsidian text-gesso hover:border-ochre hover:text-ochre cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <span className="hidden font-mono text-xs uppercase tracking-[0.12em] text-gesso/75 sm:inline">
                {activePhoto.mood} · {activePhoto.date}
              </span>

              <Link
                href={`/photography/${activePhoto.id}`}
                onClick={() => setLightboxIdx(null)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-ochre px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sumi transition-colors hover:bg-gesso"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
