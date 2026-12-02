import { byId, nappages, products } from './data.js';
import { dessertSVG, BASES } from './illustrations.js';
import { toast } from './ui.js';
import { addToSelection } from './selection.js';

const LAB_BASES = ['crepe', 'gaufre', 'pancakes', 'glace', 'donut'];
const TOPPINGS = products.filter((p) => p.family === 'toppings');
const state = { step: 0, base: null, nappage: null, topping: undefined };
const $ = (s) => document.querySelector(s);

const STEPS = [
  { title: 'Choisissez une base', text: 'Le support de votre dessert.' },
  { title: 'Choisissez un nappage', text: 'Quatorze saveurs Sweetoria, du caramel au matcha.' },
  { title: 'Ajoutez un topping', text: 'Des éclats de 2 à 4 mm pour le croquant, ou rien du tout.' },
  { title: 'Votre création', text: 'Voici votre composition. Vous pouvez la refaire autant de fois que vous voulez.' },
];

// IMAGE : vignettes du Lab : flacons = imageSmall de products.json ; bases et résultat = dessins de illustrations.js (voir GUIDE.md)
function options() {
  if (state.step === 0) {
    return LAB_BASES.map((b) => `<button type="button" class="option" data-base="${b}" aria-pressed="${state.base === b}">
      ${dessertSVG({ base: b }).replace('<svg ', '<svg aria-hidden="true" ')}${BASES[b].label}</button>`).join('');
  }
  if (state.step === 1) {
    return nappages().map((p) => `<button type="button" class="option" data-nappage="${p.id}" aria-pressed="${state.nappage === p.id}">
      <span class="swatch"><img src="${p.imageSmall}" alt="" width="30" height="70" loading="lazy"></span>${p.name.replace(' au sel de Guérande', '').replace(' (façon Bueno)', '')}</button>`).join('');
  }
  if (state.step === 2) {
    return [...TOPPINGS.map((t) => `<button type="button" class="option" data-topping="${t.id}" aria-pressed="${state.topping === t.id}">
      <span class="dot" style="--c:${t.colors.bg}"></span>${t.name}</button>`),
    `<button type="button" class="option" data-topping="" aria-pressed="${state.topping === null}"><span class="dot" style="--c:transparent;border:3px dashed #2a140d"></span>Sans topping</button>`].join('');
  }
  return '';
}

function renderPanel() {
  const s = STEPS[state.step];
  document.querySelectorAll('.lab-steps li').forEach((li, i) => {
    li.classList.toggle('is-current', i === state.step);
    li.classList.toggle('is-done', i < state.step);
    if (i === state.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  $('#lab-step-title').textContent = s.title;
  $('#lab-step-text').textContent = s.text;
  $('.option-grid').innerHTML = options();
  $('.option-grid').hidden = state.step === 3;
  renderNav();
}

function renderNav() {
  const canNext = (state.step === 0 && state.base) || (state.step === 1 && state.nappage) || (state.step === 2 && state.topping !== undefined);
  $('[data-lab-next]').hidden = state.step === 3;
  $('[data-lab-next]').disabled = !canNext;
  $('[data-lab-next]').textContent = state.step === 2 ? 'Voir ma création' : 'Étape suivante';
  $('[data-lab-back]').hidden = state.step === 0 || state.step === 3;
  $('[data-lab-final]').hidden = state.step !== 3;
}

function renderResult(reveal = false) {
  const sauce = state.nappage ? byId(state.nappage) : null;
  const top = state.topping ? byId(state.topping) : null;
  const box = $('.lab-result');
  box.style.setProperty('--result-bg', sauce ? sauce.colors.accent : 'var(--beurre-2)');
  const name = [state.base ? BASES[state.base].label : 'Votre dessert', sauce && `nappage ${sauce.name.toLowerCase()}`, top && top.name.toLowerCase()].filter(Boolean).join(', ');
  $('.lab-art').innerHTML = dessertSVG({ base: state.base || 'crepe', sauce, topping: state.topping, title: name, seed: 11 });
  $('#lab-result-title').textContent = state.step === 3 ? name.charAt(0).toUpperCase() + name.slice(1) : 'Aperçu en direct';
  $('.recipe-list').innerHTML = [sauce, top].filter(Boolean).map((p) => `<li><button type="button" class="link-btn" data-sheet="${p.id}">${p.name}</button></li>`).join('');
  if (reveal) { box.classList.remove('is-revealed'); void box.offsetWidth; box.classList.add('is-revealed'); }
  else box.classList.remove('is-revealed');
}

function go(step) {
  state.step = step;
  renderPanel();
  renderResult(step === 3);
  $('#lab-step-title').focus({ preventScroll: true });
  if (step === 3 && window.innerWidth < 1000) $('.lab-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function initBuilder() {
  const q = new URLSearchParams(location.search);
  if (LAB_BASES.includes(q.get('base'))) state.base = q.get('base');
  if (byId(q.get('nappage'))?.family === 'nappages') state.nappage = q.get('nappage');
  if (q.has('topping')) state.topping = byId(q.get('topping')) ? q.get('topping') : null;
  const startStep = state.base && state.nappage ? (state.topping !== undefined ? 3 : 2) : state.base ? 1 : 0;

  $('.option-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.option'); if (!b) return;
    if (b.dataset.base) state.base = b.dataset.base;
    if (b.dataset.nappage) state.nappage = b.dataset.nappage;
    if (b.dataset.topping !== undefined) state.topping = b.dataset.topping || null;
    document.querySelectorAll('.option').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    renderNav(); renderResult();
    $('[data-lab-next]').focus({ preventScroll: true });
  });
  $('[data-lab-next]').addEventListener('click', () => go(state.step + 1));
  $('[data-lab-back]').addEventListener('click', () => go(state.step - 1));
  $('[data-lab-restart]').addEventListener('click', () => { Object.assign(state, { base: null, nappage: null, topping: undefined }); history.replaceState(null, '', location.pathname + '#lab'); go(0); });
  $('[data-lab-add]').addEventListener('click', () => {
    [state.nappage, state.topping].filter(Boolean).forEach((id) => addToSelection(id));
  });
  $('[data-lab-share]').addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}?base=${state.base}&nappage=${state.nappage}${state.topping ? `&topping=${state.topping}` : '&topping='}#lab`;
    try { await navigator.clipboard.writeText(url); toast('Lien de la création copié'); } catch { toast('Copie impossible dans ce navigateur'); }
  });
  state.step = startStep;
  renderPanel();
  renderResult(startStep === 3);
}

/* ---------- Calculateur ---------- */
const FORMATS = [
  { id: 'f320', label: 'Flacon 320 g', g: 320, pail: false },
  { id: 'f600', label: 'Flacon 600 g', g: 600, pail: false },
  { id: 'f900', label: 'Flacon 900 g', g: 900, pail: false },
  { id: 's3', label: 'Seau 3 kg', g: 3000, pail: true },
  { id: 's5', label: 'Seau 5 kg', g: 5000, pail: true },
  { id: 's10', label: 'Seau 10 kg', g: 10000, pail: true },
  { id: 's20', label: 'Seau 20 kg', g: 20000, pail: true },
];
const fmtKg = (g) => (g >= 1000 ? `${(g / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} kg` : `${Math.round(g).toLocaleString('fr-FR')} g`);

function initCalc() {
  const form = $('#calc');
  const sel = $('#c-format');
  sel.innerHTML = FORMATS.map((f) => `<option value="${f.id}"${f.id === 'f900' ? ' selected' : ''}>${f.label}</option>`).join('');
  const fields = [
    { el: $('#c-desserts'), min: 1, max: 5000, msg: 'Indiquez un nombre de desserts entre 1 et 5 000.' },
    { el: $('#c-grams'), min: 1, max: 500, msg: 'Indiquez une quantité entre 1 et 500 g par dessert.' },
    { el: $('#c-days'), min: 1, max: 31, msg: 'Indiquez entre 1 et 31 jours d’activité par mois.' },
  ];
  const compute = () => {
    let ok = true;
    const v = fields.map(({ el, min, max, msg }) => {
      const n = Number(el.value.replace(',', '.'));
      const valid = el.value !== '' && Number.isFinite(n) && n >= min && n <= max;
      el.setAttribute('aria-invalid', String(!valid));
      document.getElementById(`${el.id}-err`).textContent = valid ? '' : msg;
      if (!valid) ok = false;
      return n;
    });
    const out = $('.calc-out');
    out.toggleAttribute('data-invalid', !ok);
    if (!ok) return;
    const [d, g, days] = v;
    const f = FORMATS.find((x) => x.id === sel.value);
    const daily = d * g, monthly = daily * days, units = Math.ceil(monthly / f.g);
    $('#r-daily').innerHTML = fmtKg(daily);
    $('#r-monthly').innerHTML = fmtKg(monthly);
    $('#r-units').innerHTML = `${units.toLocaleString('fr-FR')} <small>${f.pail ? (units > 1 ? 'seaux' : 'seau') : (units > 1 ? 'flacons' : 'flacon')} de ${f.label.replace(/^(Flacon|Seau) /, '')}</small>`;
    const shown = Math.min(units, 60);
    $('.unit-row').innerHTML = Array.from({ length: shown }, () => `<i class="${f.pail ? 'is-pail' : ''}"></i>`).join('') + (units > shown ? `<span class="more">+ ${units - shown}</span>` : '');
    $('#calc-summary').textContent = `${fmtKg(monthly)} par mois, soit ${units} ${f.label.toLowerCase()}${units > 1 ? ' (arrondi au supérieur)' : ''}.`;
  };
  form.addEventListener('input', compute);
  form.addEventListener('submit', (e) => { e.preventDefault(); compute(); });
  compute();
}

export default function initLab() { initBuilder(); initCalc(); }
