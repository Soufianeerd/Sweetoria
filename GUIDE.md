# Guide pratique : modifier le site Sweetoria soi-même

Pas besoin d'être développeur. Suis les étapes dans l'ordre.

## 0. Ouvrir et voir le site sur ton ordinateur
1. Installe **Node.js** (version 22) depuis nodejs.org, et **VS Code** pour éditer les fichiers.
2. Ouvre le dossier du projet dans VS Code, puis le terminal (menu Terminal > New Terminal).
3. Tape une seule fois : `npm install`
4. Puis : `npm run dev` et ouvre l'adresse affichée (http://localhost:5173). La page se met à jour toute seule à chaque modification.
5. Pour arrêter : `Ctrl + C` dans le terminal.

## 1. Où sont les images
Tout est dans `public/images/` :

| Dossier | Ce qu'il contient |
| --- | --- |
| `products/` | les flacons détourés : `pistache.webp` (grand) et `pistache-sm.webp` (petit) |
| `desserts/` | les photos de desserts : `crepe-chocolat-noisette.webp` (grand) et `-sm.webp` (petit) |
| `spin/` | les 8 vues du 360° : `chocolat-0.webp` à `chocolat-7.webp` |
| `ingredients/` | seaux, toppings, fruits secs, pâtes, chocolat (images de gamme) |
| `brand/` | logo, photo de gamme, image de partage (`og.jpg`) |

Dans le code, chaque endroit où une image est utilisée est marqué par un commentaire **`IMAGE :`**. Fais une recherche sur `IMAGE :` dans VS Code (`Ctrl + Shift + F`) pour tous les retrouver.

## 2. Remplacer une image (le plus simple)
Garde **exactement le même nom de fichier** et remplace le fichier dans le dossier. Rien d'autre à toucher.
- Format conseillé : **.webp** (convertis gratuitement sur squoosh.app).
- Flacons et desserts : **fond transparent** (détourage gratuit sur remove.bg).
- Tailles : flacon grand 1400 px de haut, petit 640 px ; dessert grand 1000 px, petit 520 px.

## 3. Ajouter un nouveau flacon (une nouvelle saveur)
1. Dépose `ma-saveur.webp` et `ma-saveur-sm.webp` dans `public/images/products/`.
2. Ouvre `src/data/products.json`, copie un bloc existant (de `{` à `},`) et adapte :
   - `"id"` : le nom du fichier sans `.webp` (ex. `"ma-saveur"`)
   - `"name"`, `"tagline"` (sous-titre de l'étiquette), `"line"` (phrase d'accroche)
   - `"group"` : `chocolatees`, `fruitees`, `gourmandes`, `fruits-secs` ou `autres`
   - `"colors"` : `bg` = couleur de fond, `ink` = couleur du texte (`#24100A` foncé ou `#FFF3DD` clair)
   - `"image"` et `"imageSmall"` : les chemins de tes deux fichiers
3. Attention aux virgules : chaque bloc se termine par `},` sauf le dernier de la liste.
4. La saveur apparaît automatiquement dans l'explorateur, le Lab et la sélection.

## 4. Changer les desserts de la parade et des inspirations
Ouvre `src/data/recipes.json`. Chaque bloc = un dessert :
- `"image"` : nom de la photo dans `public/images/desserts/` (sans `.webp`)
- `"sauce"` : l'`id` du flacon associé (ex. `"pistache"`)
- `"parade"` : 1, 2, 3… = sa place dans la parade. Enlève la ligne pour qu'il n'y soit plus.
- `"title"`, `"text"` : titre et description de la carte.

## 5. Changer un texte
- Textes des pages : `index.html` (accueil), `saveurs.html`, `lab.html`, `pros.html`. Cherche la phrase avec `Ctrl + F` et remplace-la.
- Menu et pied de page (communs à toutes les pages) : `partials/header.html` et `partials/footer.html`.
- Textes des gammes : `src/data/categories.json`.

## 6. Changer une couleur ou une police
`src/styles/tokens.css` : les couleurs principales sont en haut (ex. `--caramel: #c58a37;`). Change le code couleur, tout le site suit.

## 7. Mettre en ligne
1. Vérifie que tout marche : `npm run build` (aucune ligne rouge = c'est bon).
2. Enregistre sur GitHub (dans VS Code : onglet Source Control > message > Commit > Sync).
3. Netlify redéploie tout seul, ou clique sur « Trigger deploy ».

## En cas de problème
- **Page blanche** : souvent une virgule oubliée ou en trop dans un fichier `.json`. Colle le fichier sur jsonlint.com pour trouver l'erreur.
- **Image qui ne s'affiche pas** : vérifie le nom exact (majuscules, tirets, `.webp`).
- **Rien ne change** : recharge la page avec `Ctrl + Shift + R`.
