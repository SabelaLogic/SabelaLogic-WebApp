import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    // Cloudflare Pages/Workers has no image optimization server to call out to.
    unoptimized: true,
  },
  // Clean URLs for the static legal pages in public/. On Cloudflare the
  // assets layer already serves /terms from terms.html before the worker
  // runs, so these mainly cover `next start` and any other host.
  // Preview / default hosts (the *.workers.dev URL of this Worker, version
  // previews, any *.pages.dev mirror) serve the same pages as the real domain.
  // They already carry a canonical to the apex, but an explicit noindex keeps
  // them out of the index entirely so Google never weighs them as duplicates.
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    ];
    return [
      // Pages rendered by the Worker. Static files (/_next/static/*, images,
      // favicon) are served by the Cloudflare assets layer and get the same
      // headers from public/_headers, which also sets the immutable cache.
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      ...[".*\\.workers\\.dev", ".*\\.pages\\.dev"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    ];
  },
  async redirects() {
    return [
      // Canonical host: 301 www → apex so every page exists exactly once for
      // search engines. This covers every request the worker handles; static
      // files served straight from the Cloudflare assets layer (e.g. /brand/*,
      // /terms.html) bypass the worker, so a Cloudflare Redirect Rule for
      // www.sabelalogic.co.za/* is still recommended as the catch-all.
      // Two rules rather than one `/:path*`: OpenNext's redirect compiler
      // leaves a literal ":path*" in the Location header when the path is
      // empty, so the bare root gets its own rule.
      ...[
        { source: "/", destination: "https://sabelalogic.co.za/" },
        { source: "/:path+", destination: "https://sabelalogic.co.za/:path+" },
      ].map((rule) => ({
        ...rule,
        has: [{ type: "host" as const, value: "www.sabelalogic.co.za" }],
        statusCode: 301 as const,
      })),
      ...["terms", "privacy", "refund", "contact"].map((page) => ({
        source: `/${page}`,
        destination: `/${page}.html`,
        permanent: false,
      })),
    ];
  },
};

initOpenNextCloudflareForDev();

export default nextConfig;
