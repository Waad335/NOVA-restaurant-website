"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** 0–1, how far the button follows the pointer */
  strength?: number;
  ariaLabel?: string;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-cloud text-space hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,.2),0_18px_50px_-12px_rgba(118,87,255,.7)]",
  ghost: "glass text-cloud hover:bg-white/10",
  outline: "border border-lavender/40 text-cloud hover:border-cyan hover:text-white",
};

/** A button that leans toward the pointer and springs back on leave. */
export function MagneticButton({
  children,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled,
  strength = 0.35,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const finePointer = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = finePointer && !reduced;
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={enabled ? { x, y } : undefined}
      whileTap={{ scale: 0.97 }}
      data-cursor="hover"
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        className,
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </motion.button>
  );
}
