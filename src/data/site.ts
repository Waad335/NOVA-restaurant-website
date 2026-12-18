/**
 * Site-wide content for the NOVA demo.
 * Everything here is fictional placeholder information for a portfolio project.
 * Replace it with real details before using this template for a live business.
 */

export const SITE = {
  name: "NOVA",
  tagline: "Taste Beyond Reality.",
  description:
    "NOVA is a fictional futuristic fine-dining restaurant: a portfolio concept site with an interactive menu, scroll-driven storytelling and a demo table reservation.",
  demoNotice: "Fictional concept restaurant · Portfolio demo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-demo.vercel.app",
} as const;

export type SectionId = "home" | "menu" | "experience" | "about" | "reservations";

export const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "reservations", label: "Reservations" },
];

/** Extra anchors that only appear in the footer */
export const FOOTER_LINKS: { id: string; label: string }[] = [
  ...NAV_LINKS,
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Guest notes" },
];

export const OPENING_HOURS = [
  { days: "Tuesday – Thursday", hours: "18:00 – 23:30" },
  { days: "Friday – Saturday", hours: "17:30 – 00:30" },
  { days: "Sunday", hours: "18:00 – 23:00" },
  { days: "Monday", hours: "Closed" },
] as const;

/**
 * Placeholder contact details. The email uses the reserved `example.com`
 * domain and the phone number is a non-working placeholder.
 */
export const CONTACT = {
  address: "Level 42, Orbit Tower · New Cairo (fictional address)",
  email: "hello@nova-demo.example.com",
  phoneDisplay: "+20 100 000 0000",
  phoneHref: "tel:+201000000000",
} as const;

/**
 * Social links point to each platform's home page because NOVA has no real
 * accounts. Swap these for real profile URLs when adapting the template.
 */
export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
] as const;
