import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileDown } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_META,
  PROJECTS,
} from "@/data/portfolio";
import { PracticeSection } from "@/components/PracticeSection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Experience, Skills & Education",
  description:
    "Work experience at Informa Markets Asia & PT Pamerindo Indonesia, technical stack, Computer Engineering education (GPA 3.78), and certifications of Rikkardo L. Tobing.",
};

export default function PracticePage() {
  return (
    <main>
      {/* Page Header */}
      <header className="border-b border-sumi/14 bg-obsidian py-14 text-gesso lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gesso/80 transition-colors hover:text-ochre lg:min-h-[40px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Overview</span>
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre">
                Profile · Experience, Credentials &amp; Technical Stack
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[0.98] tracking-tight text-gesso">
                Experience &amp; Capabilities
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/80">
                Current roles at Informa Markets Asia and PT Pamerindo
                Indonesia, full-scholarship Computer Engineering background,
                verified certifications, and full technical stack.
              </p>
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 border border-gesso/35 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-gesso transition-colors hover:border-ochre hover:bg-ochre hover:text-sumi"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 01 · Work Experience, Education & Credentials */}
      <section
        id="curriculum"
        className="border-b border-sumi/12 bg-gesso py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="border-b border-sumi/14 pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion">
              01 / Work Experience
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-[1.02] tracking-tight text-sumi">
              Professional Track Record
            </h2>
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
                    <ul className="mt-3.5 max-w-2xl space-y-2.5">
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

          {/* Education & Certifications */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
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

            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-sumi">
                Verified Certifications ({CERTIFICATIONS.length})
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

      {/* 02 · Capabilities, Full Tech Stack & Engineering Principles */}
      <PracticeSection />

      {/* Next Step Strip */}
      <section className="bg-gesso py-12">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-graphite">
              Next Step
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-sumi">
              Explore all {PROJECTS.length} shipped projects &amp; case studies
            </h3>
          </div>
          <Link
            href="/works"
            className="inline-flex min-h-[44px] items-center gap-2 bg-sumi px-5 py-2.5 font-mono text-xs uppercase tracking-[0.13em] text-gesso transition-colors hover:bg-ultramarine"
          >
            <span>Browse Projects ({PROJECTS.length})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
