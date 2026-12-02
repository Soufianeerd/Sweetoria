// Illustrations vectorielles des desserts (originales, non contractuelles) pour le Lab et les inspirations.
const DOUGH = '#E7B566', DOUGH_D = '#B97A32', CREAM = '#FFF8EA';

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const plate = `<ellipse cx="200" cy="276" rx="172" ry="30" fill="#2a140d" opacity=".12"/>
  <ellipse cx="200" cy="268" rx="168" ry="30" fill="#FFFDF8"/><ellipse cx="200" cy="266" rx="128" ry="20" fill="none" stroke="#2a140d" stroke-opacity=".08" stroke-width="3"/>`;

export const BASES = {
  crepe: {
    label: 'Crêpe',
    art: `${plate}
      <path d="M78 252 C120 150 250 120 330 200 L318 248 C250 238 150 240 78 252Z" fill="${DOUGH_D}"/>
      <path d="M86 246 C130 162 246 138 318 206 L306 240 C240 232 152 234 86 246Z" fill="${DOUGH}"/>
      <path d="M120 250 C160 190 240 176 300 226 L292 256 C240 248 170 250 120 250Z" fill="#EEC57B"/>
      ${[[150, 214, 7], [190, 198, 5], [232, 214, 6], [262, 228, 4], [176, 234, 4], [126, 228, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${DOUGH_D}" opacity=".55"/>`).join('')}`,
    drizzle: 'M104 232 C130 206 150 238 170 206 S206 232 222 200 S258 226 276 204 S300 222 306 214',
    box: [110, 190, 190, 50],
  },
  gaufre: {
    label: 'Gaufre',
    art: `${plate}<g transform="rotate(-6 200 190)">
      <rect x="98" y="116" width="204" height="146" rx="26" fill="${DOUGH_D}"/>
      <rect x="104" y="110" width="192" height="140" rx="24" fill="${DOUGH}"/>
      ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${118 + c * 34}" y="${123 + r * 30}" width="26" height="22" rx="5" fill="${DOUGH_D}" opacity=".55"/>`).join('')).join('')}
      </g>`,
    drizzle: 'M110 150 C140 120 150 190 180 140 S220 200 240 140 S280 190 296 150',
    box: [112, 120, 180, 110],
  },
  pancakes: {
    label: 'Pancakes',
    art: `${plate}
      ${[250, 222, 194, 166].map((y, i) => `<rect x="${92 + i * 3}" y="${y - 20}" width="${216 - i * 6}" height="26" rx="13" fill="${DOUGH_D}"/>
      <ellipse cx="200" cy="${y - 20}" rx="${108 - i * 3}" ry="20" fill="${i === 3 ? DOUGH : '#DDA556'}"/>`).join('')}`,
    drizzle: 'M118 146 C150 132 170 160 200 138 S250 158 284 142 M150 148 C152 170 150 186 152 196 M246 150 C248 172 246 200 248 210',
    box: [120, 130, 160, 26],
  },
  glace: {
    label: 'Glace',
    art: `${plate}
      <path d="M150 150 L250 150 L204 262 Q200 270 196 262Z" fill="#D9A257"/>
      <path d="M160 160 L230 240 M180 154 L240 210 M200 152 L246 180 M240 160 L176 236 M220 154 L164 200 M196 152 L156 176" stroke="#B57A33" stroke-width="5" stroke-linecap="round"/>
      <circle cx="172" cy="138" r="40" fill="#FBE8C8"/><circle cx="230" cy="136" r="40" fill="#F6D6E0"/><circle cx="201" cy="98" r="38" fill="${CREAM}"/>
      <path d="M134 150 Q150 166 166 152 Q182 168 200 152 Q218 168 234 152 Q252 166 268 150" fill="none" stroke="#2a140d" stroke-opacity=".08" stroke-width="5"/>`,
    drizzle: 'M168 82 C190 62 214 70 232 92 S226 120 244 132 M180 90 C170 110 150 112 148 132 M212 100 C206 126 214 140 200 160',
    box: [150, 70, 100, 70],
  },
  donut: {
    label: 'Donut',
    art: `${plate}
      <ellipse cx="200" cy="222" rx="118" ry="58" fill="${DOUGH_D}"/>
      <ellipse cx="200" cy="210" rx="116" ry="56" fill="${DOUGH}"/>
      <ellipse cx="200" cy="206" rx="34" ry="15" fill="#FFFDF8"/><ellipse cx="200" cy="210" rx="34" ry="13" fill="${DOUGH_D}" opacity=".5"/>`,
    drizzle: 'M104 200 C120 170 160 160 180 178 M220 178 C240 160 280 168 296 196 C300 220 270 236 240 238 C210 240 200 230 180 240 C150 246 110 232 104 212',
    box: [100, 160, 200, 80],
    sauceAsGlaze: true,
  },
  bubble: {
    label: 'Bubble waffle',
    art: `${plate}
      <path d="M150 150 L250 150 L222 262 L178 262Z" fill="#F4E9D8"/><path d="M150 150 L250 150 L244 176 L156 176Z" fill="#E9D7BB"/>
      ${Array.from({ length: 14 }, (_, i) => { const a = i / 13; return `<circle cx="${140 + a * 120}" cy="${130 - Math.sin(a * Math.PI) * 40 + (i % 2) * 14}" r="17" fill="${i % 2 ? DOUGH : '#ECBD70'}" stroke="${DOUGH_D}" stroke-width="3"/>`; }).join('')}
      <circle cx="200" cy="104" r="30" fill="${CREAM}"/><circle cx="178" cy="114" r="22" fill="${CREAM}"/><circle cx="224" cy="114" r="22" fill="${CREAM}"/>`,
    drizzle: 'M170 96 C190 78 214 82 230 100 S214 126 236 134 M180 112 C172 128 162 126 160 142',
    box: [156, 80, 90, 50],
  },
  boisson: {
    label: 'Boisson gourmande',
    art: `${plate}
      <path d="M140 110 L260 110 L246 262 Q244 270 236 270 L164 270 Q156 270 154 262Z" fill="#FFFDF8" fill-opacity=".7" stroke="#2a140d" stroke-opacity=".15" stroke-width="3"/>
      <path d="M146 150 L254 150 L246 262 Q244 268 236 268 L164 268 Q156 268 154 262Z" fill="#9A6440"/>
      <path d="M144 132 L256 132 L254 152 L146 152Z" fill="#E7C9A4"/>
      <circle cx="170" cy="104" r="26" fill="${CREAM}"/><circle cx="200" cy="92" r="30" fill="${CREAM}"/><circle cx="230" cy="104" r="26" fill="${CREAM}"/><rect x="150" y="104" width="100" height="30" fill="${CREAM}"/>
      <rect x="226" y="30" width="10" height="90" rx="5" fill="#B52646" transform="rotate(14 231 75)"/>`,
    drizzle: 'M158 100 C178 80 196 112 212 84 S240 104 246 96 M176 108 C174 130 178 150 176 170',
    box: [150, 70, 100, 40],
  },
  assiette: {
    label: 'Dessert à l’assiette',
    art: `${plate}
      <path d="M118 236 L260 198 L292 236 Z" fill="#F1DDBD"/>
      <path d="M118 236 L292 236 L292 252 L118 252Z" fill="${DOUGH_D}"/>
      <path d="M118 210 L260 172 L260 198 L118 236Z" fill="#5A2E1E"/><path d="M118 186 L260 148 L260 172 L118 210Z" fill="#F7E7CC"/><path d="M118 186 L260 148 L292 160 L150 198Z" fill="#6B3A26"/>
      <path d="M260 148 L292 160 L292 236 L260 198Z" fill="#4B2617"/>`,
    drizzle: 'M134 182 C160 170 190 176 214 160 S256 150 280 162 M200 172 C198 190 202 200 200 214 M70 262 C110 250 130 270 160 258',
    box: [140, 150, 140, 30],
  },
  patisserie: {
    label: 'Tartelette',
    art: `${plate}
      <ellipse cx="200" cy="232" rx="112" ry="34" fill="${DOUGH_D}"/>
      <path d="M88 200 L312 200 L304 236 Q200 270 96 236Z" fill="#E3A957"/>
      <ellipse cx="200" cy="200" rx="112" ry="34" fill="#D9984A"/><ellipse cx="200" cy="198" rx="96" ry="26" fill="#F7E7CC"/>`,
    drizzle: 'M118 196 C140 180 160 210 182 188 S220 208 240 186 S272 204 284 196',
    box: [120, 178, 160, 36],
  },
};

const TOPPING_STYLE = {
  'eclats-caramel-beurre-sale': { fill: '#D79A3E', edge: '#9A5B1C', shape: 'cube' },
  'eclats-pistache': { fill: '#9EAE4A', edge: '#5E6A1E', shape: 'shard' },
  'eclats-noisettes-grillees': { fill: '#C08A55', edge: '#7A4A22', shape: 'shard' },
};

function crumbs(topping, box, seed) {
  const st = TOPPING_STYLE[topping];
  if (!st) return '';
  const r = rng(seed);
  const [x, y, w, h] = box;
  return Array.from({ length: 22 }, (_, i) => {
    const cx = x + r() * w, cy = y + r() * h, s = 4 + r() * 5, rot = Math.round(r() * 90);
    const shape = st.shape === 'cube'
      ? `<rect x="${(cx - s / 2).toFixed(1)}" y="${(cy - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="1.5" transform="rotate(${rot} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`
      : `<path d="M${cx.toFixed(1)} ${(cy - s).toFixed(1)} L${(cx + s).toFixed(1)} ${(cy + s * 0.4).toFixed(1)} L${(cx - s * 0.7).toFixed(1)} ${(cy + s * 0.7).toFixed(1)}Z" transform="rotate(${rot} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
    return `<g class="crumb" style="--d:${(i * 0.025).toFixed(3)}s" fill="${st.fill}" stroke="${st.edge}" stroke-width="1.2">${shape}</g>`;
  }).join('');
}

/** Retourne le SVG d'une composition dessert + nappage + topping. */
export function dessertSVG({ base = 'crepe', sauce, topping, title = '', seed = 3 }) {
  const b = BASES[base] || BASES.crepe;
  const color = sauce?.colors.bg || '#7A3F2C';
  const deep = sauce?.colors.deep || '#3A1A10';
  const sauceLayer = sauce
    ? `<path class="drizzle" d="${b.drizzle}" fill="none" stroke="${deep}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(2 4)" pathLength="1200"/>
       <path class="drizzle" d="${b.drizzle}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" pathLength="1200"/>
       <path class="drizzle" d="${b.drizzle}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" transform="translate(-2 -3)" pathLength="1200"/>`
    : '';
  return `<svg viewBox="0 0 400 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title || b.label}">
    ${b.art}${sauceLayer}${crumbs(topping, b.box, seed)}</svg>`;
}
