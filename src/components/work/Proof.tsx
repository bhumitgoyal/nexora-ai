"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useMotionPreference";
import { cn } from "@/lib/utils";
import type { Shot } from "@/content/workVisuals";

type ProofProps = {
  shot: Shot;
  /** Mono caption printed in the sheet's margin, e.g. "Proof 01". */
  label?: string;
  rotate?: number;
  /** Scroll drift in px; give overlapping sheets different values for depth. */
  drift?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

// A real screen, printed as a press proof: paper margin, crop marks, a slight
// skew on the table. Drifts a little as you scroll past.
export function Proof({ shot, label, rotate = 0, drift = 0, priority, sizes = "(min-width: 1024px) 55vw, 100vw", className }: ProofProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);

  return (
    <div ref={ref} className={className}>
      <motion.figure
        style={{ y: still ? 0 : y, rotate }}
        className="sheet relative border-2 border-[var(--color-border)] p-2 shadow-[var(--shadow-hard-lg)] md:p-3"
      >
        <CropMarks />
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.portrait ? 764 : shot.phone ? 780 : 1600}
          height={shot.portrait ? 844 : shot.phone ? 1688 : 1000}
          sizes={sizes}
          priority={priority}
          className={cn("block w-full border border-[var(--color-border)] object-cover object-top", shot.portrait ? "aspect-[764/844]" : shot.phone ? "aspect-[780/1400]" : "aspect-[16/10]")}
        />
        {label ? (
          <figcaption className="eyebrow flex items-center gap-2 pt-2 text-[var(--color-fg-muted)] md:pt-3">
            <span aria-hidden className="size-1.5 bg-[var(--color-brand)]" />
            {label}
          </figcaption>
        ) : null}
      </motion.figure>
    </div>
  );
}

function CropMarks() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-4 hidden md:block">
      {["left-0 top-0 border-b-2 border-r-2", "right-0 top-0 border-b-2 border-l-2", "bottom-0 left-0 border-r-2 border-t-2", "bottom-0 right-0 border-l-2 border-t-2"].map((c) => (
        <span key={c} className={cn("absolute size-3 border-current opacity-60", c)} />
      ))}
    </span>
  );
}
