const WORDS = ["Taste beyond reality", "Fire", "Smoke", "Light", "Nine courses", "Forty-two seats", "Level 42"];

/** Decorative kinetic band between sections. */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-bold uppercase text-cloud/90">{w}</span>
          <svg viewBox="0 0 24 24" className="size-6 text-violet" aria-hidden="true">
            <path fill="currentColor" d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="theme-forest relative overflow-hidden border-y border-cloud/10 bg-space py-6">
      <div className="flex w-max motion-safe:animate-marquee">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-space to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-space to-transparent" />
    </div>
  );
}
