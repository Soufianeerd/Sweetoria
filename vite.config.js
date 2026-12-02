import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Inclusion des fragments communs (en-tête, pied de page) : <!-- @include header -->
const partials = () => ({
  name: 'sweetoria-partials',
  transformIndexHtml(html) {
    const page = (html.match(/data-page="([^"]+)"/) || [])[1];
    return html.replace(/<!-- @include (\w+) -->/g, (_, name) => {
      let part = readFileSync(resolve(import.meta.dirname, `partials/${name}.html`), 'utf8');
      if (page) part = part.replaceAll(`data-nav="${page}"`, `data-nav="${page}" aria-current="page"`);
      return part;
    });
  },
});

export default defineConfig({
  plugins: [partials()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        saveurs: resolve(import.meta.dirname, 'saveurs.html'),
        lab: resolve(import.meta.dirname, 'lab.html'),
        pros: resolve(import.meta.dirname, 'pros.html'),
      },
    },
  },
});
