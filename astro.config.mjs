// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// [DOMAIN]: Hier die echte Domain eintragen, sobald sie feststeht.
const SITE_URL = 'https://www.zarafet.de';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    react(),
    sitemap({
      // Beispielprofile, Danke-Seite und Meldeformular gehören nicht in die Suchmaschinen.
      filter: (page) => !/\/(danke|eintrag-melden)\/$/.test(page) && !page.includes('/anbieter/beispiel-'),
    }),
  ],
  // Deutsch ohne Sprachkürzel in der Adresse, Türkisch und Englisch später unter /tr/ und /en/.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    responsiveStyles: true,
  },
});
