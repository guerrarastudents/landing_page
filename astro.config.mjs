import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://talaba.org",
  output: "static",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/articles") })],
});
