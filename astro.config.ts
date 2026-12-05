import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/config";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "fr", locales: { fr: "fr-MA", ar: "ar-MA", en: "en" } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
