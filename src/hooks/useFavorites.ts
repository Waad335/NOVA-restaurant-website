"use client";

import { useCallback, useSyncExternalStore } from "react";
import { STORAGE_KEYS, readJSON, writeJSON } from "@/lib/storage";

/**
 * Favorites store shared by every component, persisted in localStorage and
 * synced across tabs through the `storage` event.
 */
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache === null) {
    const value = readJSON<unknown>(STORAGE_KEYS.favorites, []);
    cache = Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  }
  return cache;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEYS.favorites) {
      cache = null;
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function setFavorites(next: string[]) {
  cache = next;
  writeJSON(STORAGE_KEYS.favorites, next);
  emit();
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback((id: string) => {
    const current = read();
    setFavorites(current.includes(id) ? current.filter((f) => f !== id) : [...current, id]);
  }, []);

  const clearFavorites = useCallback(() => setFavorites([]), []);

  return { favorites, isFavorite, toggleFavorite, clearFavorites };
}
