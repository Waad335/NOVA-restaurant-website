import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SITE } from "@/data/site";
import "./globals.css";

const syne = localFont({
  src: "./fonts/syne-latin-wght-normal.woff2",
  variable: "--font-syne",
  weight: "400 800",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ["futuristic restaurant", "fine dining", "portfolio", "Next.js", "Three.js", "GSAP", "demo"],
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    images: [{ url: "/images/hero-salmon.jpg", width: 1464, height: 823, alt: "NOVA signature dish" }],
  },
  robots: { index: false, follow: false }, // demo project: keep it out of search results
};

export const viewport: Viewport = {
  themeColor: "#F3ECDF",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${manrope.variable} antialiased`}>
      <body className="grain min-h-dvh">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-cloud px-5 py-3 text-sm font-semibold text-space transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <noscript>
          <style>{"[data-preloader]{display:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <SmoothScroll />
          <Preloader />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
