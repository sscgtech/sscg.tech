(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// idioma: misma clave que el resto del sitio
let en=false;const L=(a,b)=>en?b:a;
const poner=v=>{en=v;document.documentElement.lang=v?'en':'es';
 $$('[data-en-src]').forEach(e=>{e.dataset.esSrc??=e.getAttribute('src');e.src=v?e.dataset.enSrc:e.dataset.esSrc});
 $$('[data-en-label]').forEach(e=>{e.dataset.esLabel??=e.getAttribute('aria-label');e.setAttribute('aria-label',v?e.dataset.enLabel:e.dataset.esLabel)});
 $$('[data-en-alt]').forEach(e=>{e.dataset.esAlt??=e.alt;e.alt=v?e.dataset.enAlt:e.dataset.esAlt});
 const b=$('.nav__l');b.textContent=v?'Español':'English';b.lang=v?'es':'en';b.setAttribute('aria-label',v?'Cambiar a español':'Switch to English');
 document.title=v?'Marea Delta · River level and hourly forecast in the Paraná Delta':'Marea Delta · Altura del río y pronóstico por hora en el Delta del Paraná';
 pintarVivo();dibujar()};
$('.nav__l').onclick=()=>{poner(!en);try{localStorage.setItem('sscg-lang',en?'en':'es')}catch{}};

// video de arriba: quieto si el sistema pide menos movimiento, y pausado fuera de pantalla
const vid=$('.mh__f');if(quieto){vid.removeAttribute('autoplay');vid.pause()}else new IntersectionObserver(([e])=>e.isIntersecting?vid.play().catch(()=>{}):vid.pause()).observe(vid);

// datos del INA (San Fernando), los mismos que usa la portada
let S=null,B=null,ahora=0;
const num=(x,d=2)=>x.toFixed(d).replace('.',en?'.':',');
const enSerie=(s,t)=>{const i=s.findIndex(p=>p[0]>t);if(i<1)return NaN;const[p,q]=[s[i-1],s[i]];return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0])};
const AR=t=>new Date(t-3*36e5);// Argentina, UTC-3 todo el año
const hora=t=>{const d=AR(t);return String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')};
const dia=t=>{const k=x=>Math.floor((x-3*36e5)/864e5),n=k(t)-k(Date.now());if(n===0)return L('hoy','today');if(n===1)return L('mañana','tomorrow');
 const w=AR(t).getUTCDay();return L('el '+['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][w],'on '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][w])};
const pintarVivo=()=>{if(!S)return;const h=enSerie(S,Date.now()),d=enSerie(S,Date.now()+36e5)-h,c=Math.round(Math.abs(d)*100);
 $('.vivo').hidden=false;$('.vivo b').textContent=num(h)+' m';
 const m=c<2?L('casi no se mueve','holding steady'):d>0?L(`subiendo ${c} cm por hora`,`rising ${c} cm an hour`):L(`bajando ${c} cm por hora`,`falling ${c} cm an hour`);
 $('.vivo span').textContent=L(`Ahora en San Fernando, ${m}. Cálculo del INA, en vivo.`,`San Fernando right now, ${m}. Live estimate from INA.`)};

// el gráfico: próximas 48 horas y tu altura
const svg=$('.graf svg'),mano=$('.graf__mano'),res=$('.alt__r');let tu=null,y0=0,y1=3;
const W=1000,H=420,PT=20,PB=50;
const X=t=>(t-ahora)/(48*36e5)*W,Y=v=>PT+(y1-v)/(y1-y0)*(H-PT-PB),V=y=>y1-(y-PT)/(H-PT-PB)*(y1-y0);
function cruce(){const paso=6e4;let a=enSerie(S,ahora);if(a>=tu)return{ya:true};for(let t=ahora+paso;t<=ahora+48*36e5;t+=paso){const b=enSerie(S,t);if(b>=tu)return{t};a=b}return null}
function dibujar(){if(!S||tu==null)return;
 const pts=[];for(let t=ahora;t<=ahora+48*36e5;t+=36e5/2)pts.push([t,enSerie(S,t)]);
 const ban=[];for(let t=ahora;t<=ahora+48*36e5;t+=36e5)ban.push([t,enSerie(B[0],t),enSerie(B[1],t)]);
 const lin=pts.map(([t,v],i)=>(i?'L':'M')+X(t).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');
 const banda='M'+ban.map(([t,a])=>X(t).toFixed(1)+' '+Y(a).toFixed(1)).join(' L')+' L'+ban.slice().reverse().map(([t,,b])=>X(t).toFixed(1)+' '+Y(b).toFixed(1)).join(' L')+'Z';
 const agua=lin+` L${W} ${H-PB} L0 ${H-PB}Z`;
 let dias='';for(let t=Math.ceil((ahora-3*36e5)/864e5)*864e5+3*36e5;t<ahora+48*36e5;t+=864e5){const x=X(t);if(x>60&&x<W-60)dias+=`<line x1="${x}" x2="${x}" y1="${PT}" y2="${H-PB}" stroke="#0D1117" stroke-opacity=".18" stroke-width="2" stroke-dasharray="4 8"/><text class="graf__dia" x="${x+8}" y="${H-14}">${(()=>{const w=AR(t+1).getUTCDay();return L(['dom','lun','mar','mié','jue','vie','sáb'][w],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][w])})()} 0 h</text>`}
 const c=cruce(),yt=Y(tu);
 svg.innerHTML=`<path class="graf__agua" d="${agua}"/><path class="graf__ban" d="${banda}"/><path class="graf__lin" d="${lin}"/>${dias}
 <text class="graf__dia" x="0" y="${H-14}">${L('Ahora','Now')}</text>
 <line class="graf__tu" x1="0" x2="${W}" y1="${yt}" y2="${yt}"/>${c&&c.t?`<circle class="graf__punto" cx="${X(c.t)}" cy="${yt}" r="13"/>`:''}`;
 {const r=svg.getBoundingClientRect(),g=$('.graf').getBoundingClientRect();mano.style.top=(r.top-g.top+yt/H*r.height)+'px'}
 mano.querySelector('span').textContent=num(tu)+' m';mano.setAttribute('aria-valuenow',tu.toFixed(2));mano.setAttribute('aria-valuetext',num(tu)+' m');
 res.innerHTML=c&&c.ya?L(`Ahora ya está por encima de <b>${num(tu)} m</b>.`,`It is already above <b>${num(tu)} m</b>.`)
  :c?L(`Pasa <b>${num(tu)} m</b> ${dia(c.t)} a las ${hora(c.t)}.`,`It passes <b>${num(tu)} m</b> ${dia(c.t)} at ${hora(c.t)}.`)
  :L(`No llega a <b>${num(tu)} m</b> en las próximas 48 horas.`,`It doesn't reach <b>${num(tu)} m</b> in the next 48 hours.`)}
const mover=v=>{tu=Math.round(Math.min(y1-.05,Math.max(y0+.05,v))*20)/20;dibujar()};
const desdeY=e=>{const r=svg.getBoundingClientRect();mover(V((e.clientY-r.top)/r.height*H))};
mano.addEventListener('pointerdown',e=>{mano.setPointerCapture(e.pointerId);desdeY(e)});
mano.addEventListener('pointermove',e=>{if(mano.hasPointerCapture(e.pointerId))desdeY(e)});
svg.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')desdeY(e)});
mano.addEventListener('keydown',e=>{const k={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,PageUp:.25,PageDown:-.25}[e.key];if(k){e.preventDefault();mover(tu+k)}});
$('.graf__sube').onclick=()=>mover(tu+.05);$('.graf__baja').onclick=()=>mover(tu-.05);
addEventListener('resize',dibujar);

new IntersectionObserver(async([e],o)=>{if(!e.isIntersecting)return;o.disconnect();try{
 const j=await(await fetch('https://alerta.ina.gob.ar/a5/sim/calibrados/432/corridas/last?series_id=26202&includeProno=true&group_by_qualifier=true',{signal:AbortSignal.timeout?.(12000)})).json();
 const serie=q=>j.series.find(s=>s.qualifier===q).pronosticos.map(p=>Array.isArray(p)?[+new Date(p[0]),+p[2]]:[+new Date(p.timestart),+p.valor]).sort((a,b)=>a[0]-b[0]);
 const s=serie('main');ahora=Date.now();
 if(Date.now()-new Date(j.forecast_date)>36*36e5||!isFinite(enSerie(s,ahora))||!isFinite(enSerie(s,ahora+47*36e5)))return;
 S=s;try{B=[serie('p05'),serie('p95')]}catch{B=[s,s]}
 let lo=9,hi=-9;for(let t=ahora;t<=ahora+48*36e5;t+=36e5){const v=enSerie(S,t);lo=Math.min(lo,enSerie(B[0],t)||v,v);hi=Math.max(hi,enSerie(B[1],t)||v,v)}
 y0=Math.floor((lo-.3)*2)/2;y1=Math.ceil((hi+.5)*2)/2;
 let mx=-9;for(let t=ahora;t<=ahora+48*36e5;t+=36e5)mx=Math.max(mx,enSerie(S,t));
 tu=Math.round((mx-.15)*20)/20;if(tu<=enSerie(S,ahora))tu=Math.round((enSerie(S,ahora)+.2)*20)/20;
 $('.graf__si').hidden=false;$('.graf__no').hidden=true;pintarVivo();dibujar()}catch{}},{rootMargin:'1200px'}).observe($('.alt'));

// entradas
const E=$$('[data-e]>*');E.forEach(e=>{e.classList.add('e');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*75+'ms')});
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'});E.forEach(e=>io.observe(e));

let g=new URLSearchParams(location.search).get('lang');if(g!=='es'&&g!=='en')try{g=localStorage.getItem('sscg-lang')}catch{}poner(g==='es'||g==='en'?g==='en':!/^es/i.test(navigator.language||'es'))})();
