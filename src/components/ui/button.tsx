import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--fg)] text-[var(--bg)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]",
        accent:
          "text-[var(--accent-fg)] bg-[linear-gradient(100deg,var(--accent),var(--accent-2))] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]",
        glass:
          "glass text-[var(--fg)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))]",
        outline:
          "border border-[var(--border-strong)] text-[var(--fg)] hover:-translate-y-0.5 hover:bg-[var(--glass)]",
        ghost: "text-[var(--fg)] hover:bg-[var(--glass)]",
        link: "text-[var(--fg)] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-5",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
