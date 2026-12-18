"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { markIntroDone } from "@/lib/intro";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { LogoMark } from "./Logo";

const LETTERS = ["N", "O", "V", "A"];
const SEEN_KEY = "nova:intro-seen";

/**
 * Cinematic preloader. The counter follows real progress (fonts + window load)
 * but never runs faster than a short minimum, so it reads as intentional.
 * Shorter on repeat visits in the same tab; skippable; reduced-motion aware.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const finished = useRef(false);

  useEffect(() => {
    lockScroll();
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable: play the full intro */
    }

    // Read the media query directly: the hook's first client render still reports the server value
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = prefersReduced ? 350 : seen ? 1100 : 2300;
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let fonts = false;
    fontsReady.then(() => (fonts = true));

    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / minDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      // Hold at 90% until the page has actually finished loading
      const ceiling = loaded && fonts ? 100 : 90;
      const value = Math.min(ceiling, Math.round(eased * 100));
      setProgress(value);
      if (value >= 100) {
        window.setTimeout(() => finish(), prefersReduced ? 0 : 250);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Safety net: never trap anyone behind the loader
    const failSafe = window.setTimeout(() => finish(), 7000);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failSafe);
      window.removeEventListener("load", onLoad);
      if (!finished.current) unlockScroll();
    };
  }, []);

  function finish() {
    if (finished.current) return;
    finished.current = true;
    setProgress(100);
    setVisible(false);
    unlockScroll();
    markIntroDone();
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          data-preloader
          className="nova-preloader theme-forest fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-space"
          exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: reduced ? 0.3 : 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient light */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 size-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/15 blur-[120px]" />
            <div className="absolute left-[60%] top-[40%] size-[30vmax] rounded-full bg-cyan/10 blur-[100px]" />
          </div>

          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -40 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8"
          >
            <LogoMark className="size-16" />
            {!reduced && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-[-14px] rounded-full border border-dashed border-lavender/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, ease: "linear", repeat: Infinity }}
              />
            )}
          </motion.div>

          <p className="relative flex font-display text-[clamp(3.5rem,14vw,9rem)] font-extrabold leading-none tracking-[0.12em]" aria-hidden="true">
            {LETTERS.map((letter, i) => (
              <span key={letter} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block text-gradient"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </p>

          <div className="relative mt-10 w-[min(320px,70vw)]">
            <div className="h-px w-full bg-cloud/10">
              <div
                className="h-px bg-gradient-to-r from-violet via-lavender to-cyan shadow-[0_0_12px_rgba(214,180,124,.7)] transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-mist">
              <span>Calibrating the kitchen</span>
              <span className="tabular-nums text-cloud" role="status" aria-live="polite">
                {progress}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-8 right-8 rounded-full border border-cloud/15 px-5 py-2.5 text-sm text-mist transition hover:border-cyan hover:text-cloud"
          >
            Skip intro
          </button>
          <span className="sr-only">Loading the NOVA experience</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
