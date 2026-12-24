import { defineConfig } from 'astro/config';
import { SITE } from './src/config/site';
import shikiTheme from './src/styles/shiki-theme.json';

export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: {
      theme: shikiTheme,
      wrap: false,
    },
  },
});
