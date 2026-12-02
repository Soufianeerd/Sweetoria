import { products, families, byId, familyOf, formatsOf, applyFlavor, norm } from './data.js';

const state = { group: 'all', q: '', id: 'pistache', format: null };

const $ = (s, r = document) => r.querySelector(s);

function visible() {
  const q = norm(state.q.trim());
  return products.filter((p) => {
    if (state.group !== 'all' && p.group !== state.group) return false;
    if (!q) return true;
    const hay = norm([p.name, p.tagline, p.line, familyOf(p).name, p.spec].filter(Boolean).join(' '));
    return q.split(/\s+/).every((w) => hay.includes(w));
  });
}

// IMAGE : grand flacon de l’explorateur et vignettes : champs image / imageSmall de products.json (voir GUIDE.md)
function renderStage(animate = true) {
  const p = byId(state.id);
  const fam = familyOf(p);
  const section = $('.explorer');
  applyFlavor(section, p);
  const formats = formatsOf(p);
  if (!formats.includes(state.format)) state.format = formats[0];
  const kind = p.imageKind === 'famille' ? 'is-family' : p.imageKind === 'gamme' ? 'is-gamme' : '';
  const alt = p.imageKind === 'famille' ? `Illustration de la gamme ${fam.name}` : `Flacon Sweetoria ${p.name}`;
  $('.stage-visual').innerHTML = `
    <p class="stage-name" aria-hidden="true" data-word="${p.name.split(/[ (]/)[0]}"></p>
    <img class="${kind} ${animate ? 'is-entering' : ''}" src="${p.image}" srcset="${p.imageSmall} 272w, ${p.image} 600w" sizes="(min-width: 960px) 260px, 180px" alt="${alt}" width="600" height="1400" fetchpriority="high">`;
  $('.stage-info').innerHTML = `
    <p class="family">${fam.name}</p>
    <h2 id="stage-title">${p.name}</h2>
    ${p.tagline ? `<p class="tag">${p.tagline}</p>` : ''}
    <p class="measure">${p.line || fam.lede}</p>
    ${p.spec ? `<p><strong>${p.spec}</strong></p>` : ''}
    ${p.status === 'a-confirmer' ? '<p class="badge-confirm">Conditionnements à confirmer</p>' : `
      <div>
        <p class="label" id="fmt-label"><strong>Conditionnements confirmés</strong></p>
        <div class="format-picker" role="group" aria-labelledby="fmt-label">
          ${formats.map((f) => `<button type="button" class="chip" data-format="${f}" aria-pressed="${f === state.format}">${f}</button>`).join('')}
        </div>
      </div>`}
    <div class="btn-row">
      <button class="btn" type="button" data-add="${p.id}" data-format="${state.format || ''}">Ajouter à ma sélection</button>
      <button class="btn btn--ghost" type="button" data-sheet="${p.id}">Découvrir ce produit</button>
      ${p.spinFrames ? `<button class="btn btn--ghost" type="button" data-sheet="${p.id}" data-spin>Voir en 360°</button>` : ''}
    </div>`;
  document.querySelectorAll('.thumb-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === state.id)));
}

function renderCarousel() {
  const list = visible();
  const ul = $('.carousel');
  $('.result-count').textContent = `${list.length} référence${list.length > 1 ? 's' : ''}`;
  $('.no-result').hidden = list.length > 0;
  $('.explorer-stage').hidden = list.length === 0;
  ul.innerHTML = list.map((p) => `<li><button type="button" class="thumb-btn" data-id="${p.id}" aria-pressed="${p.id === state.id}" style="--c:${p.colors.bg};--i:${p.colors.ink}">
      <img src="${p.imageSmall}" alt="" width="80" height="98" loading="lazy" decoding="async">${p.name}</button></li>`).join('');
  if (list.length && !list.some((p) => p.id === state.id)) select(list[0].id, false);
}

function select(id, scroll = true) {
  if (!byId(id)) return;
  state.id = id;
  renderStage();
  history.replaceState(null, '', `#${id}`);
  const btn = document.querySelector(`.thumb-btn[data-id="${id}"]`);
  if (btn && scroll) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function step(d) {
  const list = visible();
  const i = list.findIndex((p) => p.id === state.id);
  const next = list[(i + d + list.length) % list.length];
  if (next) { select(next.id); document.querySelector(`.thumb-btn[data-id="${next.id}"]`)?.focus({ preventScroll: true }); }
}

function renderCatalog() {
  $('.catalog-list').innerHTML = families.map((f) => {
    const refs = products.filter((p) => p.family === f.id);
    return `<section class="catalog-family reveal" id="famille-${f.id}" aria-labelledby="t-${f.id}">
      <div>
        <h2 id="t-${f.id}">${f.name}</h2>
        <p class="lede">${f.lede}</p>
        <p class="meta">${f.formats.join(', ')}</p>
        <img src="${f.image}" alt="" width="220" height="100" loading="lazy">
      </div>
      <ul class="ref-list">
        ${refs.map((p) => `<li class="ref" style="--c:${p.colors.bg}">
          <span class="ref-name">${p.name}${p.status === 'a-confirmer' ? '<small>Visuel transmis, disponibilité à confirmer</small>' : p.spec ? `<small>${p.spec}</small>` : p.tagline ? `<small>${p.tagline}</small>` : ''}</span>
          <span class="ref-actions">
            <button class="btn btn--small btn--ghost" type="button" data-sheet="${p.id}">Fiche<span class="visually-hidden"> ${p.name}</span></button>
            <button class="btn btn--small" type="button" data-add="${p.id}">Ajouter<span class="visually-hidden"> ${p.name} à ma sélection</span></button>
          </span>
        </li>`).join('')}
      </ul>
    </section>`;
  }).join('');
}

export default function initExplorer() {
  // Filtres
  // Les puces sont écrites dans saveurs.html (même liste que categories.json) pour éviter tout décalage au chargement.
  $('.explorer .chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-group]'); if (!b) return;
    state.group = b.dataset.group;
    document.querySelectorAll('[data-group]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderCarousel();
  });
  // Recherche
  const input = $('#search');
  input.addEventListener('input', () => { state.q = input.value; renderCarousel(); });
  document.querySelectorAll('[data-clear-search]').forEach((b) => b.addEventListener('click', () => {
    input.value = ''; state.q = ''; state.group = 'all';
    document.querySelectorAll('[data-group]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.group === 'all')));
    renderCarousel(); input.focus();
  }));
  addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });
  // Carrousel
  $('.carousel').addEventListener('click', (e) => { const b = e.target.closest('.thumb-btn'); if (b) select(b.dataset.id, true); });
  $('.carousel').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  $('[data-prev]').addEventListener('click', () => step(-1));
  $('[data-next]').addEventListener('click', () => step(1));
  // Formats
  $('.stage-info').addEventListener('click', (e) => {
    const b = e.target.closest('[data-format]'); if (!b || b.closest('.btn')) return;
    state.format = b.dataset.format;
    document.querySelectorAll('.format-picker .chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('.stage-info [data-add]').dataset.format = state.format;
  });
  // Balayage tactile sur le flacon
  let sx = null;
  const vis = $('.stage-visual');
  vis.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  vis.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) step(e.clientX < sx ? 1 : -1); sx = null; });

  const hash = decodeURIComponent(location.hash.slice(1));
  if (byId(hash)) state.id = hash;
  renderCarousel();
  renderStage(false);
  renderCatalog();
  if (hash.startsWith('famille-')) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
}
