"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, CalendarCheck, UtensilsCrossed } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { FloatingLeaf, HeroEmblem } from "@/components/hero/HeroEmblem";
import { DemoNote } from "@/components/ui/DemoNote";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NovaImage } from "@/components/ui/NovaImage";
import { SplitText } from "@/components/ui/SplitText";
import { SITE } from "@/data/site";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { useIntroDone } from "@/lib/intro";
import { scrollToSection } from "@/lib/scroll";

const STATS = [
  { value: "9", label: "course tasting journey" },
  { value: "42", label: "seats under the dome" },
  { value: "1", label: "kitchen on the 42nd floor" },
];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const reduced = useReducedMotion();

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const imageX = useTransform(sx, (v) => v * -18);
  const imageY = useTransform(sy, (v) => v * -14);
  const glowX = useTransform(sx, (v) => v * 60);
  const glowY = useTransform(sy, (v) => v * 40);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -90]);
  const portalY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      ref={section}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-10 pt-28 sm:pt-32"
    >
      {/* ── Background layers ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="nova-grid absolute inset-0 opacity-70" />
        <motion.div style={{ x: glowX, y: glowY }} className="absolute inset-0">
          <div className="absolute -left-[10%] top-[10%] size-[46vmax] rounded-full bg-lavender/15 blur-[120px] motion-safe:animate-drift" />
          <div className="absolute right-[-8%] top-[30%] size-[34vmax] rounded-full bg-cyan/10 blur-[120px] motion-safe:animate-drift-slow" />
          <div className="absolute bottom-[-20%] left-[30%] size-[30vmax] rounded-full bg-violet/10 blur-[120px] motion-safe:animate-drift" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-space" />
      </div>

      {/* Mobile: photo as a dim backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 lg:hidden">
        <NovaImage src="/images/hero-salmon.jpg" alt="" fill sizes="100vw" className="object-cover object-[60%_center] opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-space/70 via-space/60 to-space" />
      </div>

      {/* ── Portal image (desktop) ── */}
      <motion.div
        key={reduced ? "static" : "animated"}
        style={{ y: portalY }}
        initial={reduced ? false : { clipPath: "inset(100% 0 0 0 round 999px 999px 40px 40px)" }}
        animate={
          introDone || reduced
            ? { clipPath: "inset(0% 0 0 0 round 999px 999px 40px 40px)" }
            : { clipPath: "inset(100% 0 0 0 round 999px 999px 40px 40px)" }
        }
        transition={{ duration: 1.6, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        className="absolute right-[4vw] top-[13vh] hidden h-[74vh] w-[min(32vw,520px)] overflow-hidden lg:block"
      >
        <motion.div style={{ x: imageX, y: imageY }} className="absolute -inset-8">
          <NovaImage
            src="/images/hero-salmon.jpg"
            alt="Glazed salmon on a black plate, NOVA's Orbit Salmon"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[58%_center]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-cloud/75 via-transparent to-transparent" />
        <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-cloud/15" />
        <p className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-medium text-space/90">
          <span>Orbit Salmon · Signature</span>
          <span className="tabular-nums">No. 02</span>
        </p>
      </motion.div>

      {/* ── Restaurant seal + drifting leaves ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
        animate={introDone ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.6, rotate: -40 }}
        transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: portalY }}
        className="pointer-events-none absolute bottom-[21vh] right-4 z-10 size-28 sm:size-36 lg:bottom-auto lg:right-[calc(4vw_+_min(32vw,520px)_-_96px)] lg:top-[calc(87vh_-_250px)] lg:size-48"
      >
        <HeroEmblem sx={sx} sy={sy} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ duration: 1.6, delay: 1.1 }}
        style={{ y: portalY }}
        className="pointer-events-none absolute inset-0"
      >
        <FloatingLeaf sx={sx} sy={sy} depth={-40} tone="brass" className="right-[3vw] top-[9vh] hidden size-14 lg:block" />
        <FloatingLeaf sx={sx} sy={sy} depth={55} flip className="right-[calc(4vw_+_min(32vw,520px)_-_28px)] top-[17vh] hidden size-16 lg:block" />
        <FloatingLeaf sx={sx} sy={sy} depth={70} className="bottom-[5vh] right-[2vw] hidden size-20 lg:block" />
        <FloatingLeaf sx={sx} sy={sy} depth={30} tone="brass" flip className="right-5 top-24 size-10 lg:hidden" />
      </motion.div>

      {/* ── Copy ── */}
      <motion.div style={{ y: contentY, opacity: fade }} className="container-nova relative flex flex-1 flex-col justify-center">
        <motion.div {...reveal(0.1)}>
          <DemoNote>{SITE.demoNotice}</DemoNote>
        </motion.div>

        <h1
          id="hero-title"
          aria-label="Enter a new dimension of taste."
          className="mt-8 max-w-[15ch] font-display text-[clamp(1.9rem,8.4vw,6.6rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] lg:max-w-[9ch] lg:text-[clamp(3rem,5.5vw,6rem)]"
        >
          <SplitText text="Enter a new" play={introDone} delay={0.15} className="block" />
          <SplitText
            text="dimension"
            play={introDone}
            delay={0.3}
            className="block text-transparent [-webkit-text-stroke:1.5px_var(--color-cyan)]"
          />
          <SplitText text="of taste." play={introDone} delay={0.45} className="block" />
        </h1>

        <motion.p {...reveal(0.7)} className="mt-8 max-w-md text-lg leading-relaxed text-mist sm:text-xl">
          An extraordinary dining experience where culinary art meets the future.
        </motion.p>

        <motion.div {...reveal(0.85)} className="mt-10 flex flex-wrap items-center gap-3">
          <MagneticButton onClick={() => scrollToSection("menu")}>
            <UtensilsCrossed className="size-4" aria-hidden="true" />
            Explore Menu
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => scrollToSection("reservations")}>
            <CalendarCheck className="size-4" aria-hidden="true" />
            Reserve Your Table
          </MagneticButton>
        </motion.div>

        <motion.ul {...reveal(1)} className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-cloud/10 pt-6">
          {STATS.map((s) => (
            <li key={s.label}>
              <span className="block font-display text-2xl font-bold text-cloud sm:text-3xl">{s.value}</span>
              <span className="mt-1 block text-xs leading-snug text-mist sm:text-sm">{s.label}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("menu")}
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ delay: 1.3, duration: 1 }}
        data-cursor="hover"
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs text-mist transition hover:text-cloud md:flex"
        aria-label="Scroll to the menu"
      >
        <span className="relative flex h-11 w-7 justify-center rounded-full border border-cloud/25 pt-2 transition group-hover:border-cyan">
          <span className="h-2 w-1 rounded-full bg-cyan motion-safe:animate-scroll-dot" />
        </span>
        <span className="flex items-center gap-1">
          Scroll to explore <ArrowDownRight className="size-3.5" aria-hidden="true" />
        </span>
      </motion.button>
    </section>
  );
}
