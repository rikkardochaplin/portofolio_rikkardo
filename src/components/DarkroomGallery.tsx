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

  return (
    <section className="bg-obsidian py-14 text-gesso lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Filter Toolbar */}
        <div className="flex flex-col gap-5 border-b border-gesso/14 pb-8 sm:flex-row sm:items-center sm:justify-between">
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
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "border-ochre bg-ochre text-sumi"
                      : "border-gesso/20 bg-obsidian-soft text-gesso/80 hover:border-gesso/60"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gesso/50">
            Showing {visibleStories.length} of {VISUAL_STORIES.length} plates
          </span>
        </div>

        {/* Salon Masonry-like Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story) => {
            const globalIndex = VISUAL_STORIES.findIndex(
              (s) => s.id === story.id
            );
            return (
              <article
                key={story.id}
                className="group flex flex-col border border-gesso/14 bg-obsidian-soft p-3.5 transition-colors hover:border-ochre/65"
              >
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-gesso/50">
                  <span>{story.plateNumber}</span>
                  <span>{story.date}</span>
                </div>

                <div className="relative aspect-[4/5] overflow-hidden bg-sumi">
                  <Image
                    src={story.webp}
                    alt={story.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(globalIndex)}
                    aria-label={`Quick preview ${story.title}`}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-gesso/30 bg-obsidian/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gesso opacity-90 backdrop-blur-sm transition-colors hover:border-ochre hover:bg-ochre hover:text-sumi cursor-pointer"
                  >
                    <Expand className="h-3 w-3" />
                    <span>Inspect</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between pt-5 pb-1">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ochre">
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
                    <p className="mt-2 text-xs leading-relaxed text-gesso/65">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gesso/12 pt-4">
                    <Link
                      href={`/photography/${story.id}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-gesso transition-colors hover:text-ochre"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(globalIndex)}
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-gesso/55 hover:text-gesso cursor-pointer"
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

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-gesso/20 bg-obsidian-soft">
            <div className="flex items-center justify-between border-b border-gesso/14 px-5 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ochre">
                  {activePhoto.plateNumber} · {activePhoto.location}
                </span>
                <h3 className="font-serif text-2xl italic text-gesso">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-gesso/25 text-gesso hover:border-ochre hover:text-ochre cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-[55vh] flex-1 items-center justify-center bg-sumi p-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((curr) =>
                    curr === null
                      ? null
                      : (curr - 1 + VISUAL_STORIES.length) %
                        VISUAL_STORIES.length
                  )
                }
                aria-label="Previous plate"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-gesso/25 bg-obsidian/80 text-gesso hover:border-ochre hover:text-ochre cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-[58vh] w-full">
                <Image
                  src={activePhoto.webp}
                  alt={activePhoto.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((curr) =>
                    curr === null ? null : (curr + 1) % VISUAL_STORIES.length
                  )
                }
                aria-label="Next plate"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-gesso/25 bg-obsidian/80 text-gesso hover:border-ochre hover:text-ochre cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gesso/14 px-5 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gesso/60">
                {activePhoto.mood} · {activePhoto.date}
              </span>
              <Link
                href={`/photography/${activePhoto.id}`}
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-2 bg-ochre px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sumi hover:bg-gesso"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
