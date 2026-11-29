import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";

import { type Project } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/icons";
import { Spotlight } from "@/components/motion/spotlight";

export type CardState = "normal" | "highlight" | "dim";

const MAX_BADGES = 5;

export function ProjectCard({
  project,
  state = "normal",
  featured = false,
}: {
  project: Project;
  state?: CardState;
  featured?: boolean;
}) {
  const extra = Math.max(0, project.techTopics.length - MAX_BADGES);

  return (
    <motion.div layout className={cn("relative h-full", featured && "sm:col-span-2")}>
      <Spotlight
        className={cn(
          "glass flex h-full flex-col rounded-3xl p-5 transition-all duration-300 ease-out sm:p-6",
          "hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:shadow-[var(--shadow-glow)]",
          state === "highlight" &&
            "border-[color-mix(in_srgb,var(--accent)_60%,var(--border))] shadow-[var(--shadow-glow)]",
          state === "dim" && "opacity-30",
        )}
      >
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-[1] rounded-3xl"
          aria-label={`${project.title} — view details`}
        />

        <div className="relative z-[2] flex items-center justify-between gap-2">
          <Badge variant="accent" size="sm">
            {project.category}
          </Badge>
          <div className="flex items-center gap-3 font-mono text-[0.66rem] text-[var(--dim)]">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1">
                <Star className="size-3" aria-hidden />
                {project.stars}
              </span>
            )}
            {project.updatedAt && <span>{formatRelative(project.updatedAt)}</span>}
          </div>
        </div>

        <h3
          className={cn(
            "mt-3 flex items-center gap-1 font-semibold tracking-tight",
            featured ? "text-2xl" : "text-lg",
          )}
        >
          {project.title}
          <ArrowUpRight
            className="size-4 text-[var(--dim)] transition-transform duration-300 group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5"
            aria-hidden
          />
        </h3>

        {project.tagline && (
          <p className={cn("mt-1.5 text-sm text-[var(--muted)]", !featured && "line-clamp-2")}>
            {project.tagline}
          </p>
        )}

        {project.highlights.length > 0 && (
          <ul className="mt-4 space-y-2">
            {project.highlights.slice(0, featured ? 3 : 2).map((h, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-snug">
                <span
                  aria-hidden
                  className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <span className="line-clamp-2 text-[var(--muted)]">{h}</span>
              </li>
            ))}
          </ul>
        )}

        {project.metrics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.metrics.slice(0, 3).map((m) => (
              <span
                key={m.label}
                className="glass-strong rounded-xl px-2.5 py-1.5 text-xs"
              >
                <span className="font-semibold text-[var(--fg)]">{m.value}</span>{" "}
                <span className="text-[var(--muted)]">{m.label}</span>
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techTopics.slice(0, MAX_BADGES).map((t) => (
            <Badge key={t} size="sm">
              {t}
            </Badge>
          ))}
          {extra > 0 && (
            <Badge size="sm" variant="muted">
              +{extra}
            </Badge>
          )}
        </div>

        <div className="relative z-[2] mt-auto flex items-center gap-4 border-t border-[var(--border)] pt-4 text-sm">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <GithubIcon className="size-4" aria-hidden />
            Code
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              <ExternalLink className="size-4" aria-hidden />
              Demo
            </a>
          )}
          {project.languages.length > 0 && (
            <span className="ml-auto truncate font-mono text-[0.66rem] text-[var(--dim)]">
              {project.languages.slice(0, 3).join(" · ")}
            </span>
          )}
        </div>
      </Spotlight>
    </motion.div>
  );
}
