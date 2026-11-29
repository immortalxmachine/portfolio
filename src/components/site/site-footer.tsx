import { Mail } from "lucide-react";

import { profile } from "../../../content/profile";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const links = [
    { href: profile.links.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ];
  return (
    <footer className="relative mt-10 border-t border-[var(--border)]">
      <div className="container-page py-14">
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
          />
          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-2xl font-semibold tracking-tight">Let’s build something.</p>
              <p className="max-w-sm text-sm text-[var(--muted)]">
                Open to internships and new-grad roles in AI, data and software.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="inline-block pt-1 font-mono text-sm text-[var(--fg)] underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              {links.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--fg)] hover:shadow-[var(--shadow-glow)]"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 text-xs text-[var(--dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Built with Next.js, TypeScript &amp; Framer Motion.
          </p>
          <p>Projects update automatically from GitHub.</p>
        </div>
      </div>
    </footer>
  );
}
