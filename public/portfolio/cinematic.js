(() => {
'use strict';
const sheet=document.querySelector('link[data-cinematic-sheet]');
const scenes=document.querySelector('.scenes'),card=document.getElementById('card');
if(!sheet||!scenes||!card)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0,angle=122,opacity=.42;
function resetSheen(){cancelAnimationFrame(frame);frame=0;card.style.removeProperty('--sheen-angle');card.style.removeProperty('--sheen-opacity')}
card.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches||document.hidden||sheet.disabled||!document.querySelector('.hero.is-active'))return;
 const rect=card.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)),y=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));
 angle=105+44*x;opacity=.25+.26*(1-y);
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;card.style.setProperty('--sheen-angle',angle+'deg');card.style.setProperty('--sheen-opacity',String(opacity));});
},{passive:true});
card.addEventListener('pointerleave',resetSheen);reduced.addEventListener('change',resetSheen);document.addEventListener('visibilitychange',resetSheen);
if(!new URLSearchParams(location.search).has('compare'))return;
// Use inline panel styles so baseline toggle never hides comparison controls.
const panel=document.createElement('details');panel.className='cinematic-panel';panel.style.cssText='position:fixed;z-index:50;bottom:12px;left:12px;font:12px/1.5 system-ui;background:#171d27;color:#f3f4f5;border:1px solid #b5c6de55;border-radius:10px;padding:8px 10px;max-width:calc(100vw - 24px);box-shadow:0 8px 25px #0004;direction:ltr';
panel.innerHTML='<summary style="cursor:pointer;padding:9px 2px;color:#fff">Cinematic · Compare</summary><div style="display:grid;gap:8px;padding:4px;color:#fff"><button type="button" data-baseline style="background:#26364d;color:#fff;border:1px solid #b5c6de55;padding:10px;border-radius:6px;cursor:pointer">Show original</button><label>Key light <input data-light type="range" min="0" max="35" value="19" style="vertical-align:middle;width:110px"></label><label>Reflection <input data-rim type="range" min="0" max="80" value="28" style="vertical-align:middle;width:110px"></label><button type="button" data-reset style="background:#26364d;color:#fff;border:1px solid #b5c6de55;padding:10px;border-radius:6px;cursor:pointer">Reset lighting</button></div>';
document.body.append(panel);
const toggle=panel.querySelector('[data-baseline]'),light=panel.querySelector('[data-light]'),rim=panel.querySelector('[data-rim]');
toggle.addEventListener('click',()=>{sheet.disabled=!sheet.disabled;resetSheen();toggle.textContent=sheet.disabled?'Show cinematic':'Show original';toggle.setAttribute('aria-pressed',String(sheet.disabled));light.disabled=rim.disabled=sheet.disabled});
light.addEventListener('input',()=>scenes.style.setProperty('--studio-key','rgba(139,173,222,'+(Number(light.value)/100)+')'));
rim.addEventListener('input',()=>scenes.style.setProperty('--studio-rim','rgba(224,236,255,'+(Number(rim.value)/100)+')'));
panel.querySelector('[data-reset]').addEventListener('click',()=>{light.value='19';rim.value='28';scenes.style.removeProperty('--studio-key');scenes.style.removeProperty('--studio-rim')});
})();