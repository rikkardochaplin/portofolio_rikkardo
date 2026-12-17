"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Search } from "lucide-react";
import {
  PROJECTS,
  type PigmentTone,
  type ProjectCategory,
} from "@/data/portfolio";

type WorksFilter = "all" | "featured" | ProjectCategory;

const CATEGORY_OPTIONS: { id: WorksFilter; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "featured", label: "Featured" },
  { id: "fullstack", label: "Full-Stack Apps" },
  { id: "web", label: "Web Portals" },
  { id: "enterprise", label: "Enterprise" },
  { id: "ai", label: "Applied AI" },
  { id: "iot", label: "IoT & Hardware" },
];

const PIGMENT_DOT: Record<PigmentTone, string> = {
  ultramarine: "bg-ultramarine",
  vermilion: "bg-vermilion",
  ochre: "bg-ochre",
  sumi: "bg-sumi",
};

const PIGMENT_TAG: Record<PigmentTone, string> = {
  ultramarine: "bg-ultramarine text-gesso",
  vermilion: "bg-vermilion text-gesso",
  ochre: "bg-ochre text-sumi",
  sumi: "bg-sumi text-gesso",
};

export function WorksCatalogue() {
  const [category, setCategory] = useState<WorksFilter>("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"gallery" | "index">("gallery");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchCat =
        category === "all"
          ? true
          : category === "featured"
          ? Boolean(project.featured)
          : project.categories.includes(category);
      const matchQuery =
        !q ||
        [
          project.title,
          project.badge,
          project.shortDesc,
          project.metaLine,
          ...project.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Controls Bar */}
        <div className="flex flex-col gap-5 border-b border-sumi/14 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_OPTIONS.map((opt) => {
              const count =
                opt.id === "all"
                  ? PROJECTS.length
                  : opt.id === "featured"
                  ? PROJECTS.filter((p) => p.featured).length
                  : PROJECTS.filter((p) =>
                      p.categories.includes(opt.id as ProjectCategory)
                    ).length;
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(opt.id)}
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "border-sumi bg-sumi text-gesso"
                      : "border-sumi/18 bg-gesso text-sumi hover:border-sumi"
                  }`}
                >
                  {opt.label}{" "}
                  <span className={active ? "text-ochre" : "text-graphite"}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:w-64 sm:flex-none">
              <span className="sr-only">Search catalogued works</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-graphite" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, stack..."
                className="w-full border border-sumi/20 bg-gesso py-2 pr-3.5 pl-9 font-mono text-xs text-sumi placeholder:text-graphite/60 focus:border-ultramarine focus:outline-none"
              />
            </label>

            <div className="inline-flex border border-sumi/20 bg-gesso p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-label="Gallery view"
                aria-pressed={viewMode === "gallery"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                  viewMode === "gallery"
                    ? "bg-sumi text-gesso"
                    : "text-graphite hover:text-sumi"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Plates</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-label="Archival index view"
                aria-pressed={viewMode === "index"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                  viewMode === "index"
                    ? "bg-sumi text-gesso"
                    : "text-graphite hover:text-sumi"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
          <span role="status" aria-live="polite">
            Showing {filtered.length} of {PROJECTS.length} catalogued works
          </span>
          {(category !== "all" || query.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
              className="text-vermilion underline underline-offset-4 hover:text-sumi cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-12 border border-sumi/15 bg-gesso p-12 text-center">
            <p className="font-serif text-3xl italic text-sumi">
              No catalogued works match that query.
            </p>
            <p className="mt-2 text-sm text-graphite">
              Try a broader term or switch back to all categories.
            </p>
          </div>
        ) : viewMode === "gallery" ? (
          /* Plates Gallery View */
          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden border border-sumi/15 bg-gesso transition-all duration-300 hover:-translate-y-1 hover:border-sumi hover:shadow-[8px_8px_0_0_#141210]"
              >
                <Link
                  href={`/works/${project.id}`}
                  className="relative aspect-[16/10] overflow-hidden bg-obsidian"
                >
                  <Image
                    src={project.webp}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${PIGMENT_TAG[project.pigment]}`}
                  >
                    CAT. {project.catalogueNumber}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      {project.badge}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-sumi">
                      <Link
                        href={`/works/${project.id}`}
                        className="transition-colors hover:text-ultramarine"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-graphite">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="border border-sumi/14 bg-canvas px-2 py-0.5 font-mono text-[10px] text-sumi/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-sumi/10 pt-4">
                      <Link
                        href={`/works/${project.id}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sumi hover:text-ultramarine"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite hover:text-vermilion"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite/55">
                          Private / Internal
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Archival Index Table View */
          <div className="mt-10 divide-y divide-sumi/14 border-y border-sumi/14 bg-gesso">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group grid gap-4 px-5 py-5 transition-colors hover:bg-canvas sm:px-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-3 lg:col-span-1">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 ${PIGMENT_DOT[project.pigment]}`}
                  />
                  <span className="font-mono text-xs text-graphite">
                    {project.catalogueNumber}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <Link
                    href={`/works/${project.id}`}
                    className="font-display text-lg font-bold tracking-tight text-sumi transition-colors group-hover:text-ultramarine"
                  >
                    {project.title}
                  </Link>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">
                    {project.badge}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 lg:col-span-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="border border-sumi/14 bg-canvas px-2 py-0.5 font-mono text-[10px] text-sumi/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-end gap-4 lg:col-span-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite hover:text-vermilion"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/works/${project.id}`}
                    className="inline-flex items-center gap-1.5 border border-sumi/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sumi transition-colors hover:border-sumi hover:bg-sumi hover:text-gesso"
                  >
                    <span>Study</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
