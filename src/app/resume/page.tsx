import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";

import { profile } from "../../../content/profile";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name} — ${profile.roleLine}.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="container-page pb-20 pt-28 md:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">Résumé</h1>
          <p className="mt-1.5 text-[var(--muted)]">
            {profile.name} — {profile.roleLine}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="accent">
            <a href={profile.resumePath} download>
              <Download className="size-4" aria-hidden />
              Download PDF
            </a>
          </Button>
          <Button asChild variant="glass">
            <a href={profile.resumePath} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4" aria-hidden />
              Open in new tab
            </a>
          </Button>
        </div>
      </div>

      <div className="glass mt-6 overflow-hidden rounded-3xl p-1.5">
        <object
          data={`${profile.resumePath}#view=FitH`}
          type="application/pdf"
          className="h-[80vh] w-full rounded-2xl"
          aria-label={`Résumé of ${profile.name}`}
        >
          <div className="flex flex-col items-center justify-center gap-3 p-16 text-center">
            <p className="text-[var(--muted)]">
              Your browser can’t display the PDF inline.
            </p>
            <Button asChild variant="accent">
              <a href={profile.resumePath} download>
                <Download className="size-4" aria-hidden />
                Download the résumé
              </a>
            </Button>
          </div>
        </object>
      </div>
    </div>
  );
}
