"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { DemoNote } from "@/components/ui/DemoNote";
import { TESTIMONIALS } from "@/data/content";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const INTERVAL = 6500;

export function Testimonials() {
  const reduced = useReducedMotion();
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const total = TESTIMONIALS.length;
  const autoplay = !reduced && !paused && !hovered;

  const go = (step: number) => setState(([i]) => [(i + step + total) % total, step]);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => setState(([i]) => [(i + 1) % total, 1]), INTERVAL);
    return () => window.clearInterval(id);
  }, [autoplay, total]);

  const t = TESTIMONIALS[index];

  return (
    <section id="testimonials" aria-label="Guest notes" className="theme-forest relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="nova-grid absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-1/2 size-[50vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/10 blur-[140px]" />
      </div>

      <div
        className="container-nova"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-3 text-sm font-medium text-lavender">
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-violet to-cyan" />
            Guest notes
          </p>
          <DemoNote className="mt-5">Fictional demo reviews, written to show the layout. Not real customers.</DemoNote>
        </div>

        <div
          className="relative mx-auto mt-12 min-h-[340px] max-w-4xl sm:min-h-[300px]"
          role="group"
          aria-roledescription="carousel"
          aria-label="Demo reviews"
        >
          <Quote aria-hidden="true" className="absolute -top-4 left-1/2 size-16 -translate-x-1/2 text-violet/30" />
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.figure
              key={t.id}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 60, filter: "blur(8px)" }),
                center: { opacity: 1, x: 0, filter: "blur(0px)" },
                exit: (d: number) => ({ opacity: 0, x: d * -60, filter: "blur(8px)" }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pt-14 text-center"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
            >
              <div className="flex justify-center gap-1" aria-label={`${t.rating} out of 5 stars`} role="img">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    aria-hidden="true"
                    className={cn("size-4", i < t.rating ? "fill-cyan text-cyan" : "text-cloud/20")}
                  />
                ))}
              </div>
              <blockquote className="mt-7 font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-semibold leading-[1.18] text-cloud">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan font-display text-sm font-bold text-space"
                >
                  {t.name.split(" ").pop()?.[0]}
                </span>
                <span className="text-left">
                  <span className="block font-semibold text-cloud">{t.name}</span>
                  <span className="block text-sm text-mist">{t.detail}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            data-cursor="hover"
            className="grid size-12 place-items-center rounded-full border border-cloud/15 text-cloud transition hover:border-cyan hover:bg-cyan/10"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`Show review ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="grid h-11 w-7 place-items-center"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-500",
                    i === index ? "w-6 bg-cyan" : "w-1.5 bg-cloud/30",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            data-cursor="hover"
            className="grid size-12 place-items-center rounded-full border border-cloud/15 text-cloud transition hover:border-cyan hover:bg-cyan/10"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume automatic rotation" : "Pause automatic rotation"}
              className="ml-2 grid size-12 place-items-center rounded-full text-mist transition hover:text-cloud"
            >
              {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
