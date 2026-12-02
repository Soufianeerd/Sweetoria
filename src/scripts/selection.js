// Sélection commerciale : liste d'intérêt conservée dans le navigateur. Pas de panier, pas de paiement.
import { byId, formatsOf, CONTACT_EMAIL } from './data.js';
import { toast, copyText } from './ui.js';

const KEY = 'sweetoria-selection-v1';
let items = load();
const listeners = new Set();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((it) => byId(it.id)) : [];
  } catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* stockage indisponible : la sélection reste en mémoire */ }
  listeners.forEach((fn) => fn(items));
}

export const getSelection = () => items;
export const onSelectionChange = (fn) => { listeners.add(fn); fn(items); };
export const has = (id) => items.some((it) => it.id === id);

export function addToSelection(id, format) {
  const p = byId(id);
  if (!p) return;
  const f = format || formatsOf(p)[0] || '';
  const existing = items.find((it) => it.id === id && it.format === f);
  if (existing) existing.qty += 1;
  else items.push({ id, format: f, qty: 1 });
  save();
  toast(`${p.name} ajouté à votre sélection`);
}
function update(i, patch) { Object.assign(items[i], patch); save(); }
function remove(i) { const p = byId(items[i].id); items.splice(i, 1); save(); toast(`${p.name} retiré de la sélection`); }
function clear() { items = []; save(); }

export function selectionText() {
  return items.map((it) => `- ${byId(it.id).name} | ${it.format} | quantité souhaitée : ${it.qty}`).join('\n');
}
export function mailtoHref(intro = 'Bonjour,\n\nJe souhaite recevoir vos tarifs professionnels pour les références suivantes :') {
  const body = items.length ? `${intro}\n\n${selectionText()}\n\nÉtablissement :\nVille :\n\nMerci,` : 'Bonjour,\n\nJe souhaite recevoir vos tarifs professionnels.\n\nÉtablissement :\nVille :\n\nMerci,';
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Demande de tarifs professionnels Sweetoria')}&body=${encodeURIComponent(body)}`;
}

/* ---------- Tiroir ---------- */
export function initSelectionUI() {
  const drawer = document.getElementById('selection-drawer');
  const list = drawer.querySelector('.sel-list');
  const empty = drawer.querySelector('.empty-state');
  const foot = drawer.querySelector('.drawer-foot');
  const send = drawer.querySelector('[data-send]');
  const badges = document.querySelectorAll('[data-sel-count]');

  document.querySelectorAll('[data-open-selection]').forEach((b) => b.addEventListener('click', () => drawer.showModal()));
  drawer.querySelector('[data-close]').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
  drawer.querySelector('[data-copy-selection]').addEventListener('click', () => copyText(selectionText(), 'Liste copiée'));
  drawer.querySelector('[data-clear]').addEventListener('click', () => { clear(); toast('Sélection vidée'); });

  let prevCount = items.length;
  onSelectionChange((all) => {
    const count = all.reduce((n, it) => n + it.qty, 0);
    badges.forEach((b) => {
      b.textContent = count; b.hidden = count === 0;
      if (all.length > prevCount) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    });
    prevCount = all.length;
    empty.hidden = all.length > 0;
    foot.hidden = all.length === 0;
    send.href = mailtoHref();
    list.innerHTML = all.map((it, i) => {
      const p = byId(it.id);
      const opts = formatsOf(p).map((f) => `<option${f === it.format ? ' selected' : ''}>${f}</option>`).join('');
      return `<li class="sel-item" style="--c:${p.colors.bg}">
        <span class="thumb"><img src="${p.imageSmall}" alt="" width="50" height="66" loading="lazy"></span>
        <h3>${p.name}</h3>
        <div class="sel-controls">
          <label class="visually-hidden" for="fmt-${i}">Format pour ${p.name}</label>
          <select class="select" id="fmt-${i}" data-i="${i}" data-field="format">${opts}</select>
          <span class="qty">
            <button type="button" data-i="${i}" data-step="-1" aria-label="Diminuer la quantité de ${p.name}">−</button>
            <input type="number" min="1" max="999" inputmode="numeric" value="${it.qty}" data-i="${i}" data-field="qty" aria-label="Quantité souhaitée de ${p.name}">
            <button type="button" data-i="${i}" data-step="1" aria-label="Augmenter la quantité de ${p.name}">+</button>
          </span>
          <button type="button" class="link-btn" data-remove="${i}">Retirer</button>
        </div>
      </li>`;
    }).join('');
  });

  list.addEventListener('change', (e) => {
    const t = e.target; const i = Number(t.dataset.i);
    if (t.dataset.field === 'format') update(i, { format: t.value });
    if (t.dataset.field === 'qty') update(i, { qty: Math.min(999, Math.max(1, parseInt(t.value, 10) || 1)) });
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.remove !== undefined) remove(Number(b.dataset.remove));
    if (b.dataset.step) { const i = Number(b.dataset.i); const q = items[i].qty + Number(b.dataset.step); if (q < 1) remove(i); else update(i, { qty: Math.min(999, q) }); }
  });

  // Tous les boutons « ajouter » de la page
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) addToSelection(b.dataset.add, b.dataset.format);
  });

  // Liens de demande de tarifs : intègrent la sélection si elle existe
  document.querySelectorAll('[data-quote]').forEach((a) => {
    a.href = mailtoHref();
    onSelectionChange(() => { a.href = mailtoHref(); });
  });
}
