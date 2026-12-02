# Sweetoria : site vitrine (maquette front-end)

Démonstration commerciale du futur site de Sweetoria (nappages, fourrages, toppings et ingrédients pour les professionnels). Site statique, sans backend, sans cookie, déployable sur Netlify, Vercel ou GitHub Pages.

## Les 4 pages

| Page | Contenu |
| --- | --- |
| `index.html` | Hero animé, **parade des saveurs** pilotée par le scroll, six gammes, inspirations, teaser du Lab, appel pro |
| `saveurs.html` | Explorateur : recherche, filtres, carrousel tactile, couleur dynamique par saveur, vue 360°, catalogue complet par gamme |
| `lab.html` | **Sweetoria Lab** (composer un dessert en 3 choix) et **calculateur de consommation** |
| `pros.html` | Offre professionnelle, publics, FAQ, contact, catalogue PDF, informations légales |

Sur toutes les pages : navigation flottante, menu mobile, barre de progression, retour en haut, bouton contact flottant, **sélection commerciale** (liste d'intérêt conservée dans le navigateur, envoyée par e-mail), fiche produit, version imprimable.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # génère dist/
npm run preview    # sert dist/ sur http://localhost:4173
npm test           # tests Playwright (Chromium, Firefox, WebKit), preview lancé
```

## Ajouter une saveur

Ajouter une entrée dans `src/data/products.json` (identifiant, gamme, couleurs, image) et déposer le visuel détouré dans `public/images/products/`. Aucun composant à modifier. Détails dans `CONTENT.md` et `ASSETS.md`.

## Documentation

`GUIDE.md` (guide pratique pour modifier le site soi-même), `AGENTS.md` (règles pour les agents), `DESIGN.md` (système graphique), `ARCHITECTURE.md`, `CONTENT.md` (sources et règles éditoriales), `ASSETS.md` (visuels), `SKILLS.md` (skills retenus), `TESTING.md` (tests et mesures).
