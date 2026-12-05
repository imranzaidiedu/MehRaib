// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind, path aliases
// and nitro — do NOT add them manually. Never set ssr.external or add compression.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// BASE_PATH lets the static build live under a GitHub Pages sub-path (e.g. /repo/).
const base = process.env["BASE_PATH"] ?? "/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath: base },
    pages: [{ path: "/" }],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
