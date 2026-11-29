import Link from "next/link";
import { ArrowRight, Boxes, ExternalLink, FileText, FlaskConical } from "lucide-react";

import { profile, type ResearchItem } from "../../../content/profile";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/motion/spotlight";
import { SectionHeading } from "./section-heading";

const items: readonly ResearchItem[] = profile.research;

export function Research() {
  return (
    <section id="research" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 — Research"
          title="Research"
          description="Peer-reviewed and in-progress work in machine learning and applied AI."
        />
        <div className="grid gap-5">
          {items.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.05}>
              <Spotlight className="glass group/spot relative rounded-3xl p-6 transition-all duration-300 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:shadow-[var(--shadow-glow)] sm:p-8">
                <Link
                  href={`/research/${r.slug}`}
                  className="absolute inset-0 z-[1] rounded-3xl"
                  aria-label={`${r.title} — view details`}
                />

                <div className="relative z-[2] mb-4 flex flex-wrap items-center gap-2">
                  <Badge variant="accent" size="sm">
                    <FlaskConical className="size-3" aria-hidden />
                    {r.field}
                  </Badge>
                  {r.status && (
                    <Badge variant="solid" size="sm">
                      {r.status}
                    </Badge>
                  )}
                </div>

                <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover/spot:text-[var(--accent)] sm:text-2xl">
                  {r.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[var(--dim)]">
                  {r.venue} · {r.date}
                </p>
                <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-[var(--muted)]">
                  {r.summary}
                </p>

                <div className="relative z-[2] mt-6 flex flex-wrap gap-2.5">
                  <Button asChild size="sm" variant="accent">
                    <Link href={`/research/${r.slug}`}>
                      View details
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="glass">
                    <a href={r.paperUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="size-4" aria-hidden />
                      Read paper
                    </a>
                  </Button>
                  {r.codeUrl && (
                    <Button asChild size="sm" variant="glass">
                      <a href={r.codeUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="size-4" aria-hidden />
                        Code
                      </a>
                    </Button>
                  )}
                  {r.modelUrl && (
                    <Button asChild size="sm" variant="glass">
                      <a href={r.modelUrl} target="_blank" rel="noopener noreferrer">
                        <Boxes className="size-4" aria-hidden />
                        Model
                      </a>
                    </Button>
                  )}
                  {r.demoUrl && (
                    <Button asChild size="sm" variant="glass">
                      <a href={r.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-4" aria-hidden />
                        Live demo
                      </a>
                    </Button>
                  )}
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
