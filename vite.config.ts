// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    routeRules: {
      // The home page is static marketing content: let Vercel's CDN keep the rendered HTML
      // (refreshed hourly in the background) so visitors never wait on a server render or cold start.
      "/": { isr: 3600 },
      // Photos, logos and the font keep their file names between deploys, so let phones reuse them
      // for a day and refresh in the background for a week instead of re-checking each visit.
      "/work/**": {
        headers: { "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
      },
      "/media/**": {
        headers: { "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
      },
      "/fonts/**": { headers: { "cache-control": "public, max-age=2592000, immutable" } },
    },
  },
});
