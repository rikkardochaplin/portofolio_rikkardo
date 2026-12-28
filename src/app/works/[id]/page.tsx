import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectById } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: "Work Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDesc,
    openGraph: {
      title: `${project.title} — Case Study | Rikkardo L. Tobing`,
      description: project.shortDesc,
      images: [{ url: project.img, width: project.width, height: project.height }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const cs = project.caseStudy;
  const chapters = [
    { num: "01", title: "Project Overview", body: cs.overview },
    { num: "02", title: "Background & Context", body: cs.background },
    { num: "03", title: "Problem Statement", body: cs.problem },
    { num: "04", title: "Role & Ownership", body: cs.role },
    { num: "05", title: "Technical Approach", body: cs.approach },
    { num: "06", title: "Implementation", body: cs.implementation },
    { num: "07", title: "Results & Outcomes", body: cs.results },
  ];

  return (
    <main>
      {/* Monumental Case Study Header */}
      <header className="relative overflow-hidden border-b border-sumi/14 bg-obsidian py-16 text-gesso lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/works"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gesso/80 transition-colors hover:text-ochre lg:min-h-[40px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All {PROJECTS.length} Projects</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="bg-ultramarine px-2.5 py-1 text-gesso">
                  CAT. {project.catalogueNumber} / 23
                </span>
                <span className="text-ochre">{project.badge}</span>
              </div>
              <h1 className="mt-5 font-display text-[clamp(1.85rem,4.8vw,4.15rem)] font-extrabold leading-[0.95] tracking-tight text-gesso">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-gesso/75">
                {project.shortDesc}
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-gesso/18 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gesso/75">
                  Classification
                </span>
                <p className="mt-1 text-sm text-gesso">{project.categoryLabel}</p>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gesso/75">
                  Technical Context
                </span>
                <p className="mt-1 text-sm text-gesso/90">{project.metaLine}</p>
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] w-fit items-center gap-2 bg-ochre px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.13em] text-sumi transition-colors hover:bg-gesso"
                >
                  <span>Visit Live Platform</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Case Study Body */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Executive Summary (At a Glance for Recruiters) */}
          <div className="mb-12 grid gap-px border border-sumi/18 bg-sumi/14 md:grid-cols-3">
            <div className="bg-gesso p-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ultramarine">
                01 · My Role &amp; Ownership
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-sumi">
                {cs.role}
              </p>
            </div>
            <div className="bg-gesso p-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-vermilion">
                02 · Problem Solved
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                {cs.problem}
              </p>
            </div>
            <div className="bg-gesso p-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-verdigris">
                03 · Verified Result
              </span>
              <p className="mt-2.5 text-sm leading-relaxed font-medium text-sumi">
                {cs.results}
              </p>
            </div>
          </div>

          {/* Primary Framed Plate */}
          <div className="gallery-mat p-3 sm:p-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-linen">
              <Image
                src={project.webp}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1380px) 100vw, 1340px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              <span>Fig. 01 — {project.title}</span>
              <span>{project.metaLine}</span>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            {/* Editorial Case Study Chapters */}
            <article className="divide-y divide-sumi/14 border-y border-sumi/14 lg:col-span-8">
              {chapters.map((chapter) => (
                <div
                  key={chapter.num}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">
                      Section {chapter.num}
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-sumi">
                      {chapter.title}
                    </h2>
                  </div>
                  <p className="text-[15px] leading-relaxed text-graphite sm:col-span-8">
                    {chapter.body}
                  </p>
                </div>
              ))}

              {/* Additional Screenshots if present */}
              {cs.screenshots.length > 1 && (
                <div className="py-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ultramarine">
                    Additional Exhibition Plates
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-sumi">
                    System Interfaces &amp; Telemetry Views
                  </h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {cs.screenshots.map((shot, idx) => (
                      <figure
                        key={shot.src}
                        className="border border-sumi/14 bg-gesso p-3"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                          <Image
                            src={shot.webp || shot.src}
                            alt={shot.caption}
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">
                          Fig. 0{idx + 1} · {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Curator Specification Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="border border-sumi/16 bg-gesso p-7">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ultramarine">
                    Technology Stack
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-sumi/18 bg-canvas px-3 py-1 font-mono text-xs text-sumi"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-sumi/12 pt-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                      Deployment Status
                    </span>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-sumi px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gesso transition-colors hover:bg-ultramarine"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <p className="mt-2 text-sm leading-relaxed text-graphite">
                        Private / internal enterprise deployment or engineering
                        prototype. Architecture walkthrough available on request.
                      </p>
                    )}
                  </div>
                </div>

                <div className="border border-sumi/16 bg-sumi p-7 text-gesso">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ochre">
                    Commission Similar Work
                  </span>
                  <p className="mt-2 font-serif text-2xl italic text-gesso">
                    Need an architecture like {project.title}?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-gesso px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.13em] text-sumi transition-colors hover:bg-ochre"
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Prev / Next Monograph Navigation */}
          <nav
            aria-label="Adjacent works"
            className="mt-20 grid gap-6 border-t border-sumi/15 pt-10 sm:grid-cols-2"
          >
            <Link
              href={`/works/${prevProject.id}`}
              className="group border border-sumi/15 bg-gesso p-6 transition-colors hover:border-sumi"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite">
                <ArrowLeft className="h-3 w-3" /> Previous · CAT.{" "}
                {prevProject.catalogueNumber}
              </span>
              <div className="mt-2 font-display text-xl font-bold text-sumi group-hover:text-ultramarine">
                {prevProject.title}
              </div>
            </Link>

            <Link
              href={`/works/${nextProject.id}`}
              className="group border border-sumi/15 bg-gesso p-6 text-right transition-colors hover:border-sumi"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite">
                Next · CAT. {nextProject.catalogueNumber}{" "}
                <ArrowRight className="h-3 w-3" />
              </span>
              <div className="mt-2 font-display text-xl font-bold text-sumi group-hover:text-ultramarine">
                {nextProject.title}
              </div>
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
