import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anbo-routine.github.io',
  trailingSlash: 'always',
  vite: {
    build: { cssTarget: 'safari15' },
  },
});
