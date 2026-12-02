// Génère le bord « nappé » des sections : une vague ponctuée de gouttes, déterministe par graine.
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function dripPath(seed = 7, W = 1440, base = 34) {
  const r = rng(seed);
  let x = W;
  let d = `M0 0H${W}V${base}`;
  let maxY = base;
  while (x > 0) {
    if (r() < 0.3 && x > 60) {
      const w = 30 + r() * 34;
      const L = 24 + r() * 76;
      const rad = w * 0.26;
      const xa = x - w * 0.24, xb = x - w * 0.76, y = base + L - rad;
      d += `C${(x - w * 0.12).toFixed(1)} ${base} ${xa.toFixed(1)} ${base + 4} ${xa.toFixed(1)} ${(base + 14).toFixed(1)}`;
      d += `V${y.toFixed(1)}A${rad.toFixed(1)} ${rad.toFixed(1)} 0 0 1 ${xb.toFixed(1)} ${y.toFixed(1)}`;
      d += `V${(base + 14).toFixed(1)}C${xb.toFixed(1)} ${base + 4} ${(x - w * 0.88).toFixed(1)} ${base} ${(x - w).toFixed(1)} ${base}`;
      maxY = Math.max(maxY, base + L);
      x -= w;
    } else {
      const w = Math.min(x, 70 + r() * 150);
      const a = (r() - 0.3) * 30;
      d += `Q${(x - w / 2).toFixed(1)} ${(base + a).toFixed(1)} ${(x - w).toFixed(1)} ${base}`;
      maxY = Math.max(maxY, base + a);
      x -= w;
    }
  }
  d += 'Z';
  return { d, h: Math.ceil(maxY + 2) };
}

export function initDrips(root = document) {
  root.querySelectorAll('[data-drip]').forEach((host, i) => {
    if (host.querySelector(':scope > .drip')) return;
    const seed = Number(host.dataset.drip) || i * 13 + 5;
    const { d, h } = dripPath(seed);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'drip');
    svg.setAttribute('viewBox', `0 0 1440 ${h}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = `<path d="${d}"/>`;
    if (host.dataset.dripColor) svg.style.setProperty('--drip', host.dataset.dripColor);
    host.prepend(svg);
  });
}
