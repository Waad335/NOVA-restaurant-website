"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useCallback, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { NovaImage } from "@/components/ui/NovaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { GALLERY_IMAGES } from "@/data/content";
import { cn } from "@/lib/utils";

const SPAN: Record<string, string> = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  square: "",
};

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const total = GALLERY_IMAGES.length;
  const current = GALLERY_IMAGES[index];

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((i) => (i + step + total) % total);
    },
    [total],
  );

  const jump = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setDirection(-1);
        setIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setDirection(1);
        setIndex(total - 1);
      }
    },
    [go, total],
  );

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section id="gallery" aria-label="Gallery" className="relative py-28 sm:py-36">
      <div className="container-nova">
        <SectionHeading
          label="Gallery"
          title="Inside the orbit"
          intro="Moments from the room, the pass and the bar. Select any image to open it full screen, then use the arrow keys or swipe."
        />

        <ul className="mt-14 grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-4">
          {GALLERY_IMAGES.map((image, i) => (
            <motion.li
              key={image.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={cn(SPAN[image.span])}
            >
              <TiltCard max={5} className="group h-full rounded-[24px]">
                <button
                  type="button"
                  onClick={() => {
                    setDirection(0);
                    setIndex(i);
                    setOpen(true);
                  }}
                  data-cursor="hover"
                  aria-label={`Open image ${i + 1} of ${total}: ${image.caption}`}
                  className="relative block size-full overflow-hidden rounded-[24px] ring-1 ring-cloud/10"
                >
                  <NovaImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-cloud/80 via-cloud/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-left">
                    <span className="translate-y-1 font-display text-lg font-semibold text-space transition duration-500 group-hover:translate-y-0">
                      {image.caption}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-space/20 text-space opacity-0 backdrop-blur transition duration-500 group-hover:opacity-100">
                      <Expand className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </TiltCard>
            </motion.li>
          ))}
        </ul>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Gallery: ${current.caption}`}
        variant="fullscreen"
        onKeyDown={onKeyDown}
        className="bg-space/95"
      >
        <div className="flex h-full flex-col px-4 pb-6 pt-20 sm:px-10">
          <div className="relative flex-1 overflow-hidden" aria-live="polite">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.figure
                key={current.id}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 120, scale: 0.96 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -120, scale: 0.96 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="absolute inset-0 flex cursor-grab flex-col active:cursor-grabbing"
              >
                <div className="relative flex-1">
                  <div aria-hidden="true" className="absolute inset-0 m-auto size-10 animate-spin rounded-full border-2 border-cloud/10 border-t-cyan" />
                  <NovaImage
                    src={current.src}
                    alt={current.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 80vw, 100vw"
                    className="object-contain"
                    draggable={false}
                  />
                </div>
                <figcaption className="mt-4 text-center">
                  <span className="font-display text-xl font-semibold text-cloud">{current.caption}</span>
                  <span className="ml-3 text-sm tabular-nums text-mist">
                    {index + 1} / {total}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              data-cursor="hover"
              className="absolute left-0 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-space/70 text-cloud ring-1 ring-cloud/15 backdrop-blur transition hover:bg-violet hover:text-space"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              data-cursor="hover"
              className="absolute right-0 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-space/70 text-cloud ring-1 ring-cloud/15 backdrop-blur transition hover:bg-violet hover:text-space"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="no-scrollbar mx-auto mt-5 flex max-w-full gap-2 overflow-x-auto pb-1" aria-label="Thumbnails">
            {GALLERY_IMAGES.map((image, i) => (
              <li key={image.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Show image ${i + 1}: ${image.caption}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "relative block h-14 w-20 overflow-hidden rounded-xl transition",
                    i === index ? "ring-2 ring-cyan" : "opacity-50 hover:opacity-100",
                  )}
                >
                  <NovaImage src={image.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-mist">Use ← → to browse · Esc to close</p>
        </div>
      </Modal>
    </section>
  );
}
