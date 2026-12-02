# Architecture

Site statique multi-pages construit avec **Vite** (outil de build uniquement), **JavaScript ES modules** sans framework, **GSAP + ScrollTrigger** (licence standard gratuite) chargé à la demande.

```
sweetoria/
├── index.html, saveurs.html, lab.html, pros.html   # pages (Vite multi-page)
├── partials/            # head, header, footer injectés au build (<!-- @include x -->)
├── vite.config.js       # entrées multi-pages + plugin d'inclusion
├── src/
│   ├── data/            # products.json, categories.json : source unique du catalogue
│   ├── scripts/
│   │   ├── main.js          # point d'entrée commun, charge le module de la page
│   │   ├── data.js          # accès au catalogue, couleurs, helpers
│   │   ├── ui.js            # header, menu mobile, progression, révélations, toast, copie
│   │   ├── drips.js         # bords nappés SVG
│   │   ├── selection.js     # sélection commerciale (localStorage + mailto)
│   │   ├── sheet.js         # fiche produit (dialog) et vue 360°
│   │   ├── illustrations.js # desserts vectoriels
│   │   ├── home.js          # parade, gammes, inspirations
│   │   ├── explorer.js      # explorateur et catalogue
│   │   └── lab.js           # Sweetoria Lab et calculateur
│   └── styles/          # tokens, base, layout, components, home, pages, motion, fonts
├── public/              # copié tel quel : images, polices, PDF, favicon, robots.txt
├── assets-src/originals # sources des visuels (WebP qualité 95), non publiées
├── tests/               # Playwright + rapports Lighthouse
└── .claude/skills/      # skills retenus (voir SKILLS.md)
```

## Choix
- **Pas de framework** : 4 pages, peu d'état. Le HTML porte le contenu éditorial (SEO, sans JS lisible), le JS génère les listes à partir du JSON.
- **Partials au build** : un seul en-tête et pied de page à maintenir.
- **GSAP chargé dynamiquement** : le mobile ne télécharge pas ces ~45 Ko gzip.
- **Accessibilité** : `<dialog>` natif pour la fiche et la sélection, boutons `aria-pressed`, régions `aria-live`, lien d'évitement, focus visible.
- **État** : la sélection est dans `localStorage` (`sweetoria-selection-v1`), dégradée en mémoire si le stockage est indisponible.

## Déploiement
`netlify.toml` fourni (build `npm run build`, dossier `dist`). Vercel et GitHub Pages : même commande, même dossier. Ajouter le domaine dans `robots.txt` et un sitemap quand l'URL de production est connue.
