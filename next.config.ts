import type { NextConfig } from "next";

/**
 * NOVA ships two build modes:
 *
 * - Default (`npm run build`): a normal Next.js app with image optimization,
 *   Cache Components and Partial Prefetching. Use this on Vercel.
 * - Static export (`npm run build:static`): a plain HTML/CSS/JS folder in `out/`
 *   that can be hosted anywhere. Static export does not support Cache
 *   Components, Partial Prefetching or the image optimizer, so they are off.
 */
const isStaticExport = process.env.NOVA_STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        // A placeholder prefix that scripts/build-static.mjs rewrites to relative
        // paths, so the exported site works from any folder or sub-path.
        assetPrefix: "/__NOVA_BASE__",
      }
    : { cacheComponents: true, partialPrefetching: true }),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: isStaticExport,
    formats: ["image/webp"],
    qualities: [70, 80],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600],
    // Some menu photos are loaded straight from Unsplash
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
