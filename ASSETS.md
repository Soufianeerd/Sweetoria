# Visuels

## Inventaire
| Dossier | Contenu | Traitement |
| --- | --- | --- |
| `public/images/products/` | 13 flacons détourés : `<id>.webp` (1400 px de haut) et `<id>-sm.webp` (640 px) | détourage IA (rembg, modèle isnet-general-use), seuil d'alpha pour supprimer les pixels résiduels, recadrage serré, hauteur normalisée |
| `public/images/products/caramel-beurre-sale-gamme.webp` | caramel beurre salé, extrait de la photo de gamme | pas de packshot individuel fourni : présenté comme « visuel extrait de la photo de gamme » |
| `public/images/spin/` | 8 angles × 5 saveurs (chocolat, caramel, fraise, pop-corn, vanille Bourbon) | découpés des planches « Rotation 360° », détourés |
| `public/images/desserts/` | 9 photos de desserts (pancakes, tartelette, latte, donut, bubble waffle, cheesecake, glace, gaufre, crêpe) : `<nom>.webp` (1000 px) et `-sm` (520 px) | détourées (rembg), bord adouci, franges neutralisées ; sources dans `assets-src/originals/desserts/` |
| `public/images/ingredients/` | seaux, fourrage, toppings, fruits secs, pâtes, bâtons, pépites | extraits du catalogue PDF et détourés ; basse définition (≈ 250 px), à remplacer par des photos HD |
| `public/images/brand/` | logo (extrait d'une étiquette officielle, détouré), photo de gamme, image Open Graph | aucun redessin |
| `assets-src/originals/` | les 19 visuels transmis, en WebP qualité 95 | sources conservées, non publiées |

Les emballages ne sont jamais modifiés. Les desserts sont des illustrations vectorielles originales, signalées comme non contractuelles.

## Ajouter un flacon
1. Détourer sur fond transparent (`rembg` ou équivalent), recadrer au plus près.
2. Exporter `<id>.webp` en 1400 px de haut (qualité 80) et `<id>-sm.webp` en 640 px (qualité 78).
3. Pour une vue 360° : 8 images `public/images/spin/<id>-0.webp` à `-7.webp` (face, puis rotation vers la droite), et `"spinFrames": 8` dans le JSON.
4. Conserver la source dans `assets-src/originals/`.

## Manques identifiés
- Packshot individuel du caramel beurre salé.
- Photos HD des fourrages, toppings, fruits secs, pâtes et chocolat.
- Une photo de dessert pour chaque nouvelle saveur ajoutée à la parade.
