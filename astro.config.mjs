import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: vervang door het echte domein zodra dat live is (bv. https://www.jve-elektra.nl)
const SITE = 'https://www.jve-elektra.nl';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  compressHTML: true,
});
