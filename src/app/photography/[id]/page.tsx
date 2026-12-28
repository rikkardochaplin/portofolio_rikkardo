import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Layers, MapPin, Sun } from "lucide-react";
import { VISUAL_STORIES, getStoryById } from "@/data/portfolio";

export function generateStaticParams() {
  return VISUAL_STORIES.map((story) => ({ id: story.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) return { title: "Visual Story Not Found" };

  return {
    title: `${story.title} — Darkroom`,
    description: story.excerpt,
    openGraph: {
      type: "article",
      title: `${story.title} — Rikkardo L. Tobing`,
      description: story.excerpt,
      images: [{ url: story.img, width: story.width, height: story.height }],
    },
  };
}

export default async function PhotographyStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) notFound();

  const related = VISUAL_STORIES.filter((s) => s.id !== story.id).slice(0, 3);

  return (
    <main className="bg-obsidian text-gesso">
      <header className="border-b border-gesso/14 py-14 lg:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/photography"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gesso/80 transition-colors hover:text-ochre lg:min-h-[40px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Photography</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="bg-ochre px-2.5 py-1 text-sumi">
              {story.plateNumber}
            </span>
            <span className="text-ochre">{story.tag}</span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2rem,7vw,4.25rem)] italic leading-[1.06] text-gesso">
            {story.title}
          </h1>

          <div className="mt-8 flex flex-wrap gap-6 border-t border-gesso/14 pt-6 font-mono text-xs text-gesso/70">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-ochre" />
              {story.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-ochre" />
              {story.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <Sun className="h-3.5 w-3.5 text-ochre" />
              {story.mood}
            </span>
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-ochre" />
              {story.cat}
            </span>
          </div>
        </div>
      </header>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
          {/* Framed Photographic Plate */}
          <figure className="border border-gesso/16 bg-obsidian-soft p-3 sm:p-6">
            <div className="relative mx-auto max-h-[82vh] w-full overflow-hidden bg-sumi">
              <Image
                src={story.webp}
                alt={story.title}
                width={story.width}
                height={story.height}
                priority
                className="mx-auto max-h-[80vh] w-auto object-contain"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-gesso/50">
              <span>
                {story.plateNumber} — {story.title}
              </span>
              <span>Photographed by Rikkardo L. Tobing</span>
            </figcaption>
          </figure>

          {/* Essay Prose */}
          <article className="mx-auto mt-14 max-w-2xl space-y-6">
            <p className="font-serif text-2xl italic leading-relaxed text-ochre sm:text-3xl">
              {story.excerpt}
            </p>
            <div className="h-px w-20 bg-gesso/20" />
            {story.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base leading-loose text-gesso/80 sm:text-lg"
              >
                {p}
              </p>
            ))}
          </article>

          {/* More Plates */}
          <div className="mt-24 border-t border-gesso/14 pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ochre">
                  More Perspectives
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-gesso">
                  Other Plates from Jakarta
                </h2>
              </div>
              <Link
                href="/photography"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.13em] text-gesso/80 hover:text-ochre lg:min-h-[36px]"
              >
                All 09 Plates <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/photography/${item.id}`}
                  className="group block border border-gesso/14 bg-obsidian-soft p-3 transition-colors hover:border-ochre/70"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-sumi">
                    <Image
                      src={item.webp}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-4 pb-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ochre">
                      {item.plateNumber} · {item.location}
                    </div>
                    <h3 className="mt-1 font-serif text-xl italic text-gesso group-hover:text-ochre">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
