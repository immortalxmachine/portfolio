"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glass surface with a cursor-following radial highlight. Pointer position is
 * written to CSS vars so the glow is pure CSS (cheap). Use for cards.
 */
export function Spotlight({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  const onMove = React.useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      onMouseMove={onMove}
      className={cn(
        "group/spot relative overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-500 group-hover/spot:before:opacity-100 hover:before:opacity-100",
        "before:bg-[radial-gradient(240px_circle_at_var(--mx)_var(--my),color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
