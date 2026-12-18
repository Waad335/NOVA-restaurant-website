import { cn } from "@/lib/utils";

/** NOVA mark: a core with a tilted orbit and a cyan satellite, plus wordmark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id="nova-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C5A6FF" />
          <stop offset="1" stopColor="#7657FF" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="7" fill="url(#nova-core)" />
      <ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="#F2F2F5" strokeOpacity=".55" strokeWidth="1.4" transform="rotate(-28 20 20)" />
      <circle cx="34.4" cy="12.6" r="2.6" fill="#00D9FF" />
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
