import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono transition-colors",
  {
    variants: {
      variant: {
        default: "border-[var(--border)] bg-[var(--glass)] text-[var(--muted)] backdrop-blur-sm",
        solid: "border-transparent bg-[var(--fg)] text-[var(--bg)]",
        accent:
          "border-[color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[var(--accent-soft)] text-[var(--fg)]",
        muted: "border-transparent bg-[var(--glass-strong)] text-[var(--fg)]",
      },
      size: {
        sm: "px-2 py-0.5 text-[0.68rem]",
        md: "px-2.5 py-1 text-xs",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size, className }))} {...props} />;
}

export { badgeVariants };
