(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// idioma: misma clave que el resto del sitio
let en=false;const L=(a,b)=>en?b:a;
const poner=v=>{en=v;document.documentElement.lang=v?'en':'es';
 $$('[data-en-src]').forEach(e=>{e.dataset.esSrc??=e.getAttribute('src');e.src=v?e.dataset.enSrc:e.dataset.esSrc});
 $$('[data-en-label]').forEach(e=>{e.dataset.esLabel??=e.getAttribute('aria-label');e.setAttribute('aria-label',v?e.dataset.enLabel:e.dataset.esLabel)});
 $$('[data-en-alt]').forEach(e=>{e.dataset.esAlt??=e.alt;e.alt=v?e.dataset.enAlt:e.dataset.esAlt});
 const b=$('.nav__l');b.textContent=v?'Español':'English';b.lang=v?'es':'en';b.setAttribute('aria-label',v?'Cambiar a español':'Switch to English');
 document.title=v?'ROPE LAB · Jump rope counter for Apple Watch and AirPods Pro':'ROPE LAB · Contador de saltos de soga para Apple Watch y AirPods Pro';
 decir()};
$('.nav__l').onclick=()=>{poner(!en);try{localStorage.setItem('sscg-lang',en?'en':'es')}catch{}};

// arriba: el teléfono salta, la soga gira y el número sube solo (la app cuenta sola)
const rs=$('.rh__s'),rn=$('.rh__n'),cel=$('.rh__p'),sd=$('.soga--d'),sf=$('.soga--f');let andando=false,fase=0,ult=0,k=39;
const pinta=(e,n)=>{e.dataset.n=n;if(e!==rn)e.textContent=n};
const soga=t=>{if(!andando)return;const dt=Math.min(t-ult,50);ult=t;const a=fase;fase+=dt/560;if(Math.floor(fase)>Math.floor(a)){k=k>=99?1:k+1;pinta(rn,k)}
 const f=fase%1,c=Math.cos(f*2*Math.PI),sn=Math.sin(f*2*Math.PI);for(const s of[sd,sf])s.style.setProperty('--y',(c*1.25).toFixed(3));
 sf.style.visibility=sn<0?'visible':'hidden';sd.style.visibility=sn<0?'hidden':'visible';
 const q=Math.max(0,Math.cos((f<.5?f:f-1)*2.6*Math.PI/1.3));cel.style.transform=`translateY(${(-q*44).toFixed(1)}px)`;requestAnimationFrame(soga)};
if(!quieto)new IntersectionObserver(([e])=>{const s=e.isIntersecting;if(s&&!andando){andando=true;ult=performance.now();requestAnimationFrame(soga)}else if(!s)andando=false},{threshold:.2}).observe(rs);

// probalo: contás vos, con el dedo o la barra espaciadora
const C=$('.cnt'),bot=$('.cnt__b'),num=$('.cnt__n'),sg=$('.cnt__s'),dSeg=$('.cnt__seg dd'),dC=$('.cnt__c'),dRec=$('.cnt__rec'),dMin=$('.cnt__min b'),dT=$('.cnt__t'),res=$('.pr__r');
let total=0,seg=0,cortes=0,rec=0,ini=0,ultT=0,tAct=0,toques=[],corteT=0,ultimo=null,reloj=0;
try{rec=+localStorage.getItem('sscg-rl-rec')||0}catch{}
const CORTE=1100;
const mmss=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function decir(){if(!res)return;
 res.innerHTML=!ultimo?L('Tocá el número para arrancar.','Tap the number to start.')
  :ultimo.r?L(`Corte. Récord nuevo: <b>${ultimo.n} seguidos</b>.`,`Miss. New record: <b>a streak of ${ultimo.n}</b>.`)
  :ultimo.n?L(`Corte. Llegaste a <b>${ultimo.n} seguidos</b>.`,`Miss. You got <b>a streak of ${ultimo.n}</b>.`)
  :L('Saltando…','Jumping…')}
function mostrar(){pinta(num,total);dSeg.textContent=seg;dC.textContent=cortes;dRec.textContent=Math.max(rec,seg);
 const r=toques.length>2?Math.round(60000*(toques.length-1)/(toques.at(-1)-toques[0])):0;dMin.textContent=r?r:'–';
 dT.textContent=mmss(tAct)}
function corte(){if(!seg)return;cortes++;const r=seg>rec;if(r){rec=seg;try{localStorage.setItem('sscg-rl-rec',rec)}catch{}}
 ultimo={n:seg,r};seg=0;toques=[];mostrar();decir()}
function salto(){const t=performance.now();
 if(ultT&&t-ultT<CORTE)tAct+=t-ultT;
 clearTimeout(corteT);total++;seg++;ultT=t;toques.push(t);if(toques.length>8)toques.shift();
 if(!ultimo||ultimo.n){ultimo={n:0};decir()}
 mostrar();
 if(!quieto){sg.classList.remove('g');void sg.offsetWidth;const iv=toques.length>1?Math.min(500,Math.max(180,toques.at(-1)-toques.at(-2))):320;sg.style.setProperty('--v',iv+'ms');sg.classList.add('g');
  num.classList.add('t');setTimeout(()=>num.classList.remove('t'),110)}
 corteT=setTimeout(corte,CORTE)}
if(C){C.hidden=false;$('.cnt__no').hidden=true;
 let ultTecla=0;
 bot.addEventListener('pointerdown',e=>{if(e.button===0)salto()});
 bot.addEventListener('click',e=>{if(e.detail===0&&performance.now()-ultTecla>400)salto()});// lectores de pantalla
 bot.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat){ultTecla=performance.now();salto()}}});
 bot.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();ultTecla=performance.now()}});
 // la barra espaciadora también anda sin foco, mientras se ve el contador
 let visible=false;new IntersectionObserver(([e])=>visible=e.isIntersecting,{threshold:.5}).observe(bot);
 addEventListener('keydown',e=>{if(e.key!==' '||!visible||e.repeat)return;const a=document.activeElement;if(a&&a!==document.body)return;e.preventDefault();salto()});
 $('.cnt__x').onclick=()=>{clearTimeout(corteT);total=seg=cortes=tAct=ultT=0;toques=[];ultimo=null;mostrar();decir()};
 mostrar()}

// entradas
const E=$$('[data-e]>*');E.forEach(e=>{e.classList.add('e');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*75+'ms')});
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'});E.forEach(e=>io.observe(e));

let g=new URLSearchParams(location.search).get('lang');if(g!=='es'&&g!=='en')try{g=localStorage.getItem('sscg-lang')}catch{}poner(g==='es'||g==='en'?g==='en':!/^es/i.test(navigator.language||'es'))})();
