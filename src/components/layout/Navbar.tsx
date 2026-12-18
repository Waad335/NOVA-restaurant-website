"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV_LINKS, SITE } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { lockScroll, scrollToSection, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  // Hide while scrolling down, reveal on the way up
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 320 && y > previous && !open);
  });

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      unlockScroll();
      document.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    // Let the mobile menu close (and unlock scrolling) before moving
    window.setTimeout(() => scrollToSection(id), open ? 320 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[80] px-3 pt-3 sm:px-5 sm:pt-5"
      >
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2 pl-5 transition-all duration-500",
            scrolled || open ? "glass shadow-[0_20px_60px_-30px_rgba(118,87,255,.6)]" : "border border-transparent",
          )}
        >
          <a href="#home" onClick={go("home")} aria-label={`${SITE.name}, back to top`} data-cursor="hover" className="rounded-full">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    aria-current={isActive ? "true" : undefined}
                    data-cursor="hover"
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300",
                      isActive ? "text-space" : "text-mist hover:text-cloud",
                    )}
                  >
                    {link.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-cloud shadow-[0_0_24px_rgba(197,166,255,.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#reservations"
              onClick={go("reservations")}
              data-cursor="hover"
              className="hidden rounded-full bg-gradient-to-r from-violet to-[#5b3df5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(118,87,255,.9)] transition hover:brightness-110 sm:inline-flex"
            >
              Book a table
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-white/5 text-cloud ring-1 ring-white/10 transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <MenuIcon className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-space px-6 pb-10 pt-28 lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 top-10 size-96 rounded-full bg-violet/30 blur-[100px]" />
              <div className="absolute -left-20 bottom-20 size-80 rounded-full bg-cyan/15 blur-[100px]" />
            </div>
            <ul className="relative space-y-1">
              {NAV_LINKS.map((link, i) => (
                <li key={link.id} className="overflow-hidden">
                  <motion.a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "flex items-baseline gap-4 py-2 font-display text-[clamp(2.4rem,11vw,4rem)] font-bold leading-none",
                      active === link.id ? "text-cloud" : "text-cloud/45",
                    )}
                  >
                    <span className="font-sans text-sm font-medium text-lavender">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="relative text-sm text-mist">{SITE.demoNotice}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
