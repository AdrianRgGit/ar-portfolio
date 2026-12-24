import { env } from "node:process";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { resolveSiteUrl } from "./src/lib/seo/config/site.ts";

export default defineConfig({
  site: resolveSiteUrl(env),
  trailingSlash: "always",
  // Las páginas se piden antes de pulsar, para que el cambio de vista no espere a la red.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
