// Fiche produit (dialog) + vue 360° à partir des 8 angles studio transmis par Sweetoria.
import { byId, familyOf, formatsOf, applyFlavor } from './data.js';
import { reducedMotion } from './ui.js';

// IMAGE : vue 360° : public/images/spin/<id>-0.webp à <id>-7.webp + spinFrames: 8 dans products.json (voir GUIDE.md)
export function spinViewer(p, { autoplay = true } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'spin';
  const frames = Array.from({ length: p.spinFrames }, (_, i) => `/images/spin/${p.id}-${i}.webp`);
  wrap.innerHTML = `
    <div class="spin-stage" role="img" aria-label="${p.name}, vue tournante sur 8 angles">
      <img src="${frames[0]}" alt="" width="300" height="720" draggable="false">
    </div>
    <label class="visually-hidden" for="spin-${p.id}">Angle de vue</label>
    <input id="spin-${p.id}" type="range" min="0" max="${frames.length - 1}" step="1" value="0" aria-valuetext="Face">
    <p class="spin-hint">Faites glisser le flacon pour le tourner</p>`;
  frames.forEach((src) => { const im = new Image(); im.src = src; }); // préchargement
  const img = wrap.querySelector('img');
  const range = wrap.querySelector('input');
  const stage = wrap.querySelector('.spin-stage');
  const names = ['Face', 'Trois-quarts droit', 'Profil droit', 'Dos trois-quarts droit', 'Dos', 'Dos trois-quarts gauche', 'Profil gauche', 'Trois-quarts gauche'];
  let idx = 0, timer;
  const set = (i) => {
    idx = ((i % frames.length) + frames.length) % frames.length;
    img.src = frames[idx]; range.value = idx; range.setAttribute('aria-valuetext', names[idx] || `Angle ${idx + 1}`);
  };
  range.addEventListener('input', () => { stop(); set(Number(range.value)); });
  let startX = null, startIdx = 0;
  stage.addEventListener('pointerdown', (e) => { stop(); startX = e.clientX; startIdx = idx; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', (e) => { if (startX === null) return; set(startIdx - Math.round((e.clientX - startX) / 40)); });
  const end = () => { startX = null; };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  const stop = () => clearInterval(timer);
  if (autoplay && !reducedMotion()) {
    let n = 0;
    timer = setInterval(() => { set(idx + 1); if (++n >= frames.length) stop(); }, 260);
  }
  wrap.stop = stop;
  return wrap;
}

let dialog;
export function openSheet(id, { spin = false } = {}) {
  const p = byId(id);
  if (!p) return;
  const fam = familyOf(p);
  dialog ||= document.getElementById('product-sheet');
  applyFlavor(dialog, p);
  const media = dialog.querySelector('.sheet-media');
  const body = dialog.querySelector('.sheet-body');
  media.innerHTML = '';
  if (spin && p.spinFrames) media.append(spinViewer(p));
  else {
    const kind = p.imageKind === 'famille' ? 'is-family' : '';
    media.innerHTML = `<img class="${kind}" src="${p.image}" alt="${p.imageKind === 'famille' ? `Illustration de la gamme ${fam.name}` : `Flacon Sweetoria ${p.name}`}" width="400" height="900">`;
  }
  const formats = formatsOf(p);
  body.innerHTML = `
    <p class="family">${fam.name}</p>
    <h2 id="sheet-title">${p.name}</h2>
    ${p.tagline ? `<p class="tag"><strong>${p.tagline}</strong></p>` : ''}
    ${p.line ? `<p>${p.line}</p>` : `<p>${fam.lede}</p>`}
    <ul class="spec-list">
      <li><strong>Gamme</strong><span>${fam.name}</span></li>
      <li><strong>Conditionnements</strong><span>${p.status === 'a-confirmer' ? 'À confirmer' : formats.join(', ')}</span></li>
      ${p.spec ? `<li><strong>Caractéristique</strong><span>${p.spec}</span></li>` : ''}
      <li><strong>Usage suggéré</strong><span>${fam.usage}</span></li>
    </ul>
    ${p.note ? `<p class="note">${p.note}</p>` : ''}
    ${p.imageKind === 'gamme' ? '<p class="note">Visuel extrait de la photo de gamme Sweetoria.</p>' : ''}
    ${p.imageKind === 'famille' ? '<p class="note">Illustration de la gamme, extraite du catalogue Sweetoria.</p>' : ''}
    <div class="btn-row">
      <button class="btn" type="button" data-add="${p.id}">Ajouter à ma sélection</button>
      ${p.spinFrames ? `<button class="btn btn--ghost" type="button" data-sheet-spin="${p.id}">${spin ? 'Voir le flacon de face' : 'Voir en 360°'}</button>` : ''}
    </div>`;
  if (!dialog.open) dialog.showModal();
}

export function initSheet() {
  dialog = document.getElementById('product-sheet');
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => dialog.querySelector('.spin')?.stop?.());
  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-sheet]');
    if (open) { e.preventDefault(); openSheet(open.dataset.sheet, { spin: open.hasAttribute('data-spin') }); }
    const sp = e.target.closest('[data-sheet-spin]');
    if (sp) { dialog.querySelector('.spin')?.stop?.(); openSheet(sp.dataset.sheetSpin, { spin: !dialog.querySelector('.spin') }); }
  });
}
