(() => {
'use strict';
const items=[['Caramel nature','caramel','#edc28f'],['Caramel beurre salé','caramel-beurre-sale','#edc28f'],['Chocolat','chocolat','#cfae98'],['Chocolat-noisette','chocolat-noisette','#d7ad91'],['Pistache','pistache','#d5dfa9'],['Framboise','framboise','#f0b5c5'],['Mangue','mangue','#ffdc90'],['Fraise','fraise','#ffc4bf'],['Pop-corn','pop-corn','#ffe0a2'],['Vanille Bourbon','vanille','#f8e9bf']];
const section=document.querySelector('#rotation');if(!section)return;
const select=section.querySelector('select'),stage=section.querySelector('.spin-stage'),range=section.querySelector('input'),status=section.querySelector('output');let frame=0,drag=null,spinToken=0;
for(const [name,slug] of items)select.add(new Option(name,slug));
function draw(n){frame=(n+8)%8;stage.style.backgroundPosition=String(frame*100/7)+'% center';range.value=String(frame);status.textContent=frame*45+'°';stage.setAttribute('aria-label',select.selectedOptions[0].text+' — '+frame*45+' degrés');}
function change(){const item=items.find(x=>x[1]===select.value);section.style.setProperty('--spin-tone',item[2]);stage.style.backgroundImage='url("assets/spin/'+item[1]+'.webp")';draw(0);spinToken++;}
select.addEventListener('change',change);range.addEventListener('input',()=>{spinToken++;draw(Number(range.value))});section.querySelector('[data-prev]').onclick=()=>{spinToken++;draw(frame-1)};section.querySelector('[data-next]').onclick=()=>{spinToken++;draw(frame+1)};
stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();spinToken++;draw(e.key==='Home'?0:e.key==='End'?7:frame+(e.key==='ArrowRight'?1:-1));}});
stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;spinToken++;drag={x:e.clientX,frame};stage.setPointerCapture(e.pointerId)});stage.addEventListener('pointermove',e=>{if(drag)draw(drag.frame+Math.round((e.clientX-drag.x)/35)%8)});for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,()=>{drag=null});
section.querySelector('[data-play]').onclick=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(frame+1);return}const token=++spinToken;let remaining=8;const tick=()=>{if(token!==spinToken||!remaining--)return;draw(frame+1);setTimeout(tick,160)};tick()};change();
})();
