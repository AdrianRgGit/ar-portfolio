import { env } from "node:process";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { resolveSiteUrl } from "./src/lib/seo/config/site.ts";

export default defineConfig({
  site: resolveSiteUrl(env),
  trailingSlash: "always",
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
