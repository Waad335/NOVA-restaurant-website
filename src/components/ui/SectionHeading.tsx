"use client";

import { motion } from "framer-motion";
import { SplitText } from "./SplitText";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeading({ label, title, intro, align = "left", className, id }: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn("mb-5 inline-flex items-center gap-3 text-sm font-medium text-lavender", center && "justify-center")}
      >
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-violet to-cyan" />
        {label}
      </motion.p>
      <SplitText
        as="h2"
        text={title}
        className="font-display text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[0.98] text-cloud"
      />
      {intro && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={cn("mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg", center && "mx-auto")}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
