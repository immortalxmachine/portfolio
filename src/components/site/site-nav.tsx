"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Command as CommandIcon, Menu, X } from "lucide-react";

import { profile, sections } from "../../../content/profile";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { useCommandPalette } from "./command-palette";

const navSections = sections.filter((s) => s.id !== "home");

function hrefFor(id: string) {
  return id === "home" ? "/" : `/#${id}`;
}

export function SiteNav() {
  const { open: openPalette } = useCommandPalette();
  const [active, setActive] = React.useState("home");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [avatarOk, setAvatarOk] = React.useState(true);

  React.useEffect(() => {
    const ids = sections.map((s) => s.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong flex h-14 w-full max-w-4xl items-center gap-1 rounded-full pl-2 pr-3"
        aria-label="Primary"
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-[var(--glass)]"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] font-mono text-sm font-bold text-[var(--accent-fg)] shadow-[var(--shadow-glow)] ring-1 ring-[var(--border-strong)]">
            {avatarOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/photo.jpg"
                alt={profile.name}
                className="h-full w-full object-cover object-top"
                onError={() => setAvatarOk(false)}
              />
            ) : (
              profile.initials
            )}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight lg:block">
            {profile.name}
          </span>
        </Link>

        {/* Desktop links with sliding active pill */}
        <ul className="mx-auto hidden items-center md:flex">
          {navSections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} className="relative">
                <a
                  href={hrefFor(s.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative z-10 block rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive ? "text-[var(--fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]",
                  )}
                >
                  {s.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-[var(--glass-strong)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right cluster */}
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu (K)"
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)] sm:flex"
          >
            <CommandIcon className="size-3.5" aria-hidden />
            <span className="font-mono">K</span>
          </button>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--glass)] hover:text-[var(--fg)] md:flex"
          >
            <GithubIcon className="size-4" aria-hidden />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--glass)] hover:text-[var(--fg)] md:flex"
          >
            <LinkedinIcon className="size-4" aria-hidden />
          </a>
          <ThemeToggle />
          <Button asChild size="sm" variant="accent" className="hidden md:inline-flex">
            <a href="/resume">Résumé</a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-strong absolute top-20 mx-3 w-[calc(100%-1.5rem)] max-w-sm rounded-3xl p-3 md:hidden"
          >
            <ul className="flex flex-col">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={hrefFor(s.id)}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-3 py-3 text-base text-[var(--fg)] transition-colors hover:bg-[var(--glass)]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="mt-1 flex items-center gap-2 px-1 pt-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)]"
                >
                  <GithubIcon className="size-4" aria-hidden />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)]"
                >
                  <LinkedinIcon className="size-4" aria-hidden />
                </a>
                <Button asChild variant="accent" size="sm" className="ml-auto">
                  <a href="/resume" onClick={() => setMenuOpen(false)}>
                    Résumé
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
