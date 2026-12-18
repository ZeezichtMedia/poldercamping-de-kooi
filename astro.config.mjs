// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  // De pipowagen is er sinds seizoen 2027 niet meer; oude links gaan naar de camping.
  redirects: {
    "/pipowagen": "/camping",
    "/en/pipowagen": "/en/camping",
    "/de/pipowagen": "/de/camping"
  },
  i18n: {
    defaultLocale: "nl",
    locales: ["nl", "en", "de"],
    routing: {
      prefixDefaultLocale: false
    }
  }
});