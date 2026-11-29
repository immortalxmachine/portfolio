"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/** Soft accent glow that trails the pointer (desktop flourish). Does nothing on
 *  touch devices (no mousemove) or under reduced-motion. */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.6 });

  React.useEffect(() => {
    if (reduce) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
    >
      <div
        className="h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.45] blur-2xl dark:mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 34%, transparent), transparent 64%)",
        }}
      />
    </motion.div>
  );
}
