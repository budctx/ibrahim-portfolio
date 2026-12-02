const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const optional=new URLSearchParams(location.search).get('engines')==='1';
$('engine-toggle').textContent=optional?'Return to native interactions ↗':'Try optional library engines ↗';
$('engine-toggle').href=optional?location.pathname:'?engines=1';
$('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;try{localStorage.setItem('portfolio-theme',next)}catch{}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mark=(id,value)=>$(id).textContent=value;
const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});
let motion=null,gsap=null,embla=null,three=null;
if(optional){
 import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm').then(m=>{if(typeof m.animate==='function'){motion=m;mark('motion-status','Motion spring ready');mark('stack-status','Motion ready')}}).catch(()=>{});
 load('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js').then(()=>{if(window.gsap){gsap=window.gsap;mark('gsap-status','GSAP ready')}}).catch(()=>{});
}
// Use click for taps (including keyboard), pointer capture only after horizontal intent.
// A drag or vertical gesture must never also trigger a click.
function gesture(el,{start=()=>{},move,end,tap}){
 let s=null,suppress=false;
 el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppress=false;s={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,mode:'pending'};});
 el.addEventListener('pointermove',e=>{if(!s||s.id!==e.pointerId)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(s.mode==='pending'){
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
  if(Math.abs(dy)>=Math.abs(dx)){s.mode='vertical';suppress=true;return}
  s.mode='drag';suppress=true;el.setPointerCapture(e.pointerId);start();
 }if(s.mode==='drag'){s.dx=dx;move(dx)}});
 function finish(e,cancel=false){if(!s||s.id!==e.pointerId)return;const old=s;s=null;if(old.mode==='drag'){suppress=true;end(old.dx,cancel)}else if(cancel||old.mode==='vertical')suppress=true;}
 el.addEventListener('pointerup',e=>finish(e));el.addEventListener('pointercancel',e=>finish(e,true));el.addEventListener('lostpointercapture',e=>finish(e,true));
 el.addEventListener('click',e=>{if(e.detail!==0&&suppress){e.preventDefault();e.stopPropagation();suppress=false;return}tap?.()});
}
const pass=$('pass'),strap=$('strap');let swing=0,raf=0,passMotion=null;
function renderSwing(v){swing=v;const stage=pass.closest('.stage').getBoundingClientRect();const rect=pass.getBoundingClientRect();const max= Math.max(16,Math.min(48,(stage.width-pass.offsetWidth)/2-16));const x=clamp(v,-max,max);const a=x*.10;pass.style.transform='translateX('+x+'px) rotate('+a+'deg)';const length=Math.max(1,strap.offsetHeight);strap.style.transform='translateX(-50%) rotate('+(-Math.atan2(x,length)*180/Math.PI)+'deg) scaleY('+(Math.hypot(x,length)/length)+')';}
function stopSwing(){cancelAnimationFrame(raf);raf=0;passMotion?.stop?.();passMotion=null}
function releaseSwing(){stopSwing();const from=swing;if(reduced.matches){renderSwing(0);return}if(motion){try{passMotion=motion.animate(from,0,{type:'spring',stiffness:165,damping:16,onUpdate:renderSwing,onComplete:()=>renderSwing(0)});return}catch{}}
 const start=performance.now();function frame(t){const elapsed=(t-start)/1000;renderSwing(from*Math.exp(-7*elapsed)*Math.cos(13*elapsed));if(elapsed<.8)raf=requestAnimationFrame(frame);else{raf=0;renderSwing(0)}}raf=requestAnimationFrame(frame)}
function flip(){pass.setAttribute('aria-pressed',String(pass.getAttribute('aria-pressed')!=='true'))}
let startSwing=0;gesture(pass,{start:()=>{stopSwing();startSwing=swing},move:dx=>renderSwing(clamp(startSwing+dx*.65,-48,48)),end:releaseSwing,tap:flip});
$('pass-reset').onclick=()=>{stopSwing();renderSwing(0);pass.setAttribute('aria-pressed','false')};
const rail=$('rail'),slides=[...rail.querySelectorAll('article')];let idx=0,railTimer=0;
function updateRail(i){idx=clamp(i,0,slides.length-1);slides.forEach((s,n)=>s.classList.toggle('active',n===idx));$('count').textContent=String(idx+1).padStart(2,'0')+' / 04';$('prev').disabled=idx===0;$('next').disabled=idx===3}
function select(i){i=clamp(i,0,3);if(embla){embla.scrollTo(i,reduced.matches);return}const b=slides[i].getBoundingClientRect(),r=rail.getBoundingClientRect();rail.scrollTo({left:rail.scrollLeft+b.left-r.left+(b.width-r.width)/2,behavior:reduced.matches?'instant':'smooth'});updateRail(i)}
$('prev').onclick=()=>select(idx-1);$('next').onclick=()=>select(idx+1);
rail.addEventListener('scroll',()=>{if(embla)return;clearTimeout(railTimer);railTimer=setTimeout(()=>{if(rail.scrollLeft<2){updateRail(0);return}if(rail.scrollWidth-rail.clientWidth-rail.scrollLeft<2){updateRail(3);return}const center=rail.getBoundingClientRect().left+rail.clientWidth/2;let best=0,d=Infinity;slides.forEach((s,i)=>{const b=s.getBoundingClientRect(),diff=Math.abs(b.left+b.width/2-center);if(diff<d){best=i;d=diff}});updateRail(best)},90)},{passive:true});updateRail(0);
if(optional)load('https://cdn.jsdelivr.net/npm/embla-carousel@8.6.0/embla-carousel.umd.js').then(()=>{if(!window.EmblaCarousel)return;rail.classList.add('enhanced');embla=window.EmblaCarousel(rail,{align:'center',containScroll:false,loop:false,duration:22,startIndex:idx});embla.on('select',()=>updateRail(embla.selectedScrollSnap()));updateRail(embla.selectedScrollSnap());mark('embla-status','Embla 8.6')}).catch(()=>{rail.classList.remove('enhanced')});
let angle=-25,cubeIndex=0;const cube=$('cube-touch').querySelector('.cube');
function setAngle(v){cube.style.setProperty('--angle',v+'deg');if(three)three.target=v*Math.PI/180}
function rotate(n){cubeIndex+=n;angle-=n*90;setAngle(angle);$('cube-label').textContent=['Digital products','Graphic design','Systems thinking','User experience'][((cubeIndex%4)+4)%4]}
gesture($('cube-touch'),{start:()=>cube.classList.add('dragging'),move:dx=>setAngle(angle+dx*.65),end:(dx,cancel)=>{cube.classList.remove('dragging');rotate(cancel||Math.abs(dx)<24?0:dx<0?1:-1)},tap:()=>rotate(1)});
$('cube-touch').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1)}});
$('cube-left').onclick=()=>rotate(-1);$('cube-right').onclick=()=>rotate(1);
const stage=$('cube-stage');let visible=false,loading=false,failed=false;
async function setupThree(){if(loading||three||failed)return;loading=true;try{
 const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/+esm'),host=$('webgl');
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0,0);host.append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.1,100);camera.position.set(0,0,6);
 const materials=['GRAPHIC','UX','IA','DESIGN','PRODUCT','SYSTEMS'].map(label=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#536e90');g.addColorStop(1,'#19283c');x.fillStyle=g;x.fillRect(0,0,256,256);x.strokeStyle='#b4c8e2';x.lineWidth=3;x.strokeRect(14,14,228,228);x.fillStyle='#f1f5fa';x.font='bold 26px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(label,128,128);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map,roughness:.55,metalness:.16})});
 const mesh=new T.Mesh(new T.BoxGeometry(1.65,1.65,1.65),materials);mesh.rotation.set(-.31,angle*Math.PI/180,0);scene.add(mesh);scene.add(new T.HemisphereLight(0xe0edff,0x33445d,2.4));const key=new T.DirectionalLight(0xffffff,3);key.position.set(3,5,4);scene.add(key);
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera)}new ResizeObserver(resize).observe(host);resize();three={target:mesh.rotation.y};stage.classList.add('webgl');mark('three-status','Three.js WebGL');
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;stage.classList.remove('webgl');mark('three-status','CSS 3D fallback');three=null;renderer.setAnimationLoop(null);host.replaceChildren()});
 renderer.setAnimationLoop(()=>{if(!three||!visible||document.hidden)return;mesh.rotation.y+=(three.target-mesh.rotation.y)*(reduced.matches?1:.17);renderer.render(scene,camera)});
 }catch{failed=true;stage.classList.remove('webgl');mark('three-status','CSS 3D fallback')}finally{loading=false}}
if(optional){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!reduced.matches)setupThree()},{rootMargin:'40px'}).observe(stage)}
// Explicit timeline state; native animations always end at the same CSS state.
const env=$('env'),letter=env.querySelector('.letter'),flap=env.querySelector('.flap'),seal=env.querySelector('.seal');let envAnims=[],envTimeline=null;
function showEnvelope(open){const before=[getComputedStyle(letter).transform,getComputedStyle(flap).transform,getComputedStyle(seal).opacity];envTimeline?.kill();envTimeline=null;envAnims.forEach(a=>a.cancel());envAnims=[];for(const e of [letter,flap,seal]){e.style.removeProperty('transform');e.style.removeProperty('opacity');e.style.removeProperty('z-index')}
 env.setAttribute('aria-expanded',String(open));if(reduced.matches)return;
 if(gsap){try{envTimeline=gsap.timeline({onComplete:()=>{for(const e of [letter,flap,seal]){e.style.removeProperty('transform');e.style.removeProperty('opacity')}}});envTimeline.fromTo(flap,{transform:before[1]},{rotateX:open?180:0,duration:.38},open?0:.15).fromTo(letter,{transform:before[0]},{yPercent:open?-58:0,duration:.42},open?.18:0).fromTo(seal,{opacity:before[2]},{opacity:open?0:1,duration:.2},open?0:.36);return}catch{}}
 const opts=(duration,delay)=>({duration,delay,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
 envAnims=[flap.animate([{transform:before[1]},{transform:open?'rotateX(180deg)':'none'}],opts(380,open?0:150)),letter.animate([{transform:before[0]},{transform:open?'translateY(-58%)':'none'}],opts(420,open?180:0)),seal.animate([{opacity:before[2]},{opacity:open?0:1}],opts(200,open?0:350))];
}
env.onclick=()=>showEnvelope(env.getAttribute('aria-expanded')!=='true');
let order=[0,1,2];const cards=[...document.querySelectorAll('.stack-card')];
function layoutStack(){order.forEach((n,i)=>{const c=cards[n];c.dataset.top=String(i===0);c.tabIndex=i===0?0:-1;c.style.zIndex=String(3-i);c.style.setProperty('--x',(i*9)+'px');c.style.setProperty('--y',(i*8)+'px');c.style.setProperty('--r',(i*4-2)+'deg');c.setAttribute('aria-hidden',String(i!==0))});$('stack-count').textContent=String(order[0]+1).padStart(2,'0')+' / 03'}
function swap(dir=1){const top=cards[order[0]],focused=document.activeElement===top;top.style.removeProperty('transform');if(dir>0)order.push(order.shift());else order.unshift(order.pop());layoutStack();if(focused)cards[order[0]].focus({preventScroll:true});if(motion&&!reduced.matches)try{motion.animate(cards[order[0]],{opacity:[.65,1]},{duration:.25})}catch{}}
cards.forEach(c=>gesture(c,{start:()=>c.classList.add('dragging'),move:dx=>{const max=Math.max(10,Math.min(65,(c.closest('.stage').clientWidth-c.offsetWidth)/2-14));const x=clamp(dx,-max,max);c.style.transform='translateX('+x+'px) rotate('+x*.05+'deg)'},end:(dx,cancel)=>{c.classList.remove('dragging');c.style.removeProperty('transform');if(!cancel&&Math.abs(dx)>35)swap(dx<0?1:-1)},tap:()=>swap()}));
$('stack-prev').onclick=()=>swap(-1);$('stack-next').onclick=()=>swap(1);layoutStack();
reduced.addEventListener('change',()=>{stopSwing();renderSwing(0);envTimeline?.kill();envAnims.forEach(a=>a.cancel());for(const e of [letter,flap,seal]){e.style.removeProperty('transform');e.style.removeProperty('opacity')}});
document.documentElement.dataset.labReady='true';
