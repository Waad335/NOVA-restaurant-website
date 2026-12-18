/**
 * Small, defensive wrapper around localStorage.
 * Storage can be missing (SSR), blocked (privacy mode) or full, so every call
 * is wrapped and falls back gracefully.
 */

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Returns false when the value could not be saved. */
export function writeJSON<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEYS = {
  favorites: "nova:favorites:v1",
  reservations: "nova:demo-reservations:v1",
} as const;
