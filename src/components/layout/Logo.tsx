import { cn } from "@/lib/utils";

const LEAF = "M0 0C2.6-2.8 7.4-2.8 10 0 7.4 2.8 2.6 2.8 0 0Z";

/** A herb sprig resting on a plate rim; colours follow the section's theme. */
export function LogoSprig({ className }: { className?: string }) {
  return (
    <g className={className}>
      <path d="M12.5 27.5C17 23 21.5 18 28 11.5" className="fill-none stroke-violet" strokeWidth="1.6" strokeLinecap="round" />
      <path d={LEAF} className="fill-violet" transform="translate(15.4 24.6) rotate(-112) scale(.62)" />
      <path d={LEAF} className="fill-violet" transform="translate(15.4 24.6) rotate(8) scale(.62)" />
      <path d={LEAF} className="fill-violet" transform="translate(19.8 20) rotate(-114) scale(.72)" />
      <path d={LEAF} className="fill-violet" transform="translate(19.8 20) rotate(6) scale(.72)" />
      <path d={LEAF} className="fill-violet" transform="translate(24 15.5) rotate(-116) scale(.6)" />
      <path d={LEAF} className="fill-violet" transform="translate(24 15.5) rotate(4) scale(.6)" />
      <circle cx="28.6" cy="11" r="1.7" className="fill-lavender" />
    </g>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-8", className)} aria-hidden="true">
      <circle cx="20" cy="20" r="18" className="fill-none stroke-lavender" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="14.5" className="fill-none stroke-lavender/40" strokeWidth="0.8" />
      <LogoSprig />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-[0.18em] text-cloud">NOVA</span>
    </span>
  );
}
