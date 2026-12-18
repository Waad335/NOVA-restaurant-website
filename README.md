# NOVA: Taste Beyond Reality

A cinematic, futuristic fine-dining website built as a **portfolio project**.
NOVA is a **fictional restaurant**: the menu, prices, opening hours, contact details and reviews are demo content, and the reservation flow saves bookings only in the visitor's browser.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8)

---

## Features

| Area | What it does |
| --- | --- |
| **Preloader** | Animated NOVA mark and wordmark with a progress counter that tracks real loading (fonts and window load). It's skippable, shorter on repeat visits, and has a CSS backstop so a JS failure never hides the page. |
| **Navigation** | Floating glass nav with an animated active-section pill, hide-on-scroll-down, full-screen mobile menu and Lenis smooth scrolling. |
| **Hero** | A React Three Fiber "molecular dish" orb (distorted sphere, light rings, orbiting pearls, sparkles) that leans toward the pointer, a masked photo portal, mouse and scroll parallax, drifting gradient light, split-text headline and magnetic buttons. Mobile and reduced-motion users get a CSS orb instead. |
| **Menu** | 16 dishes in 5 categories. It has category filters, multi-word search (name, ingredients, tags), sorting, favorites saved in `localStorage` and synced across tabs, a favorites-only view, a detail modal, an empty state and 3D tilt cards. |
| **Signature experience** | A desktop pinned GSAP ScrollTrigger stage. Clip-path image wipes, a parallax zoom, cross-fading copy and progress bars are scrubbed and snapped. Mobile and reduced motion get a stacked layout. |
| **Our story** | An editorial manifesto whose words light up as you scroll, plus masked image reveals with inner parallax and stats. |
| **Gallery** | A bento grid with a full-screen lightbox. Use ← → / Home / End keys, swipe, thumbnails, or Esc to close. |
| **Testimonials** | An auto-playing slider that pauses on hover/focus and has a pause button. Reviews are clearly labelled as fictional. |
| **Reservation** | Validated form (name, email, phone, guests, date, time slot, requests). It blocks past dates and Mondays, generates time slots from opening hours, simulates "fully booked" slots, and has loading, error and success states. Each booking gets a unique reference (`NOVA-MMDD-XXXXX`) and appears in a "your demo bookings" list you can delete from. |
| **Footer** | Brand, navigation, fictional hours, placeholder contact details, social links and an animated back-to-top button. |
| **Motion system** | Framer Motion (UI, layout, presence) plus GSAP (scroll-scrubbed timelines), a custom desktop cursor, magnetic buttons and tilt cards. **`prefers-reduced-motion` is respected everywhere.** |

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger (`@gsap/react`) · Three.js / React Three Fiber / drei · Lenis · Lucide icons.
Fonts (Syne and Manrope) are self-hosted with `next/font/local`, with no external requests.

## Getting started

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (Vercel / `next start`) |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run check` | Typecheck, lint and build in one go |
| `npm run build:static` | Portable static export to `out/` that works from any folder or sub-path |

## Environment variables

All are optional (see `.env.example`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://nova-demo.vercel.app` | Base URL for metadata / Open Graph |
| `NEXT_PUBLIC_RESERVATION_MODE` | `demo` | `demo` saves bookings in the browser. `production` switches to an intentionally unimplemented stub that shows "not configured". |

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, metadata, providers, preloader, cursor
│  ├─ page.tsx              # section composition
│  ├─ globals.css           # Tailwind v4 theme tokens, utilities, Lenis CSS
│  ├─ icon.svg
│  └─ fonts/                # self-hosted variable fonts
├─ components/
│  ├─ layout/               # Navbar, Footer, Preloader, SmoothScroll, CustomCursor, Logo, MotionProvider
│  ├─ sections/             # Hero, MenuSection, SignatureExperience, Story, Gallery, Testimonials, Reservation
│  ├─ hero/NovaOrb.tsx      # React Three Fiber scene (lazy-loaded, client only)
│  ├─ menu/                 # MenuCard, DishModal
│  └─ ui/                   # MagneticButton, TiltCard, SplitText, Modal, SectionHeading, DemoNote, Marquee, NovaImage
├─ data/                    # menu.ts, content.ts (signature, gallery, testimonials), site.ts (nav, hours, contact)
├─ hooks/                   # useFavorites, useMediaQuery, useActiveSection, useDemoReservations
└─ lib/
   ├─ reservations/         # types, schedule, validation, demo-service, index (service switch)
   ├─ scroll.ts             # Lenis-aware scrollTo + reference-counted scroll lock
   ├─ storage.ts            # safe localStorage helpers
   ├─ intro.ts              # "preloader finished" signal for hero animations
   └─ utils.ts              # cn, EGP formatting, local date helpers
public/images/              # photos (see CREDITS.md) and SVG drink renders
scripts/build-static.mjs    # portable static export
```

## Demo vs. production

Demo functionality is kept separate from anything that would talk to a real restaurant:

- **Reservations.** The UI only talks to the `ReservationService` interface (`src/lib/reservations/types.ts`). `demo-service.ts` validates the booking, simulates latency and availability, and writes to `localStorage`. To take real bookings, implement the interface (for example with a Route Handler and a database or booking provider), wire it up in `src/lib/reservations/index.ts`, and set `NEXT_PUBLIC_RESERVATION_MODE=production`. Keep server-side validation: `validateReservation()` is shared and can run on the server too.
- **Content.** Menu, hours, contact details, socials and reviews live in `src/data/`. Social links currently point to platform home pages because NOVA has no accounts.
- **Images.** Food photography is from Unsplash (see `public/images/CREDITS.md`). Drink and sorbet visuals are original SVG renders.

## Deploying to Vercel

1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New… → Project** and import the repository. Vercel detects Next.js automatically: the build command is `next build` and you don't need to set an output directory.
3. (Optional) Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your production URL.
4. Click **Deploy**. Every push to the main branch redeploys; pull requests get preview URLs.

From the CLI instead:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Static hosting (GitHub Pages, Netlify drop, any web server)

```bash
npm run build:static   # → out/
```

The `out/` folder is fully static and uses relative asset paths, so it works at a domain root or inside a sub-folder. Images are served unoptimized in this mode.

## Accessibility and performance notes

- Skip link, semantic landmarks, labelled controls, `aria-pressed` and `aria-current` states, and live regions for filter results and form status.
- Modals trap focus, close on Esc and return focus to the element that opened them. The lightbox supports arrow and Home/End keys.
- Form errors are linked with `aria-describedby`, and the first invalid field gets focus on submit.
- Reduced motion turns off Lenis, the 3D canvas, parallax, pinning, the cursor, the magnetic and tilt effects, autoplay and split-text.
- The Three.js scene is code-split (`next/dynamic`, `ssr: false`), only loads on desktop with WebGL, and stops rendering when the hero is off-screen.
- `next/image` with responsive `sizes`, a high-priority hero image and lazy loading everywhere else.

### Known console message

React Three Fiber currently logs `THREE.Clock: This module has been deprecated` (from inside the library, with Three r180+). It's harmless and will go away when R3F switches to `THREE.Timer`.

---

*NOVA is a fictional concept created for a portfolio. It isn't a real restaurant and doesn't accept bookings.*
