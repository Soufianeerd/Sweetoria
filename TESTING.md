# Tests et mesures

## Lancer
```bash
npm run build
npm run preview &            # http://localhost:4173
python3 tests/test_site.py all   # chromium, firefox, webkit
```
Prérequis : `pip install playwright && python3 -m playwright install chromium firefox webkit`.

## Couverture (138 vérifications par navigateur)
- 4 pages × 2 tailles (1440 et 390 px) : aucune erreur JS, aucune ressource en échec, aucun débordement horizontal.
- Tous les liens internes, ancres et liens `mailto:`.
- Explorateur : 34 références, filtres, recherche, état « aucun résultat », couleur dynamique, boutons précédent/suivant, ajout à la sélection.
- Fiche produit, vue 360° (changement d'angle), fermeture par Échap.
- Sélection : quantité, e-mail prérempli, persistance après rechargement, retrait.
- Sweetoria Lab : parcours complet, liste des produits, recommencer, préréglage par URL.
- Calculateur : 100 desserts × 30 g × 20 jours = 3 kg/jour, 60 kg/mois, 12 seaux de 5 kg ; message d'erreur.
- Menu mobile (ouverture, Échap), lien d'évitement au premier Tab.
- `prefers-reduced-motion` : parade non scénographiée, flacons visibles.

## Résultats du 2 décembre 2026
- Chromium, Firefox, WebKit : 138/138 chacun (414 au total).
- Lighthouse mobile (build de production servi en local, `tests/lighthouse/`) :

| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Accueil | 90 | 100 | 100 | 100 | 3,6 s | 0 | 90 ms |
| Saveurs | 97 | 100 | 100 | 100 | 2,6 s | 0 | 20 ms |
| Lab | 100 | 100 | 100 | 100 | 0,8 s | 0 | 0 ms |
| Pros | 100 | 100 | 100 | 100 | 0,8 s | 0 | 20 ms |

LCP de l'accueil au-dessus de 2,5 s (les photos de desserts ajoutent du poids) en simulation mobile lente : à remesurer sur l'hébergement final (CDN, HTTP/2). INP non mesuré en laboratoire : à suivre en conditions réelles.

## Captures
`tests/screenshots/` : desktop (1440×900) et mobile (390×844) des 4 pages.

## Non couvert
Connexion lente réelle, lecteurs d'écran (NVDA, VoiceOver), Safari iOS physique.
