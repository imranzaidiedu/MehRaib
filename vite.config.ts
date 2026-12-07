// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind, path aliases
// and nitro — do NOT add them manually. Never set ssr.external or add compression.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// BASE_PATH lets the static build live under a GitHub Pages sub-path (e.g. /repo/).
const base = process.env["BASE_PATH"] ?? "/";
// The /MG/ copy of the site is the same build with BASE_PATH ending in /MG/.
const mgCopy = /\/MG\/?$/.test(base);

export default defineConfig({
  // __MG_COPY__ is replaced at build time, so MG-only content is left out of the main site's code.
  vite: { base, define: { __MG_COPY__: JSON.stringify(mgCopy) } },
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath: base },
    pages: [{ path: "/" }],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
