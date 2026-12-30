import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://srb-studios.vercel.app',
  output: 'static',
  adapter: vercel(),
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
