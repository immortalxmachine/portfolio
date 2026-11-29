import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="glass inline-flex items-center rounded-full px-3 py-1 font-mono text-sm uppercase tracking-widest text-[var(--muted)]">
        404
      </p>
      <h1 className="text-gradient mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-pretty text-[var(--muted)]">
        The page you’re looking for doesn’t exist or may have moved. Try the command
        menu (⌘K) or head back home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="accent">
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="glass">
          <Link href="/#projects">View projects</Link>
        </Button>
      </div>
    </div>
  );
}
