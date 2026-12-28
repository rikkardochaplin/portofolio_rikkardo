"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
} from "lucide-react";
import {
  LIVE_PROJECTS_COUNT,
  PROJECTS,
  getProjectRoleTitle,
  type ProjectCategory,
} from "@/data/portfolio";

type WorksFilter = "all" | "featured" | "live" | ProjectCategory;

const CATEGORY_OPTIONS: { id: WorksFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "Featured" },
  { id: "live", label: "Live Demos" },
  { id: "fullstack", label: "Full-Stack Apps" },
  { id: "web", label: "Web Portals" },
  { id: "enterprise", label: "Enterprise" },
  { id: "ai", label: "Applied AI" },
  { id: "iot", label: "IoT & Hardware" },
];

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
          : category === "live"
          ? Boolean(project.liveUrl)
          : project.categories.includes(category);
      const matchQuery =
        !q ||
        [
          project.title,
          project.badge,
          project.shortDesc,
          project.metaLine,
          project.caseStudy.role,
          project.caseStudy.results,
          ...project.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <section className="bg-canvas py-12 lg:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-8 xl:px-12">
        {/* Controls Bar */}
        <div className="flex flex-col gap-5 border-b border-sumi/14 pb-7 lg:flex-row lg:items-center lg:justify-between">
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
                  : opt.id === "live"
                  ? LIVE_PROJECTS_COUNT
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
                  className={`min-h-[44px] border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors cursor-pointer lg:min-h-[40px] ${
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

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block w-full sm:w-64">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-graphite" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or stack..."
                className="min-h-[44px] w-full border border-sumi/22 bg-gesso py-2 pr-3.5 pl-10 font-mono text-xs text-sumi placeholder:text-graphite focus:border-ultramarine"
              />
            </label>

            <div className="inline-flex w-fit shrink-0 border border-sumi/22 bg-gesso p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-label="Card grid view"
                aria-pressed={viewMode === "gallery"}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] cursor-pointer lg:min-h-[40px] ${
                  viewMode === "gallery"
                    ? "bg-sumi text-gesso"
                    : "text-graphite hover:text-sumi"
                }`}
              >
                <LayoutGrid className="h-4 w-4 shrink-0" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-label="Compact list view"
                aria-pressed={viewMode === "index"}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] cursor-pointer lg:min-h-[40px] ${
                  viewMode === "index"
                    ? "bg-sumi text-gesso"
                    : "text-graphite hover:text-sumi"
                }`}
              >
                <List className="h-4 w-4 shrink-0" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em] text-graphite">
          <span role="status" aria-live="polite">
            Showing {filtered.length} of {PROJECTS.length} projects
          </span>
          {(category !== "all" || query.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
              className="min-h-[44px] text-vermilion underline underline-offset-4 hover:text-sumi cursor-pointer lg:min-h-[36px]"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 border border-sumi/15 bg-gesso p-10 text-center sm:p-12">
            <p className="font-display text-2xl font-bold text-sumi">
              No projects match that query.
            </p>
            <p className="mt-2 text-sm text-graphite">
              Try a broader term or switch back to all categories.
            </p>
          </div>
        ) : viewMode === "gallery" ? (
          /* Clean Editorial Card Grid — min-w-0 guarantees 0 horizontal overflow on 320px/390px */
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                className="group flex min-w-0 flex-col overflow-hidden border border-sumi/14 bg-gesso transition-colors duration-200 hover:border-sumi/40"
              >
                <Link
                  href={`/works/${project.id}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-sumi/12 bg-linen"
                >
                  <Image
                    src={project.webp}
                    alt={project.title}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.11em]">
                      <span className="min-w-0 truncate text-graphite">
                        {project.catalogueNumber} · {project.badge}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-sumi">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.liveUrl ? "bg-verdigris" : "bg-ochre-ink"
                          }`}
                        />
                        {project.liveUrl ? "Live" : "Internal"}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-sumi">
                      <Link
                        href={`/works/${project.id}`}
                        className="inline-flex min-h-[44px] items-center transition-colors hover:text-ultramarine lg:min-h-[36px]"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-graphite">
                      {project.shortDesc}
                    </p>

                    {/* Clean Hairline Role & Result Rows */}
                    <dl className="mt-4 space-y-1.5 border-t border-sumi/12 pt-3.5 text-xs leading-relaxed">
                      <div>
                        <dt className="inline font-mono text-[11px] uppercase tracking-[0.08em] text-ultramarine">
                          Role:{" "}
                        </dt>
                        <dd className="inline font-medium text-sumi">
                          {getProjectRoleTitle(project)}
                        </dd>
                      </div>
                      <div className="line-clamp-2">
                        <dt className="inline font-mono text-[11px] uppercase tracking-[0.08em] text-verdigris">
                          Result:{" "}
                        </dt>
                        <dd className="inline text-graphite">
                          {project.caseStudy.results}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 min-w-0 border-t border-sumi/12 pt-3.5">
                    <p className="break-words font-mono text-[11px] text-graphite">
                      {project.tags.slice(0, 4).join(" · ")}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/works/${project.id}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sumi hover:text-ultramarine lg:min-h-[36px]"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs font-medium uppercase tracking-[0.12em] text-vermilion hover:text-sumi lg:min-h-[36px]"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite">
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
          /* Clean Ruled List View */
          <div className="mt-8 divide-y divide-sumi/14 border-y border-sumi/14 bg-gesso">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group grid gap-3 px-4 py-5 transition-colors hover:bg-canvas sm:px-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-2.5 lg:col-span-1">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      project.liveUrl ? "bg-verdigris" : "bg-ochre-ink"
                    }`}
                  />
                  <span className="font-mono text-xs text-graphite">
                    {project.catalogueNumber}
                  </span>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <Link
                      href={`/works/${project.id}`}
                      className="inline-flex min-h-[44px] items-center font-display text-lg font-bold tracking-tight text-sumi transition-colors group-hover:text-ultramarine lg:min-h-[32px]"
                    >
                      {project.title}
                    </Link>
                    <span className="font-mono text-[11px] text-ultramarine">
                      {getProjectRoleTitle(project)}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-graphite">
                    {project.caseStudy.results}
                  </p>
                </div>

                <div className="min-w-0 break-words font-mono text-xs text-graphite lg:col-span-3">
                  {project.tags.slice(0, 3).join(" · ")}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 lg:col-span-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs uppercase tracking-[0.11em] text-vermilion hover:text-sumi lg:min-h-[36px]"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/works/${project.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-sumi/22 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-sumi transition-colors hover:border-sumi hover:bg-sumi hover:text-gesso lg:min-h-[38px]"
                  >
                    <span>Case Study</span>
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
