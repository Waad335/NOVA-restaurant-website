"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { DishModal } from "@/components/menu/DishModal";
import { MenuCard } from "@/components/menu/MenuCard";
import { DemoNote } from "@/components/ui/DemoNote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORY_LABEL, MENU_CATEGORIES, MENU_ITEMS, type MenuCategory, type MenuItem } from "@/data/menu";
import { useFavorites } from "@/hooks/useFavorites";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type CategoryFilter = MenuCategory | "all";
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const SORTS: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A–Z" },
];

const TABS: { id: CategoryFilter; label: string }[] = [{ id: "all", label: "All" }, ...MENU_CATEGORIES];

function matches(item: MenuItem, query: string) {
  if (!query) return true;
  const haystack = [item.name, item.description, CATEGORY_LABEL[item.category], ...item.ingredients, ...item.tags]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function MenuSection() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const deferredQuery = useDeferredValue(query.trim());

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) map[item.category] = (map[item.category] ?? 0) + 1;
    return map;
  }, []);

  const results = useMemo(() => {
    const list = MENU_ITEMS.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (!favoritesOnly || favorites.includes(item.id)) &&
        matches(item, deferredQuery),
    );
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => a.featured - b.featured);
    }
    return sorted;
  }, [category, favoritesOnly, favorites, deferredQuery, sort]);

  const filtersActive = category !== "all" || !!query || favoritesOnly || sort !== "featured";
  const reset = () => {
    setCategory("all");
    setQuery("");
    setFavoritesOnly(false);
    setSort("featured");
  };

  const open = (item: MenuItem) => {
    setSelected(item);
    setModalOpen(true);
  };

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-20 size-[40vmax] rounded-full bg-violet/10 blur-[140px]" />
      </div>

      <div className="container-nova">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div id="menu-title">
            <SectionHeading
              label="Discover our menu"
              title="Plates from another orbit"
              intro="Sixteen dishes and drinks built around fire, smoke and colour. Filter by course, search by ingredient, and save the ones you want to try."
            />
          </div>
          <DemoNote className="self-start lg:self-end">Demo restaurant: fictional dishes and prices</DemoNote>
        </div>

        {/* ── Toolbar ── */}
        <div className="z-30 mt-14 rounded-3xl glass p-3 lg:sticky lg:top-[92px]">
          <div className="flex flex-col gap-3">
            <div
              role="group"
              aria-label="Filter by category"
              className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1"
            >
              {TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    aria-pressed={active}
                    data-cursor="hover"
                    className={cn(
                      "relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                      active ? "text-space" : "text-mist hover:text-cloud",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-tab"
                        className="absolute inset-0 rounded-full bg-cloud"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">
                      {tab.label}
                      <span className={cn("ml-1.5 text-xs", active ? "text-space/60" : "text-mist/70")}>
                        {counts[tab.id]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-cloud/10 pt-3">
              <label className="relative flex min-w-[min(100%,16rem)] flex-1 items-center">
                <span className="sr-only">Search the menu</span>
                <Search className="pointer-events-none absolute left-4 size-4 text-mist" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes or ingredients"
                  className="h-11 w-full rounded-full border border-cloud/10 bg-space/60 pl-10 pr-10 text-base text-cloud placeholder:text-mist/70 focus:border-cyan focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-1.5 grid size-8 place-items-center rounded-full text-mist hover:bg-cloud/10 hover:text-cloud"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </label>

              <label className="relative flex items-center">
                <span className="sr-only">Sort dishes</span>
                <SlidersHorizontal className="pointer-events-none absolute left-4 size-4 text-mist" aria-hidden="true" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="h-11 appearance-none rounded-full border border-cloud/10 bg-space/60 pl-10 pr-4 text-base text-cloud focus:border-cyan focus:outline-none sm:text-sm"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id} className="bg-space-2">
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => setFavoritesOnly((v) => !v)}
                aria-pressed={favoritesOnly}
                data-cursor="hover"
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition",
                  favoritesOnly ? "bg-violet text-space" : "border border-cloud/10 text-mist hover:text-cloud",
                )}
              >
                <Heart className={cn("size-4", favoritesOnly && "fill-current")} aria-hidden="true" />
                Favorites
                <span className="tabular-nums opacity-80">{favorites.length}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-mist">
          <p aria-live="polite">
            Showing <span className="font-semibold text-cloud">{results.length}</span> of {MENU_ITEMS.length} items
            {category !== "all" && <> in {CATEGORY_LABEL[category]}</>}
            {deferredQuery && <> for “{deferredQuery}”</>}
          </p>
          {filtersActive && (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 hover:text-cloud">
              <RotateCcw className="size-3.5" aria-hidden="true" /> Reset
            </button>
          )}
        </div>

        {/* ── Grid ── */}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((item, i) => (
              <MenuCard
                key={item.id}
                item={item}
                index={i}
                favorite={isFavorite(item.id)}
                onToggleFavorite={toggleFavorite}
                onOpen={open}
              />
            ))}
          </AnimatePresence>
        </ul>

        <AnimatePresence>
          {results.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-6 max-w-md rounded-3xl border border-dashed border-cloud/15 p-10 text-center"
            >
              <p className="font-display text-2xl font-bold text-cloud">
                {favoritesOnly && !favorites.length ? "No favorites yet" : "Nothing in this orbit"}
              </p>
              <p className="mt-3 text-sm text-mist">
                {favoritesOnly && !favorites.length
                  ? "Tap the heart on any dish to save it here. Favorites stay saved in this browser."
                  : "Try another search or category."}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-cloud px-5 text-sm font-semibold text-space"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Show the full menu
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <DishModal
        item={selected}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        favorite={selected ? isFavorite(selected.id) : false}
        onToggleFavorite={toggleFavorite}
        onReserve={() => {
          setModalOpen(false);
          window.setTimeout(() => scrollToSection("reservations"), 380);
        }}
      />
    </section>
  );
}
