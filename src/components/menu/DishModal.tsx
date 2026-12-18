"use client";

import { CalendarCheck, Clock, Heart, Leaf, ShieldAlert, Wine } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { NovaImage } from "@/components/ui/NovaImage";
import { CATEGORY_LABEL, type MenuItem } from "@/data/menu";
import { cn, formatPrice } from "@/lib/utils";

interface DishModalProps {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onReserve: () => void;
}

export function DishModal({ item, open, onClose, favorite, onToggleFavorite, onReserve }: DishModalProps) {
  return (
    <Modal open={open && !!item} onClose={onClose} title={item ? `${item.name} details` : "Dish details"}>
      {item && (
        <div className="grid md:grid-cols-[1.05fr_1fr]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[560px]">
            <NovaImage
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 768px) 460px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-space-2 via-transparent to-violet/10 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-space-2" />
          </div>

          <div className="relative p-6 sm:p-9">
            <p className="text-sm font-medium text-lavender">{CATEGORY_LABEL[item.category]}</p>
            <h3 className="mt-2 pr-12 font-display text-3xl font-bold leading-tight text-cloud sm:text-4xl">{item.name}</h3>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-cyan">{formatPrice(item.price)}</p>

            <p className="mt-6 leading-relaxed text-mist">{item.story}</p>

            <dl className="mt-7 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-cloud/10 p-4">
                <dt className="flex items-center gap-2 text-mist">
                  <Clock className="size-4 text-lavender" aria-hidden="true" /> Prep time
                </dt>
                <dd className="mt-1 font-semibold text-cloud">{item.prepMinutes} min</dd>
              </div>
              <div className="rounded-2xl border border-cloud/10 p-4">
                <dt className="flex items-center gap-2 text-mist">
                  <Wine className="size-4 text-lavender" aria-hidden="true" /> Pairs with
                </dt>
                <dd className="mt-1 font-semibold text-cloud">{item.pairing ?? "Ask your host"}</dd>
              </div>
            </dl>

            <h4 className="mt-7 flex items-center gap-2 font-sans text-sm font-semibold text-cloud">
              <Leaf className="size-4 text-cyan" aria-hidden="true" /> Ingredients
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.ingredients.map((ing) => (
                <li key={ing} className="rounded-full bg-cloud/5 px-3 py-1.5 text-xs text-cloud ring-1 ring-cloud/10">
                  {ing}
                </li>
              ))}
            </ul>

            <p className="mt-5 flex items-start gap-2 text-sm text-mist">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden="true" />
              <span>
                <span className="font-semibold text-cloud">Allergens: </span>
                {item.allergens.length ? item.allergens.join(", ") : "None of the major allergens"}
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onToggleFavorite(item.id)}
                aria-pressed={favorite}
                data-autofocus
                data-cursor="hover"
                className={cn(
                  "inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition",
                  favorite ? "bg-violet text-space" : "border border-cloud/15 text-cloud hover:border-lavender",
                )}
              >
                <Heart className={cn("size-4", favorite && "fill-current")} aria-hidden="true" />
                {favorite ? "Saved to favorites" : "Add to favorites"}
              </button>
              <button
                type="button"
                onClick={onReserve}
                data-cursor="hover"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cloud px-5 text-sm font-semibold text-space transition hover:bg-violet"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                Reserve a table
              </button>
            </div>

            <p className="mt-6 text-xs text-mist/80">
              Demo menu: this dish and its price are fictional{item.image.isRender ? "; the image is an illustrated render" : ""}.
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
