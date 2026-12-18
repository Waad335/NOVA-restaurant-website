"use client";

import { motion, type Variants } from "framer-motion";
import { createElement } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

interface SplitTextProps {
  text: string;
  as?: keyof typeof TAGS;
  className?: string;
  /** Split into words (default) or characters */
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  /** When provided, the animation is controlled; otherwise it plays on scroll into view. */
  play?: boolean;
  /** Extra classes for each word wrapper */
  wordClassName?: string;
}

const item: Variants = {
  hidden: { y: "115%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Accessible split-text reveal: screen readers get the full sentence through
 * aria-label while each word/char slides up from behind a mask.
 */
export function SplitText({
  text,
  as = "span",
  className,
  by = "word",
  delay = 0,
  stagger,
  play,
  wordClassName,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) return createElement(as, { className }, text);

  const container: Variants = {
    hidden: {},
    show: {
      transition: { delayChildren: delay, staggerChildren: stagger ?? (by === "char" ? 0.025 : 0.07) },
    },
  };

  const controlled = typeof play === "boolean";
  const MotionTag = TAGS[as];

  return (
    <MotionTag
      className={className}
      aria-label={text}
      variants={container}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
    >
      {words.map((word, wi) => (
        <span
          key={`${word}-${wi}`}
          aria-hidden="true"
          className={cn("inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom", wordClassName)}
        >
          {by === "word" ? (
            <motion.span className="inline-block origin-bottom-left will-change-transform" variants={item}>
              {word}
            </motion.span>
          ) : (
            [...word].map((char, ci) => (
              <motion.span key={ci} className="inline-block will-change-transform" variants={item}>
                {char}
              </motion.span>
            ))
          )}
          {wi < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </MotionTag>
  );
}
