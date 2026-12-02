from pathlib import Path
from playwright.sync_api import sync_playwright
import mimetypes,base64,json,re
root=Path(__file__).parent
count=0
html=(root/'index.html').read_text();css=(root/'style.css').read_text();js=(root/'app.js').read_text();spin=(root/'spin.js').read_text()
assets={f.relative_to(root).as_posix():'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').rglob('*.webp')}
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script defer src="app.js"></script>','').replace('<script defer src="spin.js"></script>','')
for path,uri in assets.items():html=html.replace('src="'+path+'"','src="'+uri+'"')
js=js.replace("'assets/'+p[1]+'.webp'","imageAssets['assets/'+p[1]+'.webp']")
spin=spin.replace("'url(\"assets/spin/'+item[1]+'.webp\")'","'url(\"'+imageAssets['assets/spin/'+item[1]+'.webp']+'\")'")
setup='const imageAssets='+json.dumps(assets)+';' 
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,375,390,430,768,1024,1280,1440,1920]:
  page=browser.new_page(viewport={'width':w,'height':900},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html);page.add_script_tag(content=setup+js);page.add_script_tag(content=spin);sel=page.locator('#spin-select');assert sel.locator('option').count()==10;count+=1
  for value in sel.locator('option').evaluate_all('(o)=>o.map(x=>x.value)'):
   sel.select_option(value);assert page.locator('#rotation output').inner_text()=='0°';page.locator('[data-prev]').click();assert page.locator('#rotation output').inner_text()=='315°';page.locator('[data-next]').click();assert page.locator('#rotation output').inner_text()=='0°';page.locator('.spin-stage').focus();page.keyboard.press('End');assert page.locator('#rotation output').inner_text()=='315°';page.keyboard.press('Home');assert page.locator('#rotation output').inner_text()=='0°';count+=5
  page.locator('#spin-range').fill('3');assert page.locator('#rotation output').inner_text()=='135°';count+=1
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors;assert 'data:image/webp' in page.locator('.spin-stage').evaluate('(e)=>e.style.backgroundImage');count+=3
  if w in [390,1440]:page.locator('#rotation').screenshot(path=str(root/f'rotation-{w}.png'))
  print('PASS',w,flush=True);page.close()
 browser.close()
print(count,'contrôles validés')
