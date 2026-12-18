"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";
import { forwardRef } from "react";
import { NovaImage } from "@/components/ui/NovaImage";
import { TiltCard } from "@/components/ui/TiltCard";
import { CATEGORY_LABEL, type MenuItem } from "@/data/menu";
import { cn, formatPrice } from "@/lib/utils";

interface MenuCardProps {
  item: MenuItem;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (item: MenuItem) => void;
  index: number;
}

export const MenuCard = forwardRef<HTMLLIElement, MenuCardProps>(function MenuCard(
  { item, favorite, onToggleFavorite, onOpen, index },
  ref,
) {
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="list-none"
    >
      <TiltCard max={6} className="group h-full rounded-[28px]">
        <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-space-2/80 transition-colors duration-500 hover:border-lavender/40">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="relative block aspect-[4/3] overflow-hidden"
            aria-label={`View details for ${item.name}`}
            data-cursor="hover"
            tabIndex={-1}
          >
            <NovaImage
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-space-2 via-transparent to-transparent" />
            {item.image.isRender && (
              <span className="absolute bottom-3 left-4 rounded-full bg-space/70 px-2.5 py-1 text-[11px] text-mist backdrop-blur">
                Illustrated render
              </span>
            )}
          </button>

          <span className="absolute left-4 top-4 rounded-full bg-space/70 px-3 py-1.5 text-xs font-medium text-lavender backdrop-blur">
            {CATEGORY_LABEL[item.category]}
          </span>

          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-pressed={favorite}
            aria-label={favorite ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
            data-cursor="hover"
            className={cn(
              "absolute right-4 top-4 z-30 grid size-11 place-items-center rounded-full backdrop-blur transition",
              favorite ? "bg-violet text-white shadow-[0_0_20px_rgba(118,87,255,.7)]" : "bg-space/60 text-cloud hover:bg-space/90",
            )}
          >
            <motion.span key={String(favorite)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
              <Heart className={cn("size-[18px]", favorite && "fill-current")} aria-hidden="true" />
            </motion.span>
          </button>

          <div className="relative z-10 flex flex-1 flex-col p-6 pt-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold leading-tight text-cloud">{item.name}</h3>
              <p className="shrink-0 pt-0.5 font-semibold tabular-nums text-cyan">{formatPrice(item.price)}</p>
            </div>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-mist">{item.description}</p>
            <div className="mt-auto flex items-center justify-between pt-6">
              <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
                {item.tags.slice(0, 2).map((tag) => (
                  <li key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-mist">
                    {tag}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onOpen(item)}
                data-cursor="hover"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-cloud transition hover:text-cyan"
              >
                Details
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.li>
  );
});
