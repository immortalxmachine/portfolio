import { GitMerge, GitPullRequest } from "lucide-react";

import { profile, type OpenSourceItem } from "../../../content/profile";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/motion/spotlight";
import { SectionHeading } from "./section-heading";

const items: readonly OpenSourceItem[] = profile.openSource;

export function OpenSource() {
  return (
    <section id="open-source" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 — Open Source"
          title="Open source"
          description="Contributing fixes back to the tools I use — shipped as reviewed, merged pull requests."
        />
        <div className="grid gap-5">
          {items.map((o) => (
            <Reveal key={o.prUrl}>
              <Spotlight className="glass group/spot relative rounded-3xl p-6 transition-all duration-300 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:shadow-[var(--shadow-glow)] sm:p-8">
                {/* Top row: status + meta */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent" size="sm">
                      <GitMerge className="size-3" aria-hidden />
                      {o.status}
                    </Badge>
                    <Badge variant="muted" size="sm">
                      {o.role}
                    </Badge>
                  </div>
                  <span className="font-mono text-[0.68rem] text-[var(--dim)]">
                    #{o.prNumber} · {o.date}
                  </span>
                </div>

                {/* Project + tagline */}
                <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                  {o.project}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{o.tagline}</p>

                {/* PR title */}
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--glass-strong)] px-3.5 py-2.5">
                  <GitPullRequest className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" aria-hidden />
                  <span className="font-mono text-[0.82rem] leading-snug text-[var(--fg)]">
                    {o.prTitle}
                  </span>
                </div>

                {/* Summary */}
                <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-[var(--muted)]">
                  {o.summary}
                </p>

                {/* Metrics */}
                {o.metrics.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {o.metrics.map((m) => (
                      <span key={m.label} className="glass-strong rounded-xl px-2.5 py-1.5 text-xs">
                        <span className="font-mono font-semibold text-[var(--fg)]">{m.value}</span>{" "}
                        <span className="text-[var(--muted)]">{m.label}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Detailed breakdown */}
                {o.details.length > 0 && (
                  <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5">
                    {o.details.map((d, i) => (
                      <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                        <span
                          aria-hidden
                          className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span className="text-[var(--muted)]">{d}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Stack */}
                {o.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {o.stack.map((t) => (
                      <Badge key={t} size="sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="relative z-[2] mt-6 flex flex-wrap items-center gap-2.5">
                  <Button asChild size="sm" variant="accent">
                    <a href={o.prUrl} target="_blank" rel="noopener noreferrer">
                      <GitMerge className="size-4" aria-hidden />
                      View merged PR
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="glass">
                    <a href={o.repoUrl} target="_blank" rel="noopener noreferrer">
                      <GithubIcon className="size-4" aria-hidden />
                      {o.project} repo
                    </a>
                  </Button>
                  {o.forkUrl && (
                    <Button asChild size="sm" variant="glass">
                      <a href={o.forkUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="size-4" aria-hidden />
                        My fork
                      </a>
                    </Button>
                  )}
                  {o.mergedBy && (
                    <span className="ml-auto hidden font-mono text-[0.68rem] text-[var(--dim)] sm:inline">
                      {o.mergedBy}
                    </span>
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
