# DESIGN.md : système graphique Sweetoria

## Idée directrice : « tout est nappé »
Le geste de la marque est la sauce qui coule. Chaque section se raccorde à la précédente par un **bord nappé** (vague + gouttes, généré en SVG par `drips.js`, couleur de la section du dessus). C'est la seule audace répétée ; le reste reste sobre.

L'autre moment fort est la **parade des saveurs** : sur grand écran, la scène reste fixe pendant le scroll et se divise en trois volets. À gauche, une roulette coupée en deux par le bord de l'écran tourne d'une saveur à l'autre ; au centre, le flacon ; à droite, la photo d'un dessert nappé de cette saveur. Le fond prend la couleur de la saveur. Sur mobile, la roulette disparaît : le flacon se détache sur la photo du dessert floutée.

## Couleurs
| Jeton | Valeur | Rôle |
| --- | --- | --- |
| `--ganache` | `#2A140D` | encre, brun du logo |
| `--beurre` | `#FFEFD2` | fond neutre, crème des étiquettes |
| `--beurre-2` | `#FBE2B6` | fond neutre appuyé |
| `--caramel` | `#C58A37` | or du liseré d'étiquette, hero |
| `--framboise` | `#B52646` | appel professionnel |
| `--pistache` | `#829342` | Lab |

**Couleurs par saveur** (`products.json > colors`) : `bg` (fond d'univers, relevé sur le flacon), `deep` (nom géant), `ink` (texte, contraste AA vérifié), `accent` (gouttes, cartes d'inspiration). Appliquées par `applyFlavor()` via `--flavor-*`.

## Typographie
- **Fraunces Variable**, axes `SOFT 100`, `WONK 1`, `opsz 144`, graisse 800–900 : titres ronds et « fondants », en écho au lettrage des étiquettes.
- **Manrope Variable** : textes, navigation, boutons.
- Auto-hébergées (`public/fonts/`, licence SIL OFL), sous-ensemble latin.
- Échelle fluide `--step--1` à `--step-5` (voir `tokens.css`). Pas de capitales espacées, pas de mot isolé en couleur dans un titre.

## Formes et composants
- Boutons en pilule, enfoncement au clic. Header flottant en pilule translucide, qui se cache au scroll descendant.
- Blob organique (`--radius-blob`) derrière les produits.
- Les listes de gammes alternent la composition (texte / visuel) plutôt que des cartes identiques.

## Mouvement
- Entrée du hero en CSS (démarre au premier rendu). Flottement lent des flacons.
- Parade : GSAP + ScrollTrigger, chargé seulement au-dessus de 900 px de large et si le mouvement est autorisé.
- Révélations au scroll via IntersectionObserver, bord nappé qui « coule » à l'apparition.
- `prefers-reduced-motion` : animations coupées, parade affichée en défilement vertical simple.

## Photos et illustrations
La parade, les inspirations et l'accès au Lab utilisent les photos de desserts transmises (`public/images/desserts/`, détourées), présentées comme suggestions non contractuelles. Seul le Sweetoria Lab garde des illustrations vectorielles (`illustrations.js`), parce qu'il compose en direct n'importe quelle combinaison base + nappage + topping.

## Interdits
Template générique, dégradés violet-bleu, glassmorphism systématique, icônes partout, textes minuscules, faux témoignages, prix inventés.
