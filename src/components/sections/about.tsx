import { profile } from "../../../content/profile";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="01 — About" title="About" />

        <div className="grid gap-12 md:grid-cols-[1.35fr_1fr]">
          <Reveal className="space-y-6">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              {profile.about.headline}
            </p>
            <p className="text-pretty leading-relaxed text-[var(--muted)]">{profile.about.body}</p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-3" gap={0.06}>
            {profile.quickFacts.map((fact) => (
              <StaggerItem
                key={fact.label}
                className="glass glow-hover rounded-2xl p-4"
              >
                <div className="font-mono text-[0.62rem] uppercase tracking-wider text-[var(--muted)]">
                  {fact.label}
                </div>
                <div className="mt-1.5 text-sm font-semibold">{fact.value}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
