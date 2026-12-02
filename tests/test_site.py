"""Tests fonctionnels Sweetoria (Playwright Python).

Prérequis : `npm run build && npm run preview` (port 4173), puis
    python3 tests/test_site.py [chromium|firefox|webkit|all]
Les captures sont écrites dans tests/screenshots/.
"""
import sys, os, re
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('BASE_URL', 'http://localhost:4173')
PAGES = ['/', '/saveurs.html', '/lab.html', '/pros.html']
SHOTS = os.path.join(os.path.dirname(__file__), 'screenshots')
os.makedirs(SHOTS, exist_ok=True)
results = []

def check(name, cond, detail=''):
    results.append((name, bool(cond), detail))
    print(('PASS ' if cond else 'FAIL ') + name + (f' — {detail}' if detail and not cond else ''))

def collect_errors(page, bucket):
    page.on('pageerror', lambda e: bucket.append(f'pageerror: {e}'))
    page.on('console', lambda m: bucket.append(f'console: {m.text}') if m.type == 'error' else None)
    page.on('requestfailed', lambda r: bucket.append(f'requestfailed: {r.url}'))
    page.on('response', lambda r: bucket.append(f'http {r.status}: {r.url}') if r.status >= 400 else None)

def run(browser_name, p):
    browser = getattr(p, browser_name).launch()
    tag = browser_name

    # 1. Chaque page : pas d'erreur JS, pas de ressource cassée, pas de débordement horizontal
    for w, h in [(1440, 900), (390, 844)]:
        ctx = browser.new_context(viewport={'width': w, 'height': h})
        page = ctx.new_page()
        for path in PAGES:
            errs = []
            collect_errors(page, errs)
            page.goto(BASE + path, wait_until='networkidle')
            page.wait_for_timeout(600)
            check(f'[{tag} {w}] {path} sans erreur', not errs, '; '.join(errs[:3]))
            ow = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            check(f'[{tag} {w}] {path} sans débordement horizontal', ow <= 1, f'{ow}px')
        ctx.close()

    # 2. Liens internes et ancres
    ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
    page = ctx.new_page()
    hrefs = set()
    for path in PAGES:
        page.goto(BASE + path, wait_until='networkidle')
        for a in page.eval_on_selector_all('a[href]', 'els => els.map(e => e.getAttribute("href"))'):
            hrefs.add((path, a))
    for src, href in sorted(hrefs):
        if href.startswith('mailto:'):
            check(f'[{tag}] mailto {src}', 'contact@mysweetoria.com' in unquote(href))
            continue
        if href.startswith('http'):
            continue
        url, _, frag = href.partition('#')
        target = url or src
        r = page.request.get(BASE + target)
        check(f'[{tag}] lien {href} ({src})', r.ok, str(r.status))
        if frag:
            page.goto(BASE + target, wait_until='networkidle')
            page.wait_for_timeout(300)
            exists = page.evaluate(f'!!(document.getElementById({frag!r}) || document.querySelector(\'.thumb-btn[data-id="{frag}"]\'))')
            check(f'[{tag}] ancre #{frag}', exists)

    # 3. Explorateur : filtres, recherche, carrousel, sélection
    page.goto(BASE + '/saveurs.html', wait_until='networkidle')
    total = page.locator('.thumb-btn').count()
    check(f'[{tag}] explorateur : 34 références', total == 34, str(total))
    page.click('[data-group="fruitees"]')
    n = page.locator('.thumb-btn').count()
    check(f'[{tag}] filtre Fruitées', n == 4, str(n))
    page.click('[data-group="all"]')
    page.fill('#search', 'pistache')
    n = page.locator('.thumb-btn').count()
    check(f'[{tag}] recherche « pistache »', n >= 5, str(n))
    page.fill('#search', 'zzzz')
    check(f'[{tag}] recherche vide affiche un message', page.locator('.no-result').is_visible())
    page.click('[data-clear-search]')
    page.click('.thumb-btn[data-id="framboise"]')
    expect(page.locator('#stage-title')).to_have_text('Framboise')
    check(f'[{tag}] sélection d’une saveur', True)
    bg = page.evaluate("getComputedStyle(document.querySelector('.explorer')).getPropertyValue('--flavor-bg').trim()")
    check(f'[{tag}] couleur dynamique', bg.lower() == '#b52646', bg)
    page.click('[data-next]')
    check(f'[{tag}] bouton suivant', page.locator('#stage-title').inner_text() != 'Framboise')
    page.click('.stage-info [data-add]')
    page.wait_for_timeout(200)
    check(f'[{tag}] ajout à la sélection', page.locator('[data-sel-count]').first.inner_text() == '1')

    # 4. Fiche produit et vue 360°
    page.click('.thumb-btn[data-id="chocolat"]')
    page.click('.stage-info [data-spin]')
    check(f'[{tag}] fiche 360 ouverte', page.locator('#product-sheet[open] .spin').count() == 1)
    page.fill('#spin-chocolat', '4') if browser_name == 'chromium' else page.eval_on_selector('#spin-chocolat', 'e => { e.value = 4; e.dispatchEvent(new Event("input")); }')
    src = page.get_attribute('#product-sheet .spin-stage img', 'src')
    check(f'[{tag}] 360 change d’angle', src.endswith('chocolat-4.webp'), src)
    page.keyboard.press('Escape')
    page.wait_for_timeout(200)
    check(f'[{tag}] fiche fermée par Échap', page.locator('#product-sheet[open]').count() == 0)

    # 5. Tiroir de sélection : quantité, format, mailto, persistance
    page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(500)
    page.click('.header-actions [data-open-selection]')
    page.click('.sel-item [data-step="1"]')
    qty = page.input_value('.sel-item input[type=number]')
    check(f'[{tag}] quantité +1', qty == '2', qty)
    href = unquote(page.get_attribute('[data-send]', 'href'))
    check(f'[{tag}] e-mail contient la sélection', 'quantité souhaitée : 2' in href, href[:120])
    page.reload(wait_until='networkidle')
    page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(300)
    check(f'[{tag}] sélection conservée après rechargement', page.locator('[data-sel-count]').first.inner_text() == '2')
    page.click('.header-actions [data-open-selection]')
    page.click('[data-remove="0"]')
    check(f'[{tag}] retrait d’un produit', page.locator('.sel-item').count() == 0)
    page.keyboard.press('Escape')

    # 6. Sweetoria Lab
    page.goto(BASE + '/lab.html', wait_until='networkidle')
    page.click('[data-base="gaufre"]')
    page.click('[data-lab-next]')
    expect(page.locator('#lab-step-title')).to_have_text('Choisissez un nappage')
    page.click('[data-nappage="matcha"]')
    page.click('[data-lab-next]')
    expect(page.locator('#lab-step-title')).to_have_text('Ajoutez un topping')
    page.click('[data-topping="eclats-pistache"]')
    page.click('[data-lab-next]')
    expect(page.locator('#lab-step-title')).to_have_text('Votre création')
    title = page.locator('#lab-result-title').inner_text()
    check(f'[{tag}] Lab : création finale', 'Gaufre' in title and 'matcha' in title, title)
    check(f'[{tag}] Lab : produits utilisés listés', page.locator('.recipe-list li').count() == 2)
    page.click('[data-lab-restart]')
    check(f'[{tag}] Lab : recommencer', page.locator('[data-base]').count() == 5)
    page.goto(BASE + '/lab.html?base=donut&nappage=fraise&topping=#lab', wait_until='networkidle')
    check(f'[{tag}] Lab : préréglage par URL', 'Donut' in page.locator('#lab-result-title').inner_text())

    # 7. Calculateur
    page.fill('#c-desserts', '100'); page.fill('#c-grams', '30'); page.fill('#c-days', '20')
    page.select_option('#c-format', 's5')
    page.wait_for_timeout(100)
    d = page.inner_text('#r-daily'); m = page.inner_text('#r-monthly'); u = page.inner_text('#r-units')
    check(f'[{tag}] calcul quotidien 3 kg', d.strip() == '3 kg', d)
    check(f'[{tag}] calcul mensuel 60 kg', m.strip() == '60 kg', m)
    check(f'[{tag}] 12 seaux de 5 kg', u.startswith('12'), u)
    page.fill('#c-days', '40')
    check(f'[{tag}] message d’erreur', page.inner_text('#c-days-err') != '')

    # 8. Menu mobile + clavier
    mctx = browser.new_context(viewport={'width': 375, 'height': 812})
    mp = mctx.new_page()
    mp.goto(BASE + '/', wait_until='networkidle')
    mp.click('.menu-toggle')
    mp.wait_for_timeout(700)
    check(f'[{tag}] menu mobile ouvert', mp.locator('.mobile-menu.is-open').count() == 1)
    mp.keyboard.press('Escape')
    mp.wait_for_timeout(300)
    check(f'[{tag}] menu mobile fermé', mp.locator('.mobile-menu.is-open').count() == 0)
    mp.goto(BASE + '/', wait_until='networkidle')
    mp.keyboard.press('Tab')
    focused = mp.evaluate('document.activeElement.className')
    check(f'[{tag}] premier Tab : lien d’évitement', 'skip-link' in focused, focused)
    mctx.close()

    # 9. Mouvement réduit
    rctx = browser.new_context(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
    rp = rctx.new_page()
    rp.goto(BASE + '/', wait_until='networkidle')
    staged = rp.locator('.parade.is-staged').count()
    check(f'[{tag}] reduced-motion : parade en défilement simple', staged == 0)
    vis = rp.evaluate("getComputedStyle(document.querySelector('.parade-item .parade-bottle')).opacity")
    check(f'[{tag}] reduced-motion : flacons visibles', vis == '1', vis)
    rctx.close()

    # 10. Captures
    if browser_name == 'chromium':
        for w, h, label in [(1440, 900, 'desktop'), (390, 844, 'mobile')]:
            c = browser.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce')
            pg = c.new_page()
            for path in PAGES:
                pg.goto(BASE + path, wait_until='networkidle'); pg.wait_for_timeout(500)
                name = (path.strip('/').replace('.html', '') or 'accueil')
                pg.screenshot(path=f'{SHOTS}/{label}-{name}.png')
            c.close()
    browser.close()

if __name__ == '__main__':
    which = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
    names = ['chromium', 'firefox', 'webkit'] if which == 'all' else [which]
    with sync_playwright() as p:
        for n in names:
            try:
                run(n, p)
            except Exception as e:
                check(f'[{n}] exécution', False, repr(e)[:300])
    failed = [r for r in results if not r[1]]
    print(f'\n{len(results) - len(failed)}/{len(results)} vérifications réussies')
    sys.exit(1 if failed else 0)
