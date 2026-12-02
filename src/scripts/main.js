import '../styles/main.css';
import { initHeader, initReveal, initCopyButtons } from './ui.js';
import { initDrips } from './drips.js';
import { initSelectionUI } from './selection.js';
import { initSheet } from './sheet.js';
import { updated, formatDate } from './data.js';

document.documentElement.classList.add('js');

const pages = {
  home: () => import('./home.js'),
  saveurs: () => import('./explorer.js'),
  lab: () => import('./lab.js'),
  pros: () => Promise.resolve({ default: () => {} }),
};

async function boot() {
  initDrips();
  initHeader();
  initSelectionUI();
  initSheet();
  initCopyButtons();
  document.querySelectorAll('[data-updated]').forEach((el) => {
    el.textContent = formatDate(updated);
    el.setAttribute('datetime', updated);
  });
  const page = document.body.dataset.page;
  if (pages[page]) { const mod = await pages[page](); await mod.default?.(); }
  initReveal();
}
boot();
