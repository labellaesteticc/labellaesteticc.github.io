// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Site da organização na raiz (https://labellaesteticc.github.io).
// Não definir `base` como subcaminho. Manter `site` igual a business.siteUrl.
export default defineConfig({
  site: "https://labellaesteticc.github.io",
  output: "static",
  integrations: [sitemap()],
});
