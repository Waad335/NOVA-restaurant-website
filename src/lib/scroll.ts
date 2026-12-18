import type Lenis from "lenis";

/**
 * Tiny scroll controller shared by the whole app. Lenis is registered by
 * <SmoothScroll/>; when it isn't running (reduced motion, before hydration)
 * everything falls back to native scrolling.
 */
let lenis: Lenis | null = null;
let lockCount = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToSection(id: string, options: { immediate?: boolean } = {}) {
  if (id === "home") return scrollToTop(options);
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, immediate: options.immediate, duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: options.immediate ? "auto" : "smooth", block: "start" });
  }
  // Move keyboard focus to the section for screen-reader and keyboard users
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function scrollToTop(options: { immediate?: boolean } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate: options.immediate, duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: options.immediate ? "auto" : "smooth" });
}

/** Reference-counted scroll lock used by modals, the mobile menu and the preloader. */
export function lockScroll() {
  lockCount += 1;
  if (lockCount === 1) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }
}
