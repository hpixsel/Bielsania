import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITES } from "./src/i18n/sites.ts";

const lang = process.env.PUBLIC_LANG === "en" ? "en" : "pl";

export default defineConfig({
  site: SITES[lang],
  outDir: `./dist/${lang}`,
  compressHTML: false,
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/wyslane"),
    }),
  ],
});
