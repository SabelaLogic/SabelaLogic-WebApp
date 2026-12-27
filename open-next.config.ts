import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every prerendered page here is fully static (revalidate: false). Serving the
// build-time cache entries from the Workers static assets layer means a cache
// HIT instead of re-rendering each page on every request, which cuts the
// document response time. Dynamic routes (portal, admin, APIs, auth) are never
// prerendered, so they are not stored and keep rendering per request.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
