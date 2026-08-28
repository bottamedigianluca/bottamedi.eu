import { defineConfig } from 'astro/config'
import tailwind from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://bottamedi.eu',
  compressHTML: true,
    // La sitemap dichiara le due lingue con i rimandi reciproci:
  // Google capisce che sono la stessa pagina in italiano e tedesco.
  integrations: [sitemap({
    i18n: { defaultLocale: 'it', locales: { it: 'it', de: 'de' } },
  })],
  vite: { plugins: [tailwind()] },
    build: { inlineStylesheets: 'auto' },
})
