// Source unique du catalogue : src/data/*.json. Ajouter une référence = ajouter une entrée JSON.
import catalog from '../data/products.json';
import categories from '../data/categories.json';
import recipeData from '../data/recipes.json';

export const products = catalog.products;
export const updated = catalog.updated;
export const families = categories.families;
export const groups = categories.groups;
export const recipes = recipeData.recipes;
// IMAGE : chemin des photos de desserts : public/images/desserts/<image>.webp et <image>-sm.webp (voir GUIDE.md)
export const dessertSrc = (r, small = false) => `/images/desserts/${r.image}${small ? '-sm' : ''}.webp`;

export const byId = (id) => products.find((p) => p.id === id);
export const familyOf = (p) => families.find((f) => f.id === p.family);
export const formatsOf = (p) => p.formats || familyOf(p)?.formats || [];
export const nappages = () => products.filter((p) => p.family === 'nappages');
export const isLightInk = (p) => p.colors.ink.toLowerCase() !== '#24100a';

/** Applique les couleurs d'une saveur sur un élément (variables CSS). */
export function applyFlavor(el, p) {
  const c = p.colors;
  el.style.setProperty('--flavor-bg', c.bg);
  el.style.setProperty('--flavor-deep', c.deep);
  el.style.setProperty('--flavor-ink', c.ink);
  el.style.setProperty('--flavor-accent', c.accent);
  el.dataset.ink = isLightInk(p) ? 'light' : 'dark';
}

export const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const CONTACT_EMAIL = 'contact@mysweetoria.com';
