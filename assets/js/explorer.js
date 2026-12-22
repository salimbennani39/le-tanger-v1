(()=>{
const host=document.querySelector('[data-explorer]');if(!host)return;
const A=new URL('../',document.currentScript.src).href,flyBtn=host.querySelector('[data-fly]'),root=host.attachShadow({mode:'open'});
const L=document.documentElement.lang.slice(0,2),DICT={"Vue d’ensemble": ["Overview", "Vista general"], "Vue d’ensemble de la résidence, avec ses trois pavillons": ["The whole residence, with its three pavilions", "Vista general de la residencia, con sus tres pabellones"], "Pavillon": ["Pavilion", "Pabellón"], "types de logement": ["types of accommodation", "tipos de alojamiento"], "Piscine": ["Pool", "Piscina"], "Penthouse": ["Penthouse", "Penthouse"], "Suite": ["Suite", "Suite"], "Studio": ["Studio", "Estudio"], "Appartement 1 chambre": ["One-bedroom apartment", "Apartamento de 1 dormitorio"], "Appartement 2 chambres": ["Two-bedroom apartment", "Apartamento de 2 dormitorios"], "Piscine privée": ["Private pool", "Piscina privada"], "Vue jardin": ["Garden view", "Vistas al jardín"], "Vue mer panoramique": ["Panoramic sea view", "Vistas panorámicas al mar"], "Vue mer": ["Sea view", "Vistas al mar"], "Vue piscine": ["Pool view", "Vistas a la piscina"], "Jusqu’à 4 personnes": ["Up to 4 guests", "Hasta 4 personas"], "2 personnes": ["2 guests", "2 personas"], "1 à 2 personnes": ["1 to 2 guests", "1 a 2 personas"], "2 à 3 personnes": ["2 to 3 guests", "2 a 3 personas"], "3 à 4 personnes": ["3 to 4 guests", "3 a 4 personas"], "Face à la grande piscine, au plus près de la mer.": ["Facing the large pool, closest to the sea.", "Frente a la gran piscina, lo más cerca del mar."], "Au cœur des jardins.": ["In the heart of the gardens.", "En el corazón de los jardines."], "Côté entrée, avec sa propre piscine à débordement.": ["By the entrance, with its own infinity pool.", "Junto a la entrada, con su propia piscina infinita."]},tr=s=>L==='fr'?s:(DICT[s]||(console.warn('explorer: no translation',s),[s,s]))[L==='es'?1:0];
root.innerHTML=`<style>
:host{--paper:#f3e9da;--cream:#eadcc8;--ink:#2a211a;--soft:#6b5d50;--line:#ddd1c0;--clay:#a84c2a;--ease:cubic-bezier(.7,0,.2,1)}
*{box-sizing:border-box;margin:0;padding:0}
.x{position:absolute;inset:0;font-family:Jost,system-ui,sans-serif;font-size:16px;line-height:1.3;color:var(--ink);background:#b7a894}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:2px solid #fff;outline-offset:3px;box-shadow:0 0 0 5px var(--clay)}

.stage{position:absolute;inset:0;overflow:hidden}
.world{position:absolute;left:0;top:0;width:2000px;height:1632px;transform-origin:0 0;will-change:transform}
.world.move{transition:transform .6s cubic-bezier(.25,.1,.2,1)}
.world img,.world svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.zone{fill:rgba(255,255,255,0);stroke:#fff;stroke-width:5;stroke-linejoin:round;opacity:0;transition:opacity .35s,fill .35s}
.zone.on{opacity:1;fill:rgba(255,255,255,.2)}
.shade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(75% 62% at 0 100%,rgba(30,20,12,.72),rgba(30,20,12,0)),linear-gradient(to top,rgba(30,20,12,.78),rgba(30,20,12,0) 42%);transition:opacity .6s}

.title{position:absolute;left:0;right:0;bottom:0;pointer-events:none;transition:opacity .5s}

.pin{position:absolute;left:0;top:0;display:flex;align-items:center;gap:10px;padding:7px 18px 7px 7px;border-radius:40px;background:var(--cream);box-shadow:0 6px 22px rgba(30,18,8,.35);white-space:nowrap;text-align:left;transition:opacity .4s,background .3s,color .3s}
.pin b{width:38px;height:38px;border-radius:50%;background:var(--clay);color:#fff;display:grid;place-items:center;font-weight:400;font-size:19px}
.pin span{font-size:16px;line-height:1.15}
.pin small{display:block;font-size:13px;color:var(--soft)}
.pin:hover{background:var(--paper)}


/* film du pavillon */
.film{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s;background:#6d8594}
.film video,.film img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.film img{object-position:50% 0;transform-origin:50% 20%}
.film img.drift{will-change:transform;animation:drift 9s ease-out both;filter:brightness(1.08)}
@keyframes drift{from{transform:scale(1)}to{transform:scale(1.1)}}
.film::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(28,20,14,.88) 8%,rgba(28,20,14,.35) 48%,rgba(28,20,14,0) 72%)}
.x.pav .film{opacity:1;visibility:visible;transition:opacity .3s}
.x.diving .title,.x.diving .pin,.x.diving .shade,.x.pav .title,.x.pav .pin,.x.pav .shade{opacity:0;pointer-events:none}
.x.diving .pin,.x.pav .pin,.sheet{visibility:hidden}
/* au retour, les boutons attendent la fin du dézoom */
.x.rising .pin{opacity:0;visibility:hidden}

.sheet{position:absolute;left:0;right:0;bottom:0;color:#fff;opacity:0;transform:translateY(24px);transition:opacity .25s,transform .25s,visibility 0s .25s;padding-bottom:clamp(18px,3.5vh,36px)}
.x.tour .sheet{display:none}.x.tour .film::after{opacity:0}
.x.pav .sheet{visibility:visible;opacity:1;transform:none;transition:opacity .3s,transform .4s cubic-bezier(.2,.8,.2,1)}
.sheet header{text-shadow:0 1px 14px rgba(20,12,6,.65);padding:0 clamp(20px,5vw,72px) 18px}
.sheet h2{font-weight:300;font-size:clamp(32px,4.4vw,56px);line-height:1}
.sheet header p{font-size:17px;margin-top:8px}
.rail{display:flex;gap:14px;overflow-x:auto;padding:6px clamp(20px,5vw,72px) 8px;scroll-snap-type:x proximity;scroll-padding-left:clamp(20px,5vw,72px);scrollbar-width:none}
.rail::-webkit-scrollbar{display:none}
.card{flex:0 0 clamp(236px,22vw,320px);scroll-snap-align:start;background:var(--paper);color:var(--ink);border-radius:6px;overflow:hidden;text-align:left;text-decoration:none;transition:transform .4s var(--ease)}
.card:hover{transform:translateY(-6px)}
.card img{width:100%;height:clamp(120px,21vh,200px);object-fit:cover;display:block}
.card div{padding:12px 16px 15px}
.card strong{display:block;font-weight:400;font-size:19px;line-height:1.15}
.card em{display:block;font-style:normal;color:var(--clay);font-size:15px;margin-top:2px}
.card small{display:block;color:var(--soft);font-size:14px;margin-top:7px}

.back{position:absolute;z-index:5;left:clamp(20px,5vw,72px);top:24px;padding:11px 20px;border-radius:40px;background:var(--cream);color:var(--ink);font-size:15px;box-shadow:0 4px 16px rgba(30,18,8,.25)}
.back:hover{background:var(--paper)}
.stage>.back{opacity:0;visibility:hidden;transition:opacity .4s}
.x.pav .stage>.back{opacity:1;visibility:visible}

@media(max-width:800px){
  .pin{padding:4px 12px 4px 4px;gap:7px}.pin b{width:32px;height:32px;font-size:16px}.pin span{font-size:15px}.pin small{display:none}
}
@media(max-height:620px){.card img{height:90px}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important;transition-delay:0s!important;animation:none!important}}

/* header of the site stays on top and readable */
.top{position:absolute;inset:0 0 auto;height:170px;pointer-events:none;background:linear-gradient(rgba(21,16,12,.62),rgba(21,16,12,0))}
/* the back button follows the scroll and always stays under the site header */
.stage{overflow:clip}
.stage>.back{position:sticky;display:block;width:max-content;top:104px;left:auto;margin-left:clamp(20px,5vw,72px)}
@media(max-width:800px){.stage>.back{top:84px}}
</style>
<div class="x"><div class="stage" id="stage">
  <div class="world" id="world">
    <img src="${A}explorer/ensemble.webp" alt="${tr('Vue d’ensemble de la résidence, avec ses trois pavillons')}">
    <svg viewBox="0 0 2000 1632" aria-hidden="true">
      <g id="zones"></g>
    </svg>
  </div>
  <div class="shade"></div>
  <div class="title"><slot></slot></div>
  <div class="film" id="film"></div>
  <div class="top"></div>
  <button class="back" id="out">← ${tr('Vue d’ensemble')}</button>
  <section class="sheet" aria-live="polite"><header><h2 id="pName"></h2><p id="pNote"></p></header><div class="rail" id="rail"></div></section>
</div></div>`;
const img=(s,w=1200)=>`${A}img/${s}-${w}.webp`, $=id=>root.getElementById(id);
const UNITS={
 'penthouse-piscine-privee-pavillon-3':{t:'Penthouse',s:'Piscine privée',m:120,g:'Jusqu’à 4 personnes',i:'penthouse-1'},
 'appartement-1-chambre-piscine-privee':{t:'Appartement 1 chambre',s:'Piscine privée',m:85,g:'2 personnes',i:'apt1pool-day'},
 'penthouse-piscine-privee-pavillon-2':{t:'Penthouse',s:'Piscine privée',m:120,g:'Jusqu’à 4 personnes',i:'ph2-2'},
 'suite-piscine-privee':{t:'Suite',s:'Piscine privée',m:70,g:'1 à 2 personnes',i:'suitepool-salon'},
 'suite-vue-jardin':{t:'Suite',s:'Vue jardin',m:35,g:'2 à 3 personnes',i:'suitegarden-3'},
 'appartement-2-chambres-vue-mer-panoramique':{t:'Appartement 2 chambres',s:'Vue mer panoramique',m:100,g:'3 à 4 personnes',i:'apt2-salon'},
 'appartement-1-chambre-vue-mer-panoramique':{t:'Appartement 1 chambre',s:'Vue mer panoramique',m:70,g:'2 personnes',i:'apt1pano-salon'},
 'appartement-1-chambre-vue-mer':{t:'Appartement 1 chambre',s:'Vue mer',m:45,g:'1 à 2 personnes',i:'apt1sea-salon'},
 'studio-vue-piscine':{t:'Studio',s:'Vue piscine',m:30,g:'1 à 2 personnes',i:'studio-1'}
};
// c = centre du bâtiment, l = place du bouton, w = largeur visible au zoom (pixels de la photo, 2000 x 1632)
const PAVS=[
 {n:3,c:[876,1100],l:[868,1118],w:560,z:'740,995 847,971 930,972 1042,981 1042,1070 1027,1107 1024,1160 997,1235 850,1222 722,1205 710,1047 744,1045',film:A+'explorer/pavillon-3',note:'Face à la grande piscine, au plus près de la mer.',u:['penthouse-piscine-privee-pavillon-3','appartement-1-chambre-piscine-privee']},
 {n:2,c:[1090,1010],l:[1122,1010],w:560,z:'913,945 960,936 1206,945 1208,1045 1190,1092 1045,1082 1042,981 930,972 913,972',photo:A+'explorer/pavillon-2-facade.webp',note:'Au cœur des jardins.',u:['penthouse-piscine-privee-pavillon-2','suite-piscine-privee','suite-vue-jardin']},
 {n:1,c:[1340,870],l:[1340,862],w:480,z:'1264,796 1415,796 1421,830 1412,925 1266,925 1260,830',photo:img('ext-garden',2400),note:'Côté entrée, avec sa propre piscine à débordement.',u:['appartement-2-chambres-vue-mer-panoramique','appartement-1-chambre-vue-mer-panoramique','appartement-1-chambre-vue-mer','studio-vue-piscine']}
];
Object.values(UNITS).forEach(u=>['t','s','g'].forEach(k=>u[k]=tr(u[k])));PAVS.forEach(p=>p.note=tr(p.note));
const W=2000,H=1632,world=$('world'),body=root.querySelector('.x'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pav=null,timer;
// upright, lighter films on phones; a film that is closed stops downloading
// change FV when a film is replaced, so browsers do not keep the old one
const FV='?v=4';
const mob=()=>innerWidth<700&&innerWidth<innerHeight?'-m':'';
const drop=()=>setTimeout(()=>{if(body.classList.contains('pav'))return;const v=$('film').querySelector('video');if(v){v.removeAttribute('src');v.load()}},400);

// n = largeur de photo visible à l'écran ; la photo couvre toujours tout l'écran
function view(f,n){
  const w=host.clientWidth,h=host.clientHeight,s=Math.max(w/W,h/H,w/n),clamp=(v,min)=>Math.min(0,Math.max(min,v));
  const x=clamp(w/2-f[0]*s,w-W*s),y=clamp(h/2-f[1]*s,h-H*s);
  return {css:`matrix(${s},0,0,${s},${x},${y})`,at:p=>[x+p[0]*s,y+p[1]*s]};
}
function layout(){
  const tall=host.clientWidth/host.clientHeight<1.05,v=pav?view(pav.c,tall?pav.w*.7:pav.w*1.4):tall?view([1062,1100],810):view([820,1062],1500);
  world.style.transform=v.css;
  if(!pav)PAVS.forEach(p=>{let[x,y]=v.at(p.l);const m=p.pin.offsetWidth/2+8;x=Math.max(m,Math.min(host.clientWidth-m,x));p.pin.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`});
}
PAVS.forEach(p=>{
  p.zone=document.createElementNS('http://www.w3.org/2000/svg','polygon');
  p.zone.setAttribute('points',p.z);p.zone.setAttribute('class','zone');$('zones').append(p.zone);
  p.pin=document.createElement('button');p.pin.className='pin';
  p.pin.innerHTML=`<b>${p.n}</b><span>${tr('Pavillon')} ${p.n}<small>${p.u.length} ${tr('types de logement')}</small></span>`;
  const on=v=>()=>p.zone.classList.toggle('on',v);
  p.pin.onmouseenter=p.pin.onfocus=on(true);p.pin.onmouseleave=p.pin.onblur=on(false);
  p.pin.onclick=()=>enter(p);
  $('stage').insertBefore(p.pin,$('film'));
});
function enter(p){
  if(pav||body.classList.contains('pav'))return;
  scrollTo({top:0,behavior:calm?'auto':'smooth'});clearTimeout(timer);body.classList.remove('tour','rising');pav=p;world.classList.add('move');body.classList.add('diving');layout();
  $('film').innerHTML=p.film?`<video muted loop playsinline preload="auto" poster="${p.film}.jpg${FV}" src="${p.film}${mob()}.mp4${FV}"></video>`:`<img src="${p.photo}" alt="">`;
  $('pName').textContent=`${tr('Pavillon')} ${p.n}`;$('pNote').textContent=p.note;
  $('rail').replaceChildren(...p.u.map(k=>{const u=UNITS[k],b=document.createElement('a');b.className='card';b.href=`residences/${k}.html`;
    b.innerHTML=`<img src="${img(u.i)}" alt=""><div><strong>${u.t}</strong><em>${u.s}</em><small>${u.m} m² · ${u.g}</small></div>`;
    b.onpointerenter=b.onfocus=b.ontouchstart=()=>hero(b.href);b.onclick=e=>go(e,b);return b}));
  $('rail').scrollLeft=0;
  timer=setTimeout(()=>{body.classList.add('pav');const v=$('film').querySelector('video');
    if(v){if(!calm)v.play().catch(()=>{})}else $('film').firstChild.className='drift';
    $('out').focus({preventScroll:true});setTimeout(()=>{if(pav===p)p.u.forEach(k=>hero(new URL(`residences/${k}.html`,location.href).href))},900)},calm?0:320);
}
// a clicked card grows into the opening photo of its page: read that photo from the page itself, ahead of the click
const heroes={};
function hero(url){return heroes[url]??=fetch(url).then(r=>r.text()).then(t=>{
  const a=new DOMParser().parseFromString(t,'text/html').querySelector('.phero-media img'),i=new Image;if(!a)return null;
  const abs=u=>new URL(u,url).href;i.sizes='100vw';i.srcset=(a.getAttribute('srcset')||'').split(',').map(x=>{const [u,w]=x.trim().split(/\s+/);return abs(u)+' '+w}).join(', ');i.src=abs(a.getAttribute('src'));i.alt='';
  return i.decode().then(()=>i)}).catch(()=>{delete heroes[url];return null})}
function clearGo(){document.querySelector('.xp-go')?.remove()}
function go(e,b){
  if(calm||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button||document.querySelector('.xp-go')){if(document.querySelector('.xp-go'))e.preventDefault();return}
  e.preventDefault();
  const pic=b.querySelector('img'),from=pic.getBoundingClientRect(),o=document.createElement('div');o.className='xp-go';
  o.innerHTML='<div class="xp-go-floor"></div><div class="xp-go-box"><div class="xp-go-in"></div></div>';document.body.append(o);
  const box=o.lastChild,inn=box.firstChild,to=box.getBoundingClientRect(),one=pic.cloneNode();inn.append(one);
  const ease='cubic-bezier(.6,0,.15,1)',ms=720,px=r=>({left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
  const grow=box.animate([{...px(from),borderRadius:'6px 6px 0 0'},{...px(to),borderRadius:'0'}],{duration:ms,easing:ease,fill:'both'});
  box.classList.add('on');o.firstChild.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:ms,fill:'both'});
  const ready=hero(b.href).then(i=>{if(!i)return;const h=i.cloneNode();inn.append(h);return h.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out',fill:'both'}).finished});
  const wait=t=>new Promise(r=>setTimeout(r,t));
  Promise.all([grow.finished,Promise.race([ready,wait(1300)])]).catch(()=>{}).then(()=>{location.href=b.href});
  // if the page cannot open (no connection), the guest is not left on a frozen photo
  setTimeout(clearGo,9000);
}
addEventListener('pageshow',e=>{if(e.persisted)clearGo()});addEventListener('pagereveal',clearGo);
function fly(){
  if(pav)return;
  scrollTo({top:0,behavior:calm?'auto':'smooth'});
  $('film').innerHTML='<video autoplay muted playsinline poster="'+A+'explorer/survol.jpg'+FV+'" src="'+A+'explorer/survol'+mob()+'.mp4'+FV+'"></video>';
  $('film').firstChild.onended=leave;
  body.classList.add('pav','tour');$('out').focus({preventScroll:true});
}
function leave(){
  if(!pav){if(!body.classList.contains('pav'))return;body.classList.add('rising');body.classList.remove('pav');$('film').querySelector('video').pause();drop();timer=setTimeout(()=>body.classList.remove('rising'),calm?0:380);setTimeout(()=>{if(!body.classList.contains('pav'))body.classList.remove('tour')},calm?0:350);flyBtn.focus({preventScroll:true});return}
  clearTimeout(timer);const p=pav;pav=null;body.classList.add('rising');body.classList.remove('pav','diving');layout();
  $('film').querySelector('video')?.pause();drop();p.zone.classList.remove('on');
  timer=setTimeout(()=>{world.classList.remove('move');body.classList.remove('rising');if(!body.classList.contains('pav'))p.pin.focus({preventScroll:true});p.zone.classList.remove('on')},calm?0:640);
}
flyBtn.onclick=fly;$('out').onclick=leave;
addEventListener('keydown',e=>{if(e.key==='Escape')leave()});
new ResizeObserver(layout).observe(host);layout();document.fonts?.ready.then(layout);
// the floating WhatsApp button leaves room for the cards while a pavilion is open
new MutationObserver(()=>document.body.classList.toggle('xp-open',body.classList.contains('diving')||body.classList.contains('pav'))).observe(body,{attributes:true,attributeFilter:['class']});
// photos des pavillons et des cartes chargées d'avance, pour qu'un clic réponde tout de suite
const warm=()=>PAVS.forEach(p=>[p.photo||p.film+'.jpg'+FV,...p.u.map(k=>img(UNITS[k].i))].forEach(src=>{const i=new Image;i.src=src;i.decode?.().catch(()=>{});(warm.keep??=[]).push(i)}));
document.readyState==='complete'?warm():addEventListener('load',warm);
host.querySelector('.xp-down').onclick=e=>{e.preventDefault();document.querySelector('#logements').scrollIntoView({behavior:calm?'auto':'smooth'})};
})();
