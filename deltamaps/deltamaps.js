(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// idioma: cada uno tiene su dirección (/deltamaps/ y /en/deltamaps/). Quien ya eligió inglés sigue en inglés; nadie más cambia solo.
const en=document.documentElement.lang==='en',L=(a,b)=>en?b:a;
{const q=new URLSearchParams(location.search).get('lang');let g=q;if(q!=='es'&&q!=='en')try{g=localStorage.getItem('sscg-lang')}catch{}if(!en&&g==='en')location.replace('/en/deltamaps/'+location.hash);
$('.nav__l').addEventListener('click',()=>{try{localStorage.setItem('sscg-lang',en?'es':'en')}catch{}})}

const vid=$('.dh__v');if(quieto){vid.removeAttribute('autoplay');vid.pause()}else new IntersectionObserver(([e])=>e.isIntersecting?vid.play().catch(()=>{}):vid.pause()).observe(vid);

// cuánto tardás: rutas reales de la app y la velocidad crucero que usa cada embarcación (App/Modelos.swift)
const KMH={kayak:7,velero:10,lancha:30,rapida:50};
const RUTAS={
 carmelo:{km:85.5,img:'/assets/dm/carmelo.jpg',es:'86 km por el Río Paraná Guazú y el Río Paraná Miní. Hay otro camino más corto por arroyos angostos: 77 km.',en:'86 km along the Paraná Guazú and Paraná Miní rivers. There is a shorter way through narrow streams: 77 km.'},
 colonia:{km:120.4,img:'/assets/dm/ruta-colonia.jpg',es:'120 km por el Canal Emilio Mitre y el Canal de Acceso, saliendo de San Fernando.',en:'120 km along the Emilio Mitre Channel and the Access Channel, leaving from San Fernando.'}};
let barco='lancha',ruta='carmelo';
const dur=min=>{const h=Math.floor(min/60),m=Math.round(min%60);return h?`${h} h ${m} min`:`${m} min`};
function calcular(){const r=RUTAS[ruta];
 $$('[data-barco]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.barco===barco));
 $$('[data-ruta]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ruta===ruta));
 const img=$('.tarda .cel');if(img.getAttribute('src')!==r.img)img.src=r.img;
 if(barco==='kayak'){$('.tiempo').textContent=L('No cruza','No crossing');$('.tiempo__d').textContent=L('En kayak la app no arma rutas por el Río de la Plata. Dentro del Delta, sí.','By kayak the app does not plan routes across the Río de la Plata. Inside the Delta, it does.');return}
 $('.tiempo').textContent=dur(r.km/KMH[barco]*60);$('.tiempo__d').textContent=en?r.en:r.es}
$$('[data-barco]').forEach(b=>b.onclick=()=>{barco=b.dataset.barco;calcular()});
$$('[data-ruta]').forEach(b=>b.onclick=()=>{ruta=b.dataset.ruta;calcular()});

// el cartel de giro cuenta los metros que faltan
const gm=$('.giro b');if(!quieto){let m=1200;setInterval(()=>{m=m<=100?1200:m-50;gm.textContent=m>=1000?(m/1000).toFixed(1).replace('.',en?'.':',')+' km':m+' m'},700)}

const E=$$('[data-e]>*');E.forEach(e=>{e.classList.add('e');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*75+'ms')});
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'});E.forEach(e=>io.observe(e));
calcular()})();
