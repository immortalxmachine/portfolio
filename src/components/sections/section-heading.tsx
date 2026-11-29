import { Reveal } from "@/components/site/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="text-gradient mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[var(--muted)] sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
