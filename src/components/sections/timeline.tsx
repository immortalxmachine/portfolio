import { Award, Briefcase, Trophy } from "lucide-react";

import { profile } from "../../../content/profile";
import { Stagger, StaggerItem } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./section-heading";

const KIND_LABEL: Record<string, string> = {
  hackathon: "Hackathon",
  internship: "Internship",
  leadership: "Leadership",
};

export function Timeline() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 — Experience"
          title="Experience & leadership"
          description="Internships, leadership roles and hackathon results."
        />

        <Stagger as="ol" className="relative ml-4 space-y-5 border-l border-[var(--border)]" gap={0.07}>
          {/* gradient rail overlay */}
          <span
            aria-hidden
            className="pointer-events-none absolute -left-px top-0 h-full w-px bg-[linear-gradient(to_bottom,var(--accent),transparent)]"
          />
          {profile.timeline.map((item, i) => {
            const Icon =
              item.kind === "hackathon"
                ? Trophy
                : item.kind === "internship"
                  ? Briefcase
                  : Award;
            return (
              <StaggerItem as="li" key={`${item.role}-${i}`} className="relative ml-6">
                <span className="absolute -left-[2.15rem] top-1 flex size-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-2)] shadow-[var(--shadow-glow)]">
                  <Icon className="size-3.5 text-[var(--accent)]" aria-hidden />
                </span>
                <div className="glass glow-hover rounded-2xl p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-semibold tracking-tight">{item.role}</h3>
                    <span className="font-mono text-xs text-[var(--dim)]">{item.period}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <p className="text-sm text-[var(--muted)]">{item.org}</p>
                    {KIND_LABEL[item.kind] && (
                      <Badge variant="muted" size="sm">
                        {KIND_LABEL[item.kind]}
                      </Badge>
                    )}
                  </div>
                  {item.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
