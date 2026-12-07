import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.daleas-danse.fr',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // CSP : Astro écrit une balise <meta> avec l'empreinte (hash) de chaque script et style du site.
  // Active seulement au build (`npm run build` puis `npm run preview`), pas en `npm run dev`.
  // `frame-ancestors` ne marche pas en <meta> : il est dans public/_headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Les attributs style="…" du HTML (délais d'animation, cadrage des photos) restent autorisés ;
      // les balises <style> et <script>, elles, doivent correspondre à une empreinte.
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
