import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  LIVE_PROJECTS_COUNT,
  MEDIUMS,
  PORTFOLIO_META,
  PROJECTS,
  TECH_STACK,
  VISUAL_STORIES,
  getProjectRoleTitle,
} from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function HomeOverviewSections() {
  return (
    <>
      {/* 01 · SELECTED PROJECTS (Clean Editorial Cards — Zero Overlay Badges, Zero Card-ception, Zero Pill Soup) */}
      <section
        id="selected-works"
        className="border-b border-sumi/12 bg-canvas py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-sumi/14 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ultramarine">
                01 / Selected Work
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
                Selected Production Projects
              </h2>
            </div>

            <Link
              href="/works"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.13em] text-sumi underline decoration-sumi/40 underline-offset-4 transition-colors hover:text-ultramarine"
            >
              <span>
                All {PROJECTS.length} Projects ({LIVE_PROJECTS_COUNT} Live)
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx % 2 === 1 ? 0.04 : 0} className="min-w-0">
                <article className="group flex h-full min-w-0 flex-col border border-sumi/14 bg-gesso transition-colors duration-200 hover:border-sumi/40">
                  <Link
                    href={`/works/${project.id}`}
                    className="relative block aspect-[16/10] overflow-hidden border-b border-sumi/12 bg-linen"
                  >
                    <Image
                      src={project.webp}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      {/* Clean Metadata Line Above Title (Replaces Floating Image Badges) */}
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                        <span className="text-graphite">
                          {project.catalogueNumber} · {project.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-sumi">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              project.liveUrl
                                ? "bg-verdigris"
                                : "bg-ochre-ink"
                            }`}
                          />
                          {project.liveUrl ? "Live" : "Internal"}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-sumi">
                        <Link
                          href={`/works/${project.id}`}
                          className="inline-flex min-h-[44px] items-center transition-colors hover:text-ultramarine lg:min-h-[36px]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-graphite">
                        {project.shortDesc}
                      </p>

                      {/* Hairline-Separated Role & Outcome (Zero Nested Box) */}
                      <dl className="mt-5 space-y-2.5 border-t border-sumi/12 pt-4 text-sm leading-relaxed">
                        <div className="grid gap-0.5 sm:grid-cols-12 sm:gap-2">
                          <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ultramarine sm:col-span-3 sm:pt-0.5">
                            Role
                          </dt>
                          <dd className="font-medium text-sumi sm:col-span-9">
                            {getProjectRoleTitle(project)}
                          </dd>
                        </div>
                        <div className="grid gap-0.5 sm:grid-cols-12 sm:gap-2">
                          <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-verdigris sm:col-span-3 sm:pt-0.5">
                            Outcome
                          </dt>
                          <dd className="text-graphite sm:col-span-9">
                            {project.caseStudy.results}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 border-t border-sumi/12 pt-4">
                      {/* Clean Typographic Tech Stack (Zero Pill Clutter) */}
                      <p className="font-mono text-xs text-graphite">
                        {project.tags.slice(0, 5).join(" · ")}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <Link
                          href={`/works/${project.id}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sumi transition-colors hover:text-ultramarine lg:min-h-[36px]"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs font-medium uppercase tracking-[0.12em] text-vermilion transition-colors hover:text-sumi lg:min-h-[36px]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-graphite">
                            Walkthrough on request
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sumi/14 pt-6">
            <p className="text-sm text-graphite">
              Showing 6 of {PROJECTS.length} shipped projects across Full-Stack
              SaaS, B2B Portals, Enterprise Tools, Applied AI, and IoT.
            </p>
            <Link
              href="/works"
              className="inline-flex min-h-[44px] items-center gap-2 bg-sumi px-5 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-gesso transition-colors hover:bg-ultramarine"
            >
              <span>Browse All {PROJECTS.length} Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 · WORK EXPERIENCE (Clean Editorial Timeline — No CheckCircle Icons, No Pill Soup) */}
      <section
        id="experience"
        className="border-b border-sumi/12 bg-gesso py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-sumi/14 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion">
                02 / Experience
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
                Work Experience
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-vermilion underline underline-offset-4 hover:text-sumi"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
              <Link
                href="/practice"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-sumi hover:text-ultramarine"
              >
                <span>Full Profile</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-sumi/14 border-b border-sumi/14">
            {EXPERIENCE.map((item) => (
              <Reveal key={`${item.company}-${item.role}`}>
                <article className="grid gap-5 py-9 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-vermilion">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-sumi">
                      {item.company}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-graphite">
                      {item.location}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <h4 className="font-display text-xl font-bold tracking-tight text-sumi">
                      {item.role}
                    </h4>

                    <ul className="mt-3.5 space-y-2.5">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-graphite"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 font-mono text-sumi"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-xs text-graphite">
                      <span className="font-semibold text-sumi">Key scope:</span>{" "}
                      {item.highlights.join(" · ")}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · CAPABILITIES & TECHNICAL STACK (Unified Swiss Ledger — Zero Box Fatigue, Zero Pill Wall) */}
      <section
        id="skills"
        className="border-b border-sumi/12 bg-canvas py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-sumi/14 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ultramarine">
                03 / Capabilities &amp; Stack
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
                What I Build &amp; Technical Stack
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-graphite md:text-right">
              End-to-end delivery from multi-tenant Next.js SaaS and enterprise
              WordPress Multisite to internal QR/IoT tooling and FastAPI AI
              services.
            </p>
          </div>

          {/* 4 Borderless Editorial Focus Columns */}
          <div className="mt-8 grid gap-8 border-b border-sumi/14 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            {MEDIUMS.map((m, i) => (
              <div key={m.id}>
                <span className="font-mono text-xs font-medium text-graphite">
                  0{i + 1} · {m.shortTitle}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-sumi">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">
                  {m.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Clean 6-Row Technical Specification Ledger */}
          <div className="mt-8">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
              Technical Inventory
            </h3>
            <dl className="mt-4 divide-y divide-sumi/12 border-y border-sumi/14">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-1.5 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <dt className="font-display text-sm font-bold text-sumi md:col-span-4">
                    {group.category}
                  </dt>
                  <dd className="text-sm leading-relaxed text-graphite md:col-span-8">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 04 · EDUCATION & CERTIFICATIONS (Ruled Editorial Ledger) */}
      <section
        id="credentials"
        className="border-b border-sumi/12 bg-gesso py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="border-b border-sumi/14 pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-verdigris">
              04 / Education &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            {/* Academic Degrees */}
            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
                Education · Universitas Gunadarma
              </h3>
              <div className="mt-4 divide-y divide-sumi/14 border-y border-sumi/14">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
                      <span className="text-graphite">{edu.period}</span>
                      <span className="font-semibold text-ultramarine">
                        {edu.gpa}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-sumi">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-vermilion">
                      {edu.institution} · {edu.badge}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Certifications Ruled Table */}
            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
                Certifications &amp; Proficiency ({CERTIFICATIONS.length})
              </h3>
              <ul className="mt-4 divide-y divide-sumi/14 border-y border-sumi/14">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <span className="font-display text-sm font-bold text-sumi">
                      {cert.name}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-graphite">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · BEYOND ENGINEERING — COMPACT PHOTOGRAPHY INTERLUDE */}
      <section className="bg-obsidian py-14 text-gesso">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                Side Practice · Photography
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-gesso sm:text-3xl">
                Jakarta field notes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gesso/80">
                Outside software engineering, I photograph street geometry,
                commuter stations, and late-afternoon light across Jakarta —{" "}
                {VISUAL_STORIES.length} curated stories in the Darkroom.
              </p>
              <Link
                href="/photography"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 border border-gesso/35 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-gesso transition-colors hover:border-ochre hover:bg-ochre hover:text-sumi"
              >
                <span>Open Photography ({VISUAL_STORIES.length})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
              {VISUAL_STORIES.slice(0, 3).map((story) => (
                <Link
                  key={story.id}
                  href={`/photography/${story.id}`}
                  className="group relative aspect-[4/3] overflow-hidden border border-gesso/18 bg-obsidian-soft"
                >
                  <Image
                    src={story.webp}
                    alt={story.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/90 to-transparent px-3.5 pt-10 pb-3">
                    <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ochre">
                      {story.location}
                    </span>
                    <span className="mt-0.5 line-clamp-1 block text-xs font-medium text-gesso">
                      {story.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
