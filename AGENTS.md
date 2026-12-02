# Consignes pour les agents qui reprennent le projet

## Règles non négociables
- **N'inventer aucune donnée commerciale** : produit, prix, label, certification, avis, chiffre, téléphone, réseau social, immatriculation. Source unique : catalogue PDF (`public/documents/catalogue-sweetoria.pdf`) et visuels transmis. Voir `CONTENT.md`.
- **Passion** et **Vanille Bourbon** : visuels transmis, disponibilité et formats **à confirmer** (`status: "a-confirmer"`). Ne pas leur attribuer de format.
- **Logo et emballages** : ne jamais redessiner, déformer ou générer un packaging. Utiliser les fichiers de `public/images/`.
- Pas de faux panier, faux paiement, compteur artificiel, fausse urgence, témoignage fictif.
- Pas de cookie ni de traceur.

## Où modifier quoi
- Données : `src/data/products.json`, `src/data/categories.json`. Jamais dans le HTML.
- En-tête / pied de page communs : `partials/*.html` (injectés au build par `vite.config.js`).
- Styles : `src/styles/` (jetons dans `tokens.css`). Scripts : `src/scripts/` (un module par page).

## Avant de livrer
1. `npm run build && npm run preview`
2. `python3 tests/test_site.py all` : tout doit passer.
3. Vérifier visuellement desktop (1440) et mobile (390) ; respecter `prefers-reduced-motion`.
4. Mettre à jour `updated` dans `products.json` si le contenu change.

## Git
Commits atomiques, pas de force push, pas de déploiement public sans accord du propriétaire du dépôt.
