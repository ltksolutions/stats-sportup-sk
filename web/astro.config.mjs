import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

// Tailwind 3 beží cez PostCSS (postcss.config.mjs), štýly načíta Layout.astro.
export default defineConfig({
  output: 'static',
  adapter: vercel(),
  integrations: [react()],
});
