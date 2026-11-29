"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";

import { profile } from "../../../content/profile";
import { type Project, type ProjectCategory, PROJECT_CATEGORIES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/sections/section-heading";
import { Reveal } from "@/components/site/reveal";
import { ProjectCard, type CardState } from "./project-card";

type CategoryFilter = "All" | ProjectCategory;

const intersects = (a: string[], b: string[]) => a.some((x) => b.includes(x));

export function WorkExplorer({ projects }: { projects: Project[] }) {
  const [hoveredTopics, setHoveredTopics] = React.useState<string[]>([]);
  const [category, setCategory] = React.useState<CategoryFilter>("All");
  const [query, setQuery] = React.useState("");
  const [techFilters, setTechFilters] = React.useState<Set<string>>(new Set());

  const categories = React.useMemo<CategoryFilter[]>(() => {
    const present = new Set(projects.map((p) => p.category));
    return ["All", ...PROJECT_CATEGORIES.filter((c) => present.has(c))];
  }, [projects]);

  const topTopics = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) for (const t of p.techTopics) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12)
      .map(([t]) => t);
  }, [projects]);

  const skillMatchCount = React.useCallback(
    (topics: string[]) => projects.filter((p) => intersects(p.techTopics, topics)).length,
    [projects],
  );

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (techFilters.size > 0 && !p.techTopics.some((t) => techFilters.has(t))) return false;
      if (q) {
        const hay = [p.title, p.tagline, ...p.techTopics, ...p.languages].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, category, techFilters, query]);

  const hasFilters = category !== "All" || query.trim() !== "" || techFilters.size > 0;

  const toggleTech = (topic: string) =>
    setTechFilters((prev) => {
      const next = new Set(prev);
      if (next.has(topic)) next.delete(topic);
      else next.add(topic);
      return next;
    });

  const onSkillActivate = (topics: string[]) => {
    setCategory("All");
    setTechFilters((prev) => {
      const next = new Set(prev);
      const active = topics.some((t) => prev.has(t));
      topics.forEach((t) => (active ? next.delete(t) : next.add(t)));
      return next;
    });
    setHoveredTopics([]);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const clearFilters = () => {
    setCategory("All");
    setQuery("");
    setTechFilters(new Set());
  };

  const cardState = (p: Project): CardState => {
    if (hoveredTopics.length === 0) return "normal";
    return intersects(p.techTopics, hoveredTopics) ? "highlight" : "dim";
  };

  return (
    <>
      {/* ---------------- Skills ---------------- */}
      <section id="skills" className="relative scroll-mt-24 py-24 md:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="02 — Skills"
            title="The toolkit"
            description="Hover a skill to spotlight the projects that use it — or click to filter the work below."
          />
          <div className="space-y-7">
            {profile.skillGroups.map((group) => (
              <Reveal key={group.name}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--dim)]">
                  {group.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const count = skillMatchCount(skill.topics);
                    const active = skill.topics.some((t) => techFilters.has(t));
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setHoveredTopics(skill.topics)}
                        onMouseLeave={() => setHoveredTopics([])}
                        onFocus={() => setHoveredTopics(skill.topics)}
                        onBlur={() => setHoveredTopics([])}
                        onClick={() => onSkillActivate(skill.topics)}
                        aria-pressed={active}
                        disabled={count === 0}
                        title={count > 0 ? `${count} project${count > 1 ? "s" : ""}` : "No linked projects yet"}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-all duration-300",
                          active
                            ? "border-transparent bg-[linear-gradient(100deg,var(--accent),var(--accent-2))] text-[var(--accent-fg)] shadow-[var(--shadow-glow)]"
                            : "glass hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]",
                          count === 0 && "cursor-default opacity-45 hover:translate-y-0",
                        )}
                      >
                        {skill.name}
                        {count > 0 && (
                          <span
                            className={cn(
                              "font-mono text-[0.62rem]",
                              active ? "text-[var(--accent-fg)]/70" : "text-[var(--dim)]",
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Projects ---------------- */}
      <section id="projects" className="relative scroll-mt-24 py-24 md:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="03 — Projects"
            title="Selected work"
            description="Pulled live from GitHub — any repo tagged “portfolio” appears here automatically."
          />

          {/* Toolbar */}
          <Reveal className="mb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="glass flex flex-wrap gap-1 rounded-full p-1"
                role="tablist"
                aria-label="Filter by category"
              >
                {categories.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={category === c}
                    onClick={() => setCategory(c)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                      category === c ? "text-[var(--accent-fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]",
                    )}
                  >
                    {category === c && (
                      <motion.span
                        layoutId="cat-active"
                        className="absolute inset-0 rounded-full bg-[linear-gradient(100deg,var(--accent),var(--accent-2))]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{c}</span>
                  </button>
                ))}
              </div>

              <div className="relative ml-auto w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--dim)]"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects…"
                  aria-label="Search projects"
                  className="glass h-11 w-full rounded-full pl-10 pr-4 text-sm outline-none placeholder:text-[var(--dim)] focus-visible:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))]"
                />
              </div>
            </div>

            {topTopics.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {topTopics.map((t) => {
                  const active = techFilters.has(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTech(t)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-xs transition-all",
                        active
                          ? "border-transparent bg-[var(--accent-soft)] text-[var(--fg)]"
                          : "border-[var(--border)] text-[var(--dim)] hover:text-[var(--fg)]",
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    <X className="size-3" aria-hidden />
                    Clear
                  </button>
                )}
              </div>
            )}
          </Reveal>

          {/* Grid */}
          {visible.length === 0 ? (
            <div className="glass rounded-3xl py-20 text-center">
              <p className="text-sm text-[var(--muted)]">No projects match this filter.</p>
              <button
                onClick={clearFilters}
                className="mt-3 text-sm text-[var(--accent)] underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(i === 0 && !hasFilters && "sm:col-span-2 lg:col-span-2")}
                  >
                    <ProjectCard
                      project={p}
                      state={cardState(p)}
                      featured={i === 0 && !hasFilters}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
