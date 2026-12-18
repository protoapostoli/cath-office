import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: 'https://catholicoffice.com',

  server: {
    host: '0.0.0.0'
  },

  redirects: {
    '/login': 'https://app.catholicoffice.com/login',
    '/signup': 'https://app.catholicoffice.com/trial',
  },

  integrations: [tailwind(), sitemap()]
});
