"use client";

import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { NovaImage } from "@/components/ui/NovaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SIGNATURE_DISHES } from "@/data/content";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Desktop: a pinned, scroll-scrubbed stage. Each scroll step wipes the next
 * dish image up from below (clip-path mask) while the previous one recedes,
 * and the copy cross-fades. Mobile / reduced motion: a simple stacked story.
 */
export function SignatureExperience() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = root.current?.querySelector<HTMLElement>("[data-stage]");
        if (!stage) return;
        const images = gsap.utils.toArray<HTMLElement>("[data-sig-image]", stage);
        const inner = gsap.utils.toArray<HTMLElement>("[data-sig-inner]", stage);
        const copies = gsap.utils.toArray<HTMLElement>("[data-sig-copy]", stage);
        const bars = gsap.utils.toArray<HTMLElement>("[data-sig-bar]", stage);
        const steps = images.length - 1;

        gsap.set(images.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(copies.slice(1), { autoAlpha: 0, y: 60 });
        gsap.set(bars, { scaleX: 0 });
        gsap.set(bars[0], { scaleX: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${window.innerHeight * steps * 1.1}`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 1 / steps, duration: { min: 0.3, max: 0.8 }, ease: "power2.inOut" },
            invalidateOnRefresh: true,
          },
        });

        for (let i = 1; i <= steps; i++) {
          const at = i - 1;
          tl.to(images[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, at)
            .fromTo(inner[i], { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1 }, at)
            .to(inner[i - 1], { scale: 1.12, yPercent: -6, duration: 1 }, at)
            .to(copies[i - 1], { autoAlpha: 0, y: -60, duration: 0.45 }, at)
            .to(copies[i], { autoAlpha: 1, y: 0, duration: 0.45 }, at + 0.55)
            .to(bars[i], { scaleX: 1, duration: 1 }, at);
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} aria-label="Signature experience" className="theme-forest relative bg-space">
      <div className="container-nova pb-14 pt-28 sm:pt-36">
        <SectionHeading
          label="The signature experience"
          title="Three dishes. One journey."
          intro="Our tasting journey is built around three signature moments. Keep scrolling to travel through them."
        />
      </div>

      {/* ── Desktop pinned stage ── */}
      <div data-stage className={cn("relative h-screen overflow-hidden", reduced ? "hidden" : "hidden lg:block")}>
        <div className="container-nova grid h-full grid-cols-[1.25fr_1fr] items-center gap-14 py-[10vh]">
          <div className="relative h-full overflow-hidden rounded-[36px] ring-1 ring-cloud/10">
            {SIGNATURE_DISHES.map((dish, i) => (
              <div key={dish.id} data-sig-image className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                <div data-sig-inner className="absolute inset-0 will-change-transform">
                  <NovaImage src={dish.image.src} alt={dish.image.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-space/60 via-transparent to-transparent" />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[36px] ring-1 ring-inset ring-cloud/10" />
          </div>

          <div className="relative h-[60%]">
            {SIGNATURE_DISHES.map((dish) => (
              <article key={dish.id} data-sig-copy className="absolute inset-0 flex flex-col justify-center">
                <p className="font-display text-6xl font-extrabold text-gradient" aria-hidden="true">
                  {dish.index}.
                </p>
                <p className="mt-6 text-sm font-medium text-cyan">{dish.kicker}</p>
                <h3 className="mt-3 font-display text-[clamp(2.6rem,4.6vw,4.6rem)] font-bold leading-[0.95] text-cloud">
                  {dish.name}
                </h3>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">{dish.copy}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {dish.notes.map((note) => (
                    <li key={note} className="rounded-full border border-cloud/12 px-3.5 py-1.5 text-sm text-cloud/90">
                      {note}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="container-nova absolute inset-x-0 bottom-[4vh] flex gap-3">
          {SIGNATURE_DISHES.map((dish) => (
            <div key={dish.id} className="flex-1">
              <div className="h-px w-full overflow-hidden bg-cloud/10">
                <div data-sig-bar className="h-px origin-left bg-gradient-to-r from-violet to-cyan" />
              </div>
              <p className="mt-2 text-xs text-mist">
                {dish.index} · {dish.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile / reduced-motion stacked layout ── */}
      <div className={cn("container-nova space-y-20 pb-28", reduced ? "block" : "lg:hidden")}>
        {SIGNATURE_DISHES.map((dish, i) => (
          <article key={dish.id} className="grid gap-8 md:grid-cols-2 md:items-center">
            <motion.div
              key={reduced ? "static" : "animated"}
              initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0% round 28px)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className={cn("relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[4/3]", i % 2 === 1 && "md:order-2")}
            >
              <NovaImage src={dish.image.src} alt={dish.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-space/70 via-transparent to-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-medium text-cyan">
                {dish.index} · {dish.kicker}
              </p>
              <h3 className="mt-3 font-display text-4xl font-bold leading-none text-cloud sm:text-5xl">{dish.name}</h3>
              <p className="mt-5 leading-relaxed text-mist">{dish.copy}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {dish.notes.map((note) => (
                  <li key={note} className="rounded-full border border-cloud/12 px-3 py-1.5 text-sm text-cloud/90">
                    {note}
                  </li>
                ))}
              </ul>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}
