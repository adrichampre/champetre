import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Avec un nom de domaine : mettre son adresse dans `site` et passer `base` à '/'.
export default defineConfig({
  site: 'https://adrichampre.github.io',
  base: '/champetre',
  build: { format: 'file' },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
