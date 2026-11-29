import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Boxes, Check, ExternalLink, FileText, FlaskConical, Users } from "lucide-react";

import { profile, type ResearchItem } from "../../../../content/profile";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** All research entries, keyed by slug for the dynamic route. */
const researchItems: readonly ResearchItem[] = profile.research;

function getResearch(slug: string) {
  return researchItems.find((r) => r.slug === slug) ?? null;
}

export function generateStaticParams() {
  return researchItems.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) return { title: "Research not found" };
  return {
    title: r.title,
    description: r.summary,
    alternates: { canonical: `/research/${r.slug}` },
    openGraph: {
      type: "article",
      title: r.title,
      description: r.summary,
      url: `/research/${r.slug}`,
    },
    twitter: { card: "summary_large_image", title: r.title, description: r.summary },
  };
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();

  return (
    <article className="container-page pb-20 pt-28 md:pt-32">
      {/* Back link */}
      <Link
        href="/#research"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to research
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">
            <FlaskConical className="size-3.5" aria-hidden />
            {r.field}
          </Badge>
          {r.status && <Badge variant="solid">{r.status}</Badge>}
        </div>
        <h1 className="text-gradient mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          {r.title}
        </h1>
        <p className="mt-3 font-mono text-sm text-[var(--dim)]">
          {r.venue} · {r.date}
        </p>
        {r.authors && (
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <Users className="size-4" aria-hidden />
            {r.authors}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button asChild variant="accent">
            <a href={r.paperUrl} target="_blank" rel="noopener noreferrer">
              <FileText className="size-4" aria-hidden />
              Read paper
            </a>
          </Button>
          {r.codeUrl && (
            <Button asChild variant="glass">
              <a href={r.codeUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="size-4" aria-hidden />
                Code
              </a>
            </Button>
          )}
          {r.modelUrl && (
            <Button asChild variant="glass">
              <a href={r.modelUrl} target="_blank" rel="noopener noreferrer">
                <Boxes className="size-4" aria-hidden />
                Model weights
              </a>
            </Button>
          )}
          {r.demoUrl && (
            <Button asChild variant="glass">
              <a href={r.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" aria-hidden />
                Live demo
              </a>
            </Button>
          )}
        </div>
      </header>

      {/* Key numbers */}
      {r.metrics && r.metrics.length > 0 && (
        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {r.metrics.map((m) => (
            <div key={m.label} className="glass glow-hover rounded-2xl p-4">
              <div className="text-accent-gradient font-mono text-2xl font-semibold tracking-tight">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">{m.label}</div>
            </div>
          ))}
        </section>
      )}

      {/* Abstract */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Abstract</h2>
        <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-[var(--muted)]">
          {r.abstract}
        </p>
      </section>

      {/* Highlights */}
      {r.highlights.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">Highlights</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {r.highlights.map((h) => (
              <li key={h} className="glass glow-hover flex gap-3 rounded-2xl p-4">
                <Check className="mt-0.5 size-5 shrink-0 text-[var(--accent)]" aria-hidden />
                <span className="text-sm leading-relaxed text-[var(--muted)]">{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tech stack */}
      {r.stack.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">Tech stack</h2>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {r.stack.map((t) => (
              <Badge key={t} size="sm">
                {t}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {/* Embedded live demo */}
      {r.embedUrl && (
        <section className="mt-12 border-t border-[var(--border)] pt-8">
          <h2 className="text-xl font-semibold tracking-tight">Try the live demo</h2>
          {r.embedNote && <p className="mt-2 text-sm text-[var(--muted)]">{r.embedNote}</p>}
          <div className="glass mt-4 overflow-hidden rounded-3xl">
            <iframe
              src={r.embedUrl}
              title={`${r.title} — live demo`}
              className="h-[600px] w-full"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </section>
      )}
    </article>
  );
}
