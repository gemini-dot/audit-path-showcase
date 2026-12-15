// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// DEPLOY_TARGET=vps builds a standalone Node.js server served under /gemini/cv (see `npm run build:vps`).
// CV_PROFILE=roshni builds Roshni's site instead, under /roshni/cv, into its own output folder.
const isVps = process.env["DEPLOY_TARGET"] === "vps";
const isRoshni = process.env["CV_PROFILE"] === "roshni";

export default defineConfig({
  vite: isVps ? { base: isRoshni ? "/roshni/cv/" : "/gemini/cv/" } : {},
  ...(isVps
    ? { nitro: { preset: "node-server", ...(isRoshni ? { output: { dir: ".output-roshni" } } : {}) } }
    : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
