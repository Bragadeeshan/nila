// Astro configuration for the Nila Financial Services website.
// Static output: every page is built to plain HTML at build time.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The live domain. Used for canonical URLs and (from Phase 5) the sitemap.
  // PLACEHOLDER: replace with the client's real domain before launch.
  site: 'https://www.example.co.nz',

  // Clean URLs with a trailing slash, e.g. /services/first-home-buyers/
  trailingSlash: 'always',

  build: {
    // Inline the (small) stylesheet into each page so the first paint
    // does not wait for a separate CSS request. Revisit if CSS grows past ~15 KB.
    inlineStylesheets: 'always',
  },
});
