import type { NextConfig } from "next";

/*
 * Tuned to stay inside the Vercel Hobby (free) plan:
 * - images.unoptimized: no Image Optimization usage at all (the only image is a tiny pre-optimised logo).
 * - Every page is pre-rendered static HTML served from the CDN, so no serverless functions run per visit.
 * - Long browser caching for static files so repeat visitors don't re-download them.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  turbopack: { root: __dirname },
  images: { unoptimized: true },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ];
    return [
      { source: "/(.*)", headers: security },
      // logo & icons: cache 30 days in browser and CDN
      {
        source: "/:file(logo.png|icon.png|apple-icon.png|favicon.ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
