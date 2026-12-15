(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// idioma: misma clave que el resto del sitio
let en=false;const L=(a,b)=>en?b:a;
const poner=v=>{en=v;document.documentElement.lang=v?'en':'es';
 $$('[data-en-src]').forEach(e=>{e.dataset.esSrc??=e.getAttribute('src');e.src=v?e.dataset.enSrc:e.dataset.esSrc});
 $$('[data-en-label]').forEach(e=>{e.dataset.esLabel??=e.getAttribute('aria-label');e.setAttribute('aria-label',v?e.dataset.enLabel:e.dataset.esLabel)});
 $$('[data-en-poster]').forEach(e=>{e.dataset.esPoster??=e.getAttribute('poster');e.poster=v?e.dataset.enPoster:e.dataset.esPoster});
 $$('[data-en-alt]').forEach(e=>{e.dataset.esAlt??=e.alt;e.alt=v?e.dataset.enAlt:e.dataset.esAlt});
 const b=$('.nav__l');b.textContent=v?'Español':'English';b.lang=v?'es':'en';b.setAttribute('aria-label',v?'Cambiar a español':'Switch to English');
 document.title=v?'Mi Suplemento · Supplement reminder for The Protein Lab':'Mi Suplemento · Recordatorio de suplementos de The Protein Lab';
 armar()};
$('.nav__l').onclick=()=>{poner(!en);try{localStorage.setItem('sscg-lang',en?'en':'es')}catch{}};

// video de la app: quieto si el sistema pide menos movimiento, y pausado fuera de pantalla
const vid=$('.sh__cel'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(quieto){vid.removeAttribute('autoplay');vid.pause()}else new IntersectionObserver(([e])=>e.isIntersecting?vid.play().catch(()=>{}):vid.pause()).observe(vid);
vid.addEventListener('loadeddata',()=>{if(!quieto&&vid.getBoundingClientRect().top<innerHeight)vid.play().catch(()=>{})});

// el día de ejemplo: las cuatro tomas de las capturas de la app y el pote del Magnesio
const T=[
 {n:'Magnesio 5 en 1',c:['2 cápsulas','2 capsules'],h:['07:30','7:30 AM'],i:'b1',pote:true},
 {n:'Vitamina B12',c:['1 comprimido','1 tablet'],h:['08:00','8:00 AM'],i:'b2'},
 {n:'Collagen Beauty Series',c:['1 scoop','1 scoop'],h:['08:15','8:15 AM'],i:'b3'},
 {n:'Omega 3',c:['2 cápsulas blandas','2 softgels'],h:['12:30','12:30 PM'],i:'b4'}];
const INICIO=16,POR_DIA=2,AVISO=7;// cápsulas al empezar, por día, y días que quedan cuando la app avisa
let hecho=[false,false,false,false],antes=0,dia=0,ultimo=null;
const lista=$('.dia__l'),res=$('.toma__r');
const caps=()=>Math.max(0,INICIO-POR_DIA*(antes+(hecho[0]?1:0)));
function armar(){
 lista.innerHTML=T.map((t,k)=>`<li><button type="button" aria-pressed="${hecho[k]}"><img class="ic" src="/assets/su/${t.i}.jpg" alt="" width="104" height="104"><span><b>${t.n}</b><small>${en?t.c[1]:t.c[0]} · ${en?t.h[1]:t.h[0]}</small></span><span class="ok" aria-hidden="true"><svg class="tic" viewBox="0 0 24 24"><path d="M4 12.5l5.2 5.2L20 6.8"/></svg></span></button></li>`).join('');
 $$('button',lista).forEach((b,k)=>{b.setAttribute('aria-label',`${T[k].n}, ${en?T[k].h[1]:T[k].h[0]}`);b.onclick=()=>{hecho[k]=!hecho[k];ultimo=k;pintar();$$('button',lista)[k].focus()}});
 pintar()}
function pintar(){
 $$('button',lista).forEach((b,k)=>b.setAttribute('aria-pressed',hecho[k]));
 const n=hecho.filter(Boolean).length,f=new Date(Date.now()+dia*864e5);
 let fe=f.toLocaleDateString(en?'en-US':'es-AR',{weekday:'long',month:'long',day:'numeric'});fe=fe[0].toUpperCase()+fe.slice(1);
 $('.dia__f').textContent=fe;$('.dia__n b').textContent=L(`${n} de 4`,`${n} of 4`);
 $('.dia__n span').textContent=n===4?L('¡Listo por hoy!','All done for today!'):L('tomas','doses');
 $('.dia__barra i').style.width=n/4*100+'%';
 const c=caps(),d=Math.floor(c/POR_DIA),bajo=d<=AVISO;
 $('.pote__q b').textContent=c?L(`Quedan ~${d} días`,`~${d} days left`):L('Se terminó','Empty');
 $('.pote__q span').textContent=L(`${c} cápsulas`,`${c} capsules`);
 $('.pote__barra i').style.width=c/60*100+'%';
 $('.pote').classList.toggle('bajo',bajo);$('.pote__aviso').hidden=!bajo||!c;
 const pote=c?(bajo?L(`Al Magnesio le quedan ~${d} días: <b>te avisamos para que pidas el próximo</b>.`,`The Magnesio has ~${d} days left: <b>we let you know so you can order the next one</b>.`)
   :L(`Al pote de Magnesio le quedan ~${d} días.`,`The Magnesio tub has ~${d} days left.`))
   :L('El pote de Magnesio <b>se terminó</b>.','The Magnesio tub <b>is empty</b>.');
 res.innerHTML=ultimo==null?pote+' '+L('Tocá una toma.','Tap a dose.')
  :(n===4?L('<b>4 de 4.</b> Listo por hoy. ','<b>4 of 4.</b> All done for today. '):L(`${n} de 4 tomas. `,`${n} of 4 doses. `))+pote}
$('.toma__dia').onclick=()=>{if(hecho[0])antes++;hecho=[false,false,false,false];dia++;ultimo=null;
pintar();res.innerHTML=L('Otro día. ','A new day. ')+res.innerHTML};
$('.toma__cero').onclick=()=>{hecho=[false,false,false,false];antes=0;dia=0;ultimo=null;pintar()};
$$('.toma__si').forEach(e=>e.hidden=false);$('.toma__no').hidden=true;

// entradas
const E=$$('[data-e]>*');E.forEach(e=>{e.classList.add('e');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*75+'ms')});
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'});E.forEach(e=>io.observe(e));

let g=new URLSearchParams(location.search).get('lang');if(g!=='es'&&g!=='en')try{g=localStorage.getItem('sscg-lang')}catch{}poner(g==='es'||g==='en'?g==='en':!/^es/i.test(navigator.language||'es'))})();
