(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// idioma
let en=false;const L=(a,b)=>en?b:a;
const poner=v=>{en=v;document.documentElement.lang=v?'en':'es';
 $$('[data-en]').forEach(e=>{e.dataset.es??=e.textContent;e.textContent=v?e.dataset.en:e.dataset.es});
 for(const[a,d]of[['aria-label','enLabel'],['alt','enAlt'],['src','enSrc']])$$(`[data-${d.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}]`).forEach(e=>{const k='es'+d.slice(2);e.dataset[k]??=e.getAttribute(a);e.setAttribute(a,v?e.dataset[d]:e.dataset[k])});
 const b=$('.nav__l');b.textContent=v?'Español':'English';b.lang=v?'es':'en';b.setAttribute('aria-label',v?'Cambiar a español':'Switch to English');
 document.title=v?'SSCG · Apps for iPhone, Apple Watch and Mac':'SSCG · Apps para iPhone, Apple Watch y Mac';pintarRio();medir()};
$('.nav__l').onclick=()=>{poner(!en);try{localStorage.setItem('sscg-lang',en?'en':'es')}catch{}};
// video
const v=$('.hero__v');if(quieto){v.removeAttribute('autoplay');v.pause()}else new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause()).observe(v);
// muelle: se mueve solo una vez y después manda el dedo
const cmp=$('.cmp'),r=$('.cmp__r');let tocado=false;const x=n=>{cmp.style.setProperty('--x',n+'%');r.value=n};
r.addEventListener('input',()=>{tocado=true;x(+r.value)});r.addEventListener('pointerdown',()=>tocado=true);
if(!quieto)new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();(function f(t){if(tocado)return;const p=Math.min((t-t0)/3400,1);x(50+34*Math.sin(p*Math.PI*2)*(1-p*.35)*-1);if(p<1)requestAnimationFrame(f);else x(50)})(t0)},{threshold:.55}).observe(cmp);
// río en vivo (INA, San Fernando)
let rio;const pintarRio=()=>{if(!rio)return;$('.vivo').hidden=false;$('.vivo__n').textContent=rio.h.toFixed(2).replace('.',en?'.':',')+' m';const c=Math.round(Math.abs(rio.d)*100);const m=c<2?L('casi no se mueve','holding steady'):rio.d>0?L('subiendo','rising'):L('bajando','falling');$('.vivo__t').textContent=L(`Ahora en San Fernando, ${m}. Cálculo del INA, en vivo.`,`San Fernando right now, ${m}. Live estimate from INA.`)};
new IntersectionObserver(async([e],o)=>{if(!e.isIntersecting)return;o.disconnect();try{const j=await(await fetch('https://alerta.ina.gob.ar/a5/sim/calibrados/432/corridas/last?series_id=26202&includeProno=true&group_by_qualifier=true',{signal:AbortSignal.timeout?.(12000)})).json();
 const s=j.series.find(s=>s.qualifier==='main').pronosticos.map(p=>Array.isArray(p)?[+new Date(p[0]),+p[2]]:[+new Date(p.timestart),+p.valor]).sort((a,b)=>a[0]-b[0]);
 const a=t=>{const i=s.findIndex(p=>p[0]>t);if(i<1)return NaN;const[p,q]=[s[i-1],s[i]];return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0])},n=Date.now(),h=a(n),d=a(n+36e5)-h;
 if(Date.now()-new Date(j.forecast_date)<36*36e5&&isFinite(h)&&isFinite(d)&&h>-1.5&&h<6){rio={h,d};pintarRio()}}catch{}},{rootMargin:'900px'}).observe(cmp);
// ruta que se dibuja con el scroll
const dm=$('.dm'),clip=$('.dm__clip'),gm=$('.giro__m');const medir=()=>{const b=dm.getBoundingClientRect(),p=quieto?1:Math.max(0,Math.min(1,(-b.top+innerHeight*.35)/(b.height-innerHeight*.75)));
 clip.setAttribute('y',760-470*p);const km=1.2-1.1*p;gm.textContent=km>=1?km.toFixed(1).replace('.',en?'.':',')+' km':Math.round(km*20)*50+' m'};
// lapso
const lp=$('.lp'),ln=$('.lp__n'),le=$('.lp__e');let reloj;const tic=n=>{ln.textContent=ln.dataset.n=n;ln.classList.add('t');setTimeout(()=>ln.classList.remove('t'),150)};
$('.lp__b').onclick=()=>{if(reloj){clearInterval(reloj);reloj=0;lp.dataset.m='listo';ln.textContent=ln.dataset.n=10;le.textContent=L('Tocá y arrancá una serie','Tap and start a set');return}
 let n=10,m='serie';lp.dataset.m=m;le.textContent=L('Serie. Tocá para cortar','Work. Tap to stop');tic(n);reloj=setInterval(()=>{n--;if(n)return tic(n);if(m==='serie'){m='descanso';n=5;lp.dataset.m=m;le.textContent=L('Descanso','Rest');tic(n)}else{clearInterval(reloj);reloj=0;lp.dataset.m='listo';tic(10);le.textContent=L('Otra serie','One more set')}},1000)};
// soga: el teléfono salta
const rs=$('.rl__s'),rn=$('.rl__n'),cel=$('.rl__p'),sd=$('.soga--d'),sf=$('.soga--f');let andando=false,fase=0,ult=0,k=0;
const soga=t=>{if(!andando)return;const dt=Math.min(t-ult,50);ult=t;const a=fase;fase+=dt/620;if(Math.floor(fase)>Math.floor(a)){k=k>=99?1:k+1;rn.textContent=k}
 const f=fase%1,c=Math.cos(f*2*Math.PI),sn=Math.sin(f*2*Math.PI);const y=c*1.25;for(const s of[sd,sf])s.style.setProperty('--y',y.toFixed(3));sf.style.visibility=sn<0?'visible':'hidden';sd.style.visibility=sn<0?'hidden':'visible';
 const q=Math.max(0,Math.cos((f<.5?f:f-1)*2.6*Math.PI/1.3));cel.style.transform=`translateY(${(-q*54).toFixed(1)}px)`;requestAnimationFrame(soga)};
if(quieto)rn.textContent=15;else new IntersectionObserver(([e])=>{const s=e.isIntersecting;if(s&&!andando){andando=true;ult=performance.now();requestAnimationFrame(soga)}else if(!s)andando=false},{threshold:.2}).observe(rs);
// entradas
const E=$$('.md__c>*,.dm__c>*,.giro,.lp__c>*,.lp__p,.rl__c>*,.mas-apps>h2,.fila>*,.cta h2,.cta p');E.forEach(e=>{if(e.matches('.vivo'))return;e.classList.add('e');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*75+'ms')});
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'});E.forEach(e=>io.observe(e));
addEventListener('scroll',medir,{passive:true});addEventListener('resize',medir);
// la misma clave y las mismas reglas que assets/sscg.js, para que el idioma se mantenga al navegar
let g=new URLSearchParams(location.search).get('lang');if(g!=='es'&&g!=='en')try{g=localStorage.getItem('sscg-lang')}catch{}poner(g==='es'||g==='en'?g==='en':!/^es/i.test(navigator.language||'es'))})();
