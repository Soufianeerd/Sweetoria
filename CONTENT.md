# Contenus et sources

## Sources officielles
1. `public/documents/catalogue-sweetoria.pdf` : catalogue professionnel (3 pages).
2. Visuels de flacons transmis par Sweetoria (13 flacons individuels, 5 planches 360°, 1 photo de gamme).
3. Coordonnées : Sweetoria, SSC Solutions, Rue du Château d’eau, 54200 Toul, France, contact@mysweetoria.com.

Le catalogue n'est **pas exhaustif** : d'autres visuels et références arriveront.

## Ce qui est confirmé (catalogue)
- **Nappages** : caramel nature, caramel beurre salé au sel de Guérande, pop-corn, chocolat, chocolat-noisette, noisette blanche (façon Bueno), pistache, matcha, spéculoos, framboise, fraise, mangue. Flacons souples 320 / 600 / 900 g, seaux 3 / 5 / 10 / 20 kg.
- **Fourrages** (thermostables, adaptés à la cuisson) : caramel beurre salé, chocolat-noisette, chocolat blanc, pistache, spéculoos, chocolat, noisette blanche, matcha. Seaux 3 ou 6 kg.
- **Toppings** (2 à 4 mm) : éclats de caramel beurre salé, de pistache, de noisettes grillées. Sachet 1 kg ou pot 450 g.
- **Fruits secs et farine** : farine de pistache, amandes grillées entières décortiquées, pistaches entières, noisettes grillées entières. Sachet 1 kg.
- **Pâtes 100 %** : pistache salée, pistache non salée, noisette. Seau 3 kg.
- **Chocolat** : bâtons 40 % (carton 1,5 kg), pépites 40, 46 ou 54 % origine Ghana (sachet 5 kg).
- **Arguments** : sans huile de palme (couverture du catalogue), étiquettes personnalisées, formats adaptés, panachage.

## À confirmer par Sweetoria
- Passion et Vanille Bourbon : disponibilité et conditionnements.
- « Sans huile de palme » référence par référence.
- Forme juridique, immatriculation, hébergeur (mentions légales).
- Conditions de livraison.

## Textes rédigés pour la maquette
Les accroches de la parade (hors celles fournies dans le brief), les textes de gammes, les inspirations et la FAQ sont des propositions éditoriales. Ils ne contiennent aucune donnée chiffrée ni promesse non sourcée. Les sous-titres de saveur (« Subtile et raffinée »…) reprennent les étiquettes.

## Suggestions d'utilisation
`src/data/recipes.json` associe chaque photo de dessert à un nappage (et éventuellement un topping). Le champ `parade` (1 à n) place la recette dans la parade de l'accueil, dans cet ordre ; `base` relie l'inspiration au Lab ; `card` force la couleur de la carte.

## Règles d'écriture
Phrases courtes, verbes d'action, vouvoiement. Pas de capitales espacées. Les boutons disent ce qu'ils font (« Ajouter à ma sélection », « Demander nos tarifs professionnels »).

## Modèle d'entrée produit
```json
{
  "id": "passion",
  "family": "nappages",
  "name": "Passion",
  "tagline": "Exotique et acidulé",
  "line": "Phrase d'accroche courte.",
  "group": "fruitees",
  "colors": { "bg": "#F4A51C", "deep": "#5B2A5E", "ink": "#24100A", "accent": "#FFE3A1" },
  "image": "/images/products/passion.webp",
  "imageSmall": "/images/products/passion-sm.webp",
  "spinFrames": 0,
  "status": "a-confirmer",
  "note": "Disponibilité et conditionnements à confirmer."
}
```
`group` : `chocolatees`, `fruitees`, `gourmandes`, `fruits-secs`, `autres`. `formats` facultatif (sinon ceux de la gamme). `ink` doit offrir un contraste AA sur `bg` (`#24100A` ou `#FFF3DD`).
