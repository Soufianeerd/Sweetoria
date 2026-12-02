// GSAP n'est chargé que sur grand écran, quand la scénographie de la parade est active.
let gsap, ScrollTrigger;
import { byId, products, families, applyFlavor } from './data.js';
import { reducedMotion } from './ui.js';
import { dessertSVG } from './illustrations.js';


const PARADE = ['pistache', 'caramel', 'chocolat', 'framboise', 'mangue', 'matcha', 'chocolat-noisette', 'fraise', 'speculoos', 'passion'];

const INSPIRATIONS = [
  { title: 'Crêpes', base: 'crepe', sauce: 'chocolat-noisette', topping: 'eclats-noisettes-grillees', text: 'Chocolat-noisette et éclats de noisettes grillées.' },
  { title: 'Glaces', base: 'glace', sauce: 'framboise', topping: null, text: 'Un trait de framboise sur trois boules.' },
  { title: 'Gaufres', base: 'gaufre', sauce: 'caramel-beurre-sale', topping: 'eclats-caramel-beurre-sale', text: 'Caramel au beurre salé, éclats de caramel.' },
  { title: 'Donuts', base: 'donut', sauce: 'matcha', topping: 'eclats-pistache', text: 'Glaçage matcha et éclats de pistache.' },
  { title: 'Bubble waffles', base: 'bubble', sauce: 'speculoos', topping: 'eclats-caramel-beurre-sale', text: 'Chantilly, spéculoos et caramel croquant.' },
  { title: 'Desserts à l’assiette', base: 'assiette', sauce: 'mangue', topping: null, text: 'Une virgule de mangue pour dresser l’assiette.' },
  { title: 'Boissons gourmandes', base: 'boisson', sauce: 'caramel', topping: 'eclats-caramel-beurre-sale', text: 'Un latte nappé de caramel nature.' },
  { title: 'Pâtisseries', base: 'patisserie', sauce: 'pistache', topping: 'eclats-pistache', text: 'Tartelette crème, pistache et éclats.' },
];
const DISPLAY = { 'chocolat-noisette': 'Choco-noisette', caramel: 'Caramel' };
const LAB_BASES = ['crepe', 'gaufre', 'pancakes', 'glace', 'donut'];

function renderParade() {
  const list = document.querySelector('.parade-list');
  const dots = document.querySelector('.parade-dots');
  const items = PARADE.map(byId);
  list.innerHTML = items.map((p, i) => {
    const r = (n) => (((i + 1) * 9301 + n * 49297) % 233280) / 233280;
    const drops = Array.from({ length: 6 }, (_, k) => `<span style="left:${(8 + r(k) * 84).toFixed(1)}%;top:${(10 + r(k + 7) * 75).toFixed(1)}%;width:${(10 + r(k + 3) * 26).toFixed(0)}px;aspect-ratio:.8"></span>`).join('');
    return `<li class="parade-item" style="--bg:${p.colors.bg};--deep:${p.colors.deep};--ink:${p.colors.ink};--accent:${p.colors.accent}" data-i="${i}" id="parade-${p.id}">
      <div class="parade-drops" aria-hidden="true">${drops}</div>
      <p class="parade-name" aria-hidden="true" data-word="${DISPLAY[p.id] || p.name}"></p>
      <div class="parade-bottle reveal"><img src="${p.image}" srcset="${p.imageSmall} 272w, ${p.image} 600w" sizes="(min-width: 900px) 26vw, 52vw" alt="Flacon Sweetoria nappage ${p.name}" width="600" height="1400" loading="lazy" decoding="async"></div>
      <div class="parade-copy">
        <h3>${p.name}</h3>
        <p class="tag">${p.tagline}</p>
        <p>${p.line}</p>
        <button class="btn" type="button" data-sheet="${p.id}">Découvrir ce produit</button>
      </div>
    </li>`;
  }).join('');
  dots.innerHTML = items.map((p, i) => `<li><button type="button" data-go="${i}" style="--dot:${p.colors.bg}" aria-label="Aller à la saveur ${p.name}"><span class="dot-label">${p.name}</span></button></li>`).join('');
  return items;
}

function stageParade(items) {
  const section = document.querySelector('.parade');
  const track = section.querySelector('.parade-track');
  const stage = section.querySelector('.parade-stage');
  const els = [...section.querySelectorAll('.parade-item')];
  const dotBtns = [...section.querySelectorAll('[data-go]')];
  const n = items.length;
  section.classList.add('is-staged');
  section.style.setProperty('--n', n);
  els.forEach((el) => el.querySelector('.reveal')?.classList.remove('reveal'));
  let cur = -1;

  const setStage = (i) => {
    const p = items[i];
    stage.style.setProperty('--stage-bg', p.colors.bg);
    stage.style.setProperty('--stage-ink', p.colors.ink);
    dotBtns.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  };

  const go = (i, dir) => {
    if (i === cur) return;
    const prev = els[cur];
    const next = els[i];
    setStage(i);
    if (prev) {
      prev.classList.remove('is-active'); prev.classList.add('is-leaving');
      gsap.to(prev.querySelector('.parade-bottle'), { yPercent: -45 * dir, rotate: 14 * dir, scale: 0.82, autoAlpha: 0, duration: 0.6, ease: 'power3.in', overwrite: true });
      gsap.to(prev.querySelectorAll('.parade-name, .parade-copy, .parade-drops'), { autoAlpha: 0, y: -40 * dir, duration: 0.45, ease: 'power2.in', overwrite: true, onComplete: () => prev.classList.remove('is-leaving') });
    }
    next.classList.add('is-active');
    gsap.fromTo(next.querySelector('.parade-bottle'), { yPercent: 60 * dir, rotate: -16 * dir, scale: 0.78, autoAlpha: 0 }, { yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1, ease: 'back.out(1.5)', delay: 0.12, overwrite: true });
    gsap.fromTo(next.querySelector('.parade-name'), { autoAlpha: 0, xPercent: -50 + 14 * dir, y: 0 }, { autoAlpha: 0.9, xPercent: -50, duration: 0.9, ease: 'power3.out', overwrite: true });
    gsap.fromTo(next.querySelector('.parade-copy').children, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.6, delay: 0.25, ease: 'power3.out', overwrite: true });
    gsap.set(next.querySelector('.parade-copy'), { autoAlpha: 1, y: 0 });
    gsap.set(next.querySelector('.parade-drops'), { autoAlpha: 1, y: 0 });
    gsap.fromTo(next.querySelectorAll('.parade-drops span'), { scale: 0, y: -80 }, { scale: 1, y: 0, stagger: 0.05, duration: 0.8, delay: 0.3, ease: 'back.out(2)', overwrite: true });
    cur = i;
  };

  const st = ScrollTrigger.create({
    trigger: track, start: 'top top', end: 'bottom bottom',
    onUpdate(self) {
      const f = self.progress * n;
      const i = Math.min(n - 1, Math.floor(f));
      if (i !== cur) go(i, self.direction >= 0 ? 1 : -1);
      // Dérive continue pilotée par le scroll
      const local = f - i;
      const el = els[i];
      gsap.set(el.querySelector('.parade-name'), { x: `${(0.5 - local) * 10}vw` });
      gsap.set(el.querySelector('.parade-drops'), { y: (0.5 - local) * 120 });
    },
  });
  go(0, 1);

  dotBtns.forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.go);
    const y = st.start + ((i + 0.5) / n) * (st.end - st.start);
    window.scrollTo({ top: y, behavior: 'smooth' });
  }));
  return st;
}

function renderFamilies() {
  const host = document.querySelector('.family-list');
  host.innerHTML = families.map((f) => {
    const count = products.filter((p) => p.family === f.id).length;
    const c = { nappages: '#C58A37', fourrages: '#7A3F2C', toppings: '#E2B06A', 'fruits-secs': '#8A9445', pates: '#D9C08E', chocolat: '#3B2017' }[f.id];
    const visual = f.id === 'nappages'
      ? `<div class="family-visual is-bottles" style="--c:${c}">${['fraise', 'caramel', 'pistache'].map((id) => `<img src="${byId(id).imageSmall}" alt="" width="272" height="640" loading="lazy">`).join('')}</div>`
      : `<div class="family-visual" style="--c:${c}"><img src="${f.image}" alt="" width="260" height="120" loading="lazy"></div>`;
    return `<article class="family-row reveal" id="gamme-${f.id}">
      <div><h3>${f.name}</h3><p class="count">${count} référence${count > 1 ? 's' : ''} au catalogue</p></div>
      <div><p>${f.lede}</p><ul class="family-formats" aria-label="Conditionnements">${f.formats.map((x) => `<li>${x}</li>`).join('')}</ul>
      <p style="margin-top:1.2rem"><a class="btn btn--small btn--ghost" href="/saveurs.html#famille-${f.id}">${f.cta}</a></p></div>
      ${visual}
    </article>`;
  }).join('');
}

function renderInspirations() {
  const host = document.querySelector('.insp-grid');
  host.innerHTML = INSPIRATIONS.map((it, i) => {
    const sauce = byId(it.sauce);
    const href = LAB_BASES.includes(it.base)
      ? `/lab.html?base=${it.base}&nappage=${it.sauce}${it.topping ? `&topping=${it.topping}` : ''}#lab`
      : `/saveurs.html#${it.sauce}`;
    return `<a class="insp reveal" href="${href}" style="--bg:${sauce.colors.accent};--ink:#24100A">
      ${dessertSVG({ base: it.base, sauce, topping: it.topping, title: `${it.title} : ${it.text}`, seed: i + 4 })}
      <div class="insp-body"><h3>${it.title}</h3><p>${it.text}</p><span class="compose">${LAB_BASES.includes(it.base) ? 'Composer la mienne au Lab' : `Voir le nappage ${sauce.name.toLowerCase()}`}</span></div>
    </a>`;
  }).join('');
}

function heroParallax() {
  if (reducedMotion()) return;
  gsap.to('.hero-bottles', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

export default async function initHome() {
  const items = renderParade();
  renderFamilies();
  renderInspirations();
  const art = document.getElementById('lab-teaser-art');
  if (art) art.innerHTML = dessertSVG({ base: 'pancakes', sauce: byId('caramel'), topping: 'eclats-caramel-beurre-sale', title: 'Pancakes nappés de caramel et éclats de caramel au beurre salé', seed: 9 });
  const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px)');
  if (mq.matches && !reducedMotion()) {
    ({ gsap } = await import('gsap'));
    ({ ScrollTrigger } = await import('gsap/ScrollTrigger'));
    gsap.registerPlugin(ScrollTrigger);
    heroParallax();
    stageParade(items);
  }
  mq.addEventListener('change', () => location.reload());
  // fiche produit colorée depuis la parade
  document.querySelectorAll('.parade-item').forEach((el, i) => applyFlavor(el, items[i]));
}
