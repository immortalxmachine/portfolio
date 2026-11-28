import Link from "next/link";
import { ArrowRight, Boxes, ExternalLink, FileText, FlaskConical } from "lucide-react";

import { profile, type ResearchItem } from "../../../content/profile";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

const items: readonly ResearchItem[] = profile.research;

export function Research() {
  return (
    <section id="research" className="scroll-mt-16 border-b border-border py-20 md:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="04 / Research" title="Research" />
        <div className="grid gap-6">
          {items.map((r) => (
            <Reveal key={r.slug}>
              <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                    <FlaskConical className="size-3.5" aria-hidden />
                    {r.field}
                  </span>
                  {r.status && (
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                      {r.status}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  <Link href={`/research/${r.slug}`} className="transition-colors hover:text-primary">
                    {r.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {r.venue} · {r.date}
                </p>
                <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                  {r.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href={`/research/${r.slug}`}>
                      View details
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={r.paperUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="size-4" aria-hidden />
                      Read Paper
                    </a>
                  </Button>
                  {r.codeUrl && (
                    <Button asChild variant="outline">
                      <a href={r.codeUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="size-4" aria-hidden />
                        Code
                      </a>
                    </Button>
                  )}
                  {r.modelUrl && (
                    <Button asChild variant="outline">
                      <a href={r.modelUrl} target="_blank" rel="noopener noreferrer">
                        <Boxes className="size-4" aria-hidden />
                        Model
                      </a>
                    </Button>
                  )}
                  {r.demoUrl && (
                    <Button asChild variant="outline">
                      <a href={r.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-4" aria-hidden />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
