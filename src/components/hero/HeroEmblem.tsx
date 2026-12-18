"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { LogoSprig } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  /** Smoothed pointer position, -0.5 … 0.5 */
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}

/**
 * Restaurant seal: a slowly turning ring of text around a herb sprig, like a
 * stamp on a menu card. Leans with the pointer for a light 3D parallax.
 */
export function HeroEmblem({ sx, sy }: ParallaxProps) {
  const x = useTransform(sx, (v) => v * 36);
  const y = useTransform(sy, (v) => v * 28);
  const rotateX = useTransform(sy, (v) => v * -18);
  const rotateY = useTransform(sx, (v) => v * 18);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, rotateX, rotateY, transformPerspective: 700 }}
      className="relative size-full"
    >
      <div className="absolute inset-0 rounded-full bg-violet shadow-[0_30px_60px_-24px_rgba(23,50,31,.65)]" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full motion-safe:animate-spin-slower">
        <defs>
          <path id="nova-seal-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="fill-space" fontSize="12" fontWeight="700" style={{ fontFamily: "var(--font-sans)" }}>
          <textPath href="#nova-seal-ring" textLength="462" lengthAdjust="spacing">
            SEASONAL TASTING • CHEF&apos;S TABLE • FINE DINING •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[27%] grid place-items-center rounded-full bg-space ring-1 ring-lavender/50">
        <svg viewBox="0 0 40 40" className="size-[72%]">
          <LogoSprig />
        </svg>
      </div>
    </motion.div>
  );
}

const LEAF_PATH = "M8 56C10 30 26 12 56 8 54 36 36 54 8 56Z";

/** A single drifting leaf; `depth` sets how far it moves with the pointer. */
export function FloatingLeaf({
  sx,
  sy,
  depth,
  tone = "green",
  flip,
  className,
}: ParallaxProps & { depth: number; tone?: "green" | "brass"; flip?: boolean; className?: string }) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return (
    <motion.div aria-hidden="true" style={{ x, y }} className={cn("pointer-events-none absolute", className)}>
      <svg
        viewBox="0 0 64 64"
        className={cn("size-full", flip ? "-scale-x-100 motion-safe:animate-float-slow" : "motion-safe:animate-float")}
      >
        <path d={LEAF_PATH} className={tone === "green" ? "fill-violet" : "fill-lavender/80"} />
        <path d="M8 56C22 42 34 28 50 14" className="fill-none stroke-space/70" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
