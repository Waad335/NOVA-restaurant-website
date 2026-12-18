"use client";

import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { MouseEvent } from "react";
import { CONTACT, FOOTER_LINKS, OPENING_HOURS, SITE, SOCIAL_LINKS } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { Logo } from "./Logo";

const SocialIcon = ({ id }: { id: string }) => {
  const paths: Record<string, string> = {
    instagram:
      "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    tiktok:
      "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z",
    facebook:
      "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.57-.14-2.88-.14C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z",
    youtube:
      "M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73Z",
  };
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  );
};

export function Footer() {
  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="theme-forest relative overflow-hidden border-t border-cloud/10 bg-space pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-lavender/10 blur-[140px]" />
      </div>

      <div className="container-nova relative">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs font-display text-2xl font-semibold leading-tight text-cloud">{SITE.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              NOVA is a fictional restaurant created as a portfolio project. Its menu, prices, hours, contact details and
              reviews are all demo content.
            </p>
            <ul className="mt-8 flex gap-2" aria-label="Social media">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab; NOVA has no real account)`}
                    data-cursor="hover"
                    className="grid size-11 place-items-center rounded-full border border-cloud/10 text-mist transition hover:border-cyan hover:bg-cyan/10 hover:text-cloud"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-sans text-sm font-semibold text-lavender">Explore</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    className="text-mist transition hover:text-cloud"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-lavender">
              <Clock className="size-4" aria-hidden="true" /> Opening hours
            </h3>
            <dl className="mt-5 space-y-3 text-sm">
              {OPENING_HOURS.map((row) => (
                <div key={row.days} className="flex flex-col">
                  <dt className="text-mist">{row.days}</dt>
                  <dd className="text-cloud">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-mist/80">Fictional demo hours.</p>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-lavender">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3 text-mist">
                <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="break-all text-mist transition hover:text-cloud">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={CONTACT.phoneHref} className="text-mist transition hover:text-cloud">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-mist/80">Placeholder contact details for the demo.</p>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none text-center font-display text-[clamp(4rem,18vw,16.5rem)] font-extrabold leading-[0.8] tracking-[0.06em] text-transparent [-webkit-text-stroke:1px_rgba(217,194,154,.4)]"
        >
          NOVA
        </p>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-cloud/10 py-8 sm:flex-row">
          <p className="text-center text-xs text-mist sm:text-left">
            © 2026 NOVA. A fictional restaurant concept made for a portfolio. Photography:
            Unsplash.
          </p>
          <MagneticButton variant="outline" onClick={() => scrollToTop()} className="min-h-11 px-5 py-2.5 text-sm">
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
