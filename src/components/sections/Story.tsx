"use client";

import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { NovaImage } from "@/components/ui/NovaImage";
import { STORY_STATS } from "@/data/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MANIFESTO =
  "NOVA began with a simple question: what would dinner taste like if a kitchen and an observatory shared the same roof? Every plate is our answer, made with fire, light and patience.";

export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Manifesto words light up as you read down the page
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: "[data-manifesto]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );

        // Image mask reveal + inner parallax
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((frame) => {
          const img = frame.querySelector("[data-parallax]");
          gsap.fromTo(
            frame,
            { clipPath: "inset(18% 12% 18% 12% round 40px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              ease: "power2.out",
              scrollTrigger: { trigger: frame, start: "top 90%", end: "top 35%", scrub: 1 },
            },
          );
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -12, scale: 1.18 },
              {
                yPercent: 12,
                scale: 1.18,
                ease: "none",
                scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} aria-labelledby="story-title" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-15%] top-[30%] size-[40vmax] rounded-full bg-cyan/10 blur-[140px] motion-safe:animate-drift-slow" />
      </div>

      <div className="container-nova">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 text-sm font-medium text-lavender"
        >
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-violet to-cyan" />
          Our story
        </motion.p>

        <h2 id="story-title" className="sr-only">
          Our story
        </h2>
        <p
          data-manifesto
          className="mt-8 max-w-5xl font-display text-[clamp(1.9rem,4.4vw,4.1rem)] font-semibold leading-[1.08] text-cloud"
        >
          {MANIFESTO.split(" ").map((word, i) => (
            <span key={i} data-word className="inline">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[16/11] lg:col-span-7">
            <div data-parallax className="absolute inset-0">
              <NovaImage
                src="/images/story-interior.jpg"
                alt="NOVA's dining room: dark wood, leather chairs and golden screens"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-space/60 via-transparent to-violet/10" />
            <p className="absolute bottom-5 left-5 rounded-full bg-space/70 px-3 py-1.5 text-xs text-cloud/80 backdrop-blur">
              The dining room, level 42
            </p>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-lg leading-relaxed text-mist"
            >
              <p>
                Chef <span className="text-cloud">Layla Noor</span> (a fictional founder for this demo) trained in classical
                kitchens before falling for the science of flavour: fermentation, smoke, low-temperature cooking and the
                way light changes how we taste.
              </p>
              <p>
                NOVA is where both worlds meet. A forty-two-seat room above the city, a hydroponic herb wall, and a
                tasting journey that moves from raw and bright to smoke and fire, ending with something sweet and
                cool.
              </p>
            </motion.div>

            <div data-reveal className="relative aspect-[16/10] overflow-hidden rounded-[28px]">
              <div data-parallax className="absolute inset-0">
                <NovaImage
                  src="/images/signature-garden.jpg"
                  alt="A plated starter served at a candlelit table"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid gap-6 border-t border-cloud/10 pt-10 sm:grid-cols-3">
          {STORY_STATS.map((stat, i) => (
            <motion.li
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block font-display text-6xl font-bold text-gradient">{stat.value}</span>
              <span className="mt-2 block text-mist">{stat.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
