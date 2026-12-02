import { byId, products, families, recipes, dessertSrc, applyFlavor } from './data.js';
import { reducedMotion } from './ui.js';

// GSAP n'est chargé que sur grand écran, quand la scénographie de la parade est active.
let gsap, ScrollTrigger;

const LAB_BASES = ['crepe', 'gaufre', 'pancakes', 'glace', 'donut'];
const PARADE = recipes.filter((r) => r.parade).sort((a, b) => a.parade - b.parade);
const short = (p) => p.name.replace(' (façon Bueno)', '').replace(' au sel de Guérande', '');

/* ---------- Parade : flacon + dessert, avec roulette sur grand écran ---------- */
// IMAGE : parade : flacon = products.json (image/imageSmall), dessert = recipes.json (image) (voir GUIDE.md)
function renderParade() {
  const list = document.querySelector('.parade-list');
  const items = PARADE.map((r) => ({ r, p: byId(r.sauce) }));
  list.innerHTML = items.map(({ r, p }, i) => `
    <li class="parade-item" style="--bg:${p.colors.bg};--deep:${p.colors.deep};--ink:${p.colors.ink};--accent:${p.colors.accent}" data-i="${i}" id="parade-${p.id}">
      <div class="parade-blur" aria-hidden="true"><img src="${dessertSrc(r, true)}" alt="" width="520" height="520" loading="lazy" decoding="async"></div>
      <div class="parade-bottle reveal"><img src="${p.image}" srcset="${p.imageSmall} 272w, ${p.image} 600w" sizes="(min-width: 900px) 24vh, 46vw" alt="Flacon Sweetoria nappage ${p.name}" width="600" height="1400" loading="lazy" decoding="async"></div>
      <div class="parade-copy">
        <h3>${short(p)}</h3>
        <p class="tag">${p.tagline}</p>
        <button class="btn" type="button" data-sheet="${p.id}">Découvrir ce produit</button>
      </div>
      <figure class="parade-dessert">
        <img src="${dessertSrc(r)}" srcset="${dessertSrc(r, true)} 520w, ${dessertSrc(r)} 1000w" sizes="(min-width: 900px) 34vw, 80vw" alt="${r.title} : ${r.text}" width="1000" height="1000" loading="lazy" decoding="async">
        <figcaption><strong>${r.title}</strong> ${r.text}</figcaption>
      </figure>
    </li>`).join('');

  const step = 360 / items.length;
  document.querySelector('.wheel-disc').innerHTML = items.map(({ p }, i) => `
    <button type="button" class="wheel-item" data-go="${i}" style="--a:${i * step}deg" aria-label="Aller à la saveur ${short(p)}">
      <img src="${p.imageSmall}" alt="" width="40" height="94" loading="lazy"><span>${short(p)}</span>
    </button>`).join('');
  return items;
}

function stageParade(items) {
  const section = document.querySelector('.parade');
  const track = section.querySelector('.parade-track');
  const stage = section.querySelector('.parade-stage');
  const disc = section.querySelector('.wheel-disc');
  const els = [...section.querySelectorAll('.parade-item')];
  const wheelBtns = [...section.querySelectorAll('.wheel-item')];
  const n = items.length;
  const step = 360 / n;
  section.classList.add('is-staged');
  section.style.setProperty('--n', n);
  els.forEach((el) => el.querySelector('.reveal')?.classList.remove('reveal'));
  let cur = -1;

  const go = (i, dir) => {
    if (i === cur) return;
    const prev = els[cur];
    const next = els[i];
    const { p } = items[i];
    stage.style.setProperty('--stage-bg', p.colors.bg);
    stage.style.setProperty('--stage-deep', p.colors.deep);
    stage.style.setProperty('--stage-ink', p.colors.ink);
    stage.style.setProperty('--stage-accent', p.colors.accent);
    wheelBtns.forEach((b, k) => b.classList.toggle('is-active', k === i));
    gsap.to(disc, { rotate: -i * step, duration: 0.9, ease: 'back.out(1.2)', overwrite: true });

    if (prev) {
      prev.classList.remove('is-active'); prev.classList.add('is-leaving');
      gsap.to(prev.querySelector('.parade-bottle'), { yPercent: -30 * dir, rotate: 10 * dir, autoAlpha: 0, duration: 0.5, ease: 'power3.in', overwrite: true });
      gsap.to(prev.querySelector('.parade-dessert'), { xPercent: 12, scale: 0.92, autoAlpha: 0, duration: 0.45, ease: 'power3.in', overwrite: true });
      gsap.to(prev.querySelector('.parade-copy'), { autoAlpha: 0, y: -24 * dir, duration: 0.35, ease: 'power2.in', overwrite: true, onComplete: () => prev.classList.remove('is-leaving') });
    }
    next.classList.add('is-active');
    gsap.fromTo(next.querySelector('.parade-bottle'), { yPercent: 40 * dir, rotate: -12 * dir, scale: 0.85, autoAlpha: 0 }, { yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: 'back.out(1.5)', delay: 0.1, overwrite: true });
    gsap.fromTo(next.querySelector('.parade-dessert'), { xPercent: 16, rotate: 4, scale: 0.9, autoAlpha: 0 }, { xPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.2, overwrite: true });
    gsap.set(next.querySelector('.parade-copy'), { autoAlpha: 1, y: 0 });
    gsap.fromTo(next.querySelector('.parade-copy').children, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.55, delay: 0.25, ease: 'power3.out', overwrite: true });
    cur = i;
  };

  const st = ScrollTrigger.create({
    trigger: track, start: 'top top', end: 'bottom bottom',
    onUpdate(self) {
      const f = self.progress * n;
      const i = Math.min(n - 1, Math.floor(f));
      if (i !== cur) go(i, self.direction >= 0 ? 1 : -1);
      gsap.set(els[i].querySelector('.parade-dessert img'), { y: (0.5 - Math.min(1, f - i)) * 30 });
    },
  });
  go(0, 1);

  wheelBtns.forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.go);
    window.scrollTo({ top: st.start + ((i + 0.5) / n) * (st.end - st.start), behavior: 'smooth' });
  }));
}

/* ---------- Gammes ---------- */
// IMAGE : bloc des 6 gammes : 3 flacons pour les nappages, sinon le champ image de categories.json (voir GUIDE.md)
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

/* ---------- Inspirations (photos) ---------- */
// IMAGE : cartes d’inspiration : une photo par recette de recipes.json (voir GUIDE.md)
function renderInspirations() {
  const host = document.querySelector('.insp-grid');
  host.innerHTML = recipes.map((r) => {
    const sauce = byId(r.sauce);
    const lab = r.base && LAB_BASES.includes(r.base);
    const href = lab ? `/lab.html?base=${r.base}&nappage=${r.sauce}&topping=${r.topping || ''}#lab` : `/saveurs.html#${r.sauce}`;
    return `<a class="insp reveal" href="${href}" style="--bg:${r.card || sauce.colors.accent};--ink:#24100A">
      <span class="insp-media"><img src="${dessertSrc(r, true)}" alt="${r.title} : ${r.text}" width="520" height="520" loading="lazy" decoding="async"></span>
      <span class="insp-body"><span class="insp-title">${r.title}</span><span class="insp-text">${r.text}</span>
      <span class="compose">${lab ? 'Composer la mienne au Lab' : `Voir le nappage ${short(sauce).toLowerCase()}`}</span></span>
    </a>`;
  }).join('');
}

/* Mobile : indicateur de position du carrousel horizontal */
function initSwipePager() {
  const list = document.querySelector('.parade-list');
  const pager = document.querySelector('.parade-pager');
  const items = [...list.children];
  pager.innerHTML = items.map(() => '<span></span>').join('');
  const dots = [...pager.children];
  const update = () => {
    const w = items[0].getBoundingClientRect().width + 14;
    const i = Math.min(items.length - 1, Math.round(list.scrollLeft / w));
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  };
  list.addEventListener('scroll', update, { passive: true });
  update();
}

function heroParallax() {
  gsap.to('.hero-bottles', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

export default async function initHome() {
  const items = renderParade();
  renderFamilies();
  renderInspirations();
  const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px)');
  if (mq.matches && !reducedMotion()) {
    ({ gsap } = await import('gsap'));
    ({ ScrollTrigger } = await import('gsap/ScrollTrigger'));
    gsap.registerPlugin(ScrollTrigger);
    heroParallax();
    stageParade(items);
  }
  else initSwipePager();
  mq.addEventListener('change', () => location.reload());
  document.querySelectorAll('.parade-item').forEach((el, i) => applyFlavor(el, items[i].p));
}
