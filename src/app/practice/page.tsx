import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileDown } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_META,
} from "@/data/portfolio";
import { PracticeSection } from "@/components/PracticeSection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Practice & Curriculum",
  description:
    "Engineering mediums, full technical stack, work philosophy, experience at Informa Markets Asia & PT Pamerindo Indonesia, education, and certifications of Rikkardo L. Tobing.",
};

export default function PracticePage() {
  return (
    <main>
      {/* Room Header */}
      <header className="relative overflow-hidden border-b border-sumi/14 bg-obsidian py-16 text-gesso lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-ultramarine/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full border border-vermilion/35"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gesso/65 transition-colors hover:text-ochre"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Atrium</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ochre">
                Room II · Practice, Stack &amp; Provenance
              </span>
              <h1 className="mt-4 font-display text-[clamp(1.9rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-tight text-gesso">
                CRAFT &amp;{" "}
                <span className="font-serif font-normal italic text-vermilion">
                  curriculum.
                </span>
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4">
              <p className="text-sm leading-relaxed text-gesso/70">
                Four engineering mediums, a verified production tech inventory,
                and 3+ years of enterprise experience across B2B trade portals,
                IT infrastructure, and applied AI.
              </p>
              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="mt-5 inline-flex items-center gap-2 border border-gesso/30 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-gesso transition-colors hover:border-ochre hover:bg-ochre hover:text-sumi"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mediums, Tech Index & Ethos */}
      <PracticeSection />

      {/* Experience, Education & Credentials */}
      <section
        id="curriculum"
        className="border-b border-sumi/12 bg-gesso py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 border-b border-sumi/14 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                <span className="inline-block h-2 w-6 bg-vermilion" />
                <span>Provenance · Experience &amp; Credentials</span>
              </div>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-extrabold leading-[0.95] tracking-tight text-sumi">
                Track record &amp;{" "}
                <span className="font-serif font-normal italic text-ultramarine">
                  background.
                </span>
              </h2>
            </div>
            <div className="min-w-0 lg:col-span-5 lg:text-right">
              <p className="text-sm leading-relaxed text-graphite">
                Computer Engineering graduate (Full Scholarship) bridging
                high-traffic web platforms, cloud &amp; enterprise IT operations,
                and modern SaaS development.
              </p>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="mt-10 divide-y divide-sumi/14 border-b border-sumi/14">
            {EXPERIENCE.map((item) => (
              <Reveal key={`${item.company}-${item.role}`}>
                <article className="grid gap-6 py-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion">
                      {item.period}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-sumi">
                      {item.company}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-graphite">
                      {item.location}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <h4 className="font-serif text-3xl italic text-sumi">
                      {item.role}
                    </h4>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite">
                      {item.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="border border-sumi/16 bg-canvas px-3 py-1 font-mono text-[11px] text-sumi/85"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ultramarine">
                Academic Foundation · Full Scholarship
              </span>
              <div className="mt-5 space-y-6">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-l-2 border-ultramarine bg-canvas p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      <span>{edu.period}</span>
                      <span className="font-semibold text-ultramarine">
                        {edu.gpa}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-sumi">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-vermilion">
                      {edu.institution} · {edu.badge}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                Verified Certifications &amp; Proficiency
              </span>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert, i) => (
                  <div
                    key={cert.name}
                    className="flex flex-col justify-between border border-sumi/14 bg-canvas p-5 transition-colors hover:border-sumi"
                  >
                    <span className="font-mono text-[10px] text-graphite/70">
                      CERT. 0{i + 1}
                    </span>
                    <div className="mt-4">
                      <h3 className="font-display text-sm font-bold leading-snug text-sumi">
                        {cert.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-graphite">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Room Exit Doorway */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-sumi bg-sumi p-8 text-gesso sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ochre">
                Next Room · Catalogue Raisonné
              </span>
              <h3 className="mt-1 font-serif text-3xl italic text-gesso">
                See this practice applied across 23 real systems
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/works"
                className="inline-flex items-center gap-2 bg-gesso px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-sumi transition-colors hover:bg-ochre"
              >
                <span>Browse 23 Works</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-gesso/30 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gesso transition-colors hover:border-gesso"
              >
                <span>Commission / Hire</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
