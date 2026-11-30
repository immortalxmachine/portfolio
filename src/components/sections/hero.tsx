"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

import { profile } from "../../../content/profile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useTypewriter(phrases: string[]) {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [typed, setTyped] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    if (reduce) {
      const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2600);
      return () => clearInterval(id);
    }
    const current = phrases[index];
    const done = typed === current;
    const cleared = typed === "";
    let delay = deleting ? 45 : 80;
    if (done && !deleting) delay = 1600;
    if (cleared && deleting) delay = 280;
    const id = setTimeout(() => {
      if (!deleting && done) setDeleting(true);
      else if (deleting && cleared) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setTyped((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1),
        );
      }
    }, delay);
    return () => clearTimeout(id);
  }, [typed, deleting, index, phrases, reduce]);

  const text = reduce ? phrases[index] : typed;
  return { text, reduce };
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = (reduce: boolean): Variants => ({
  hidden: { opacity: 0, y: reduce ? 0 : 26, filter: reduce ? "blur(0px)" : "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: reduce ? 0 : 0.8, ease: EASE } },
});

function StatPill({
  className,
  value,
  label,
  delay,
}: {
  className?: string;
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
      className={cn(
        "glass-strong anim-float absolute flex flex-col items-start rounded-2xl px-3.5 py-2.5 shadow-xl",
        className,
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="text-lg font-bold leading-none tracking-tight text-[var(--fg)]">
        {value}
      </span>
      <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-[var(--muted)]">
        {label}
      </span>
    </motion.div>
  );
}

export function Hero({ projectCount }: { projectCount: number }) {
  const { text, reduce } = useTypewriter([...profile.typewriter]);
  const [photoOk, setPhotoOk] = React.useState(true);

  const internships = profile.timeline.filter((t) => t.kind === "internship").length;
  const cgpa = profile.quickFacts.find((f) => f.label === "CGPA")?.value ?? "7.56 / 10";

  // Parallax on the photo card.
  const { scrollY } = useScroll();
  const yRaw = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -60]);
  const y = useSpring(yRaw, { stiffness: 120, damping: 30 });

  const itemV = item(Boolean(reduce));

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Hero-local glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 60%)" }}
      />

      <div className="container-page relative grid items-center gap-12 md:grid-cols-[1.25fr_1fr]">
        {/* Left */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-start">
          <motion.span
            variants={itemV}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--muted)]"
          >
            <span className="relative flex h-2 w-2">
              {!reduce && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            {profile.status}
          </motion.span>

          <motion.h1
            variants={itemV}
            className="text-gradient mt-6 text-balance text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={itemV}
            className="mt-4 text-lg font-medium text-[var(--muted)] sm:text-xl"
          >
            <span className="text-accent-gradient font-semibold">AI</span> ·{" "}
            <span className="text-accent-gradient font-semibold">Data</span> ·{" "}
            <span className="text-accent-gradient font-semibold">Software</span> Engineering
          </motion.p>

          <motion.p
            variants={itemV}
            className="mt-5 flex min-h-7 items-center font-mono text-sm text-[var(--fg)] sm:text-base"
            aria-live="polite"
          >
            <span className="text-[var(--accent)]">~/</span>
            <span className="pl-1">{text}</span>
            <span
              className={cn("ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-[var(--accent)]", !reduce && "animate-pulse")}
              aria-hidden
            />
          </motion.p>

          <motion.div variants={itemV} className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="accent">
              <a href="#projects">
                View Projects
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="glass">
              <a href={profile.resumePath} download aria-label="Download Résumé">
                <Sparkles className="size-4" aria-hidden />
                Résumé
              </a>
            </Button>
            <div className="flex items-center gap-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--fg)] hover:shadow-[var(--shadow-glow)]"
              >
                <GithubIcon className="size-5" aria-hidden />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--fg)] hover:shadow-[var(--shadow-glow)]"
              >
                <LinkedinIcon className="size-5" aria-hidden />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: photo card + floating stats */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.9, filter: reduce ? "blur(0px)" : "blur(14px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="ring-shimmer group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--glass)] shadow-2xl">
            {photoOk ? (
              <Image
                src="/photo.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 768px) 24rem, 22rem"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-mono text-7xl font-bold text-[var(--dim)]">
                  {profile.initials}
                </span>
              </div>
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/70 via-transparent to-transparent"
            />
          </div>

          <StatPill
            className="-left-4 top-10 sm:-left-8"
            value={`${projectCount}+`}
            label="Projects"
            delay={0.9}
          />
          <StatPill
            className="-right-3 top-1/3 sm:-right-6"
            value={`${internships}`}
            label="Internships"
            delay={1.1}
          />
          <StatPill
            className="bottom-8 -left-2 sm:-left-6"
            value={cgpa.split(" ")[0]}
            label="CGPA"
            delay={1.3}
          />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--dim)] md:flex"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-widest">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-[var(--border-strong)] p-1">
          <motion.span
            animate={reduce ? {} : { y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          />
        </span>
      </motion.a>
    </section>
  );
}
