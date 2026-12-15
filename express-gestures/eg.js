// Express Gestures. Los dedos sobre el trackpad: arriba pasan solos, en «Trackpad» elegís un gesto y lo ves hecho.
// Los textos salen de los botones (data-l es/en), así hay una sola copia de cada uno. Sin script la página se lee igual.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let en = false;
  const EN = window.EG_EN || {};

  // gestos: cantidad de dedos, dónde arrancan (% del trackpad), hacia dónde van, o toque
  const G = {
    g3tap: { n: 3, x: 50, y: 50, tap: true },
    g3ud: { n: 3, x: 48, y: 70, dy: -38 },
    g3edge: { n: 3, x: 90, y: 70, dy: -38, edge: true },
    g4tap: { n: 4, x: 50, y: 50, tap: true },
    g4ud: { n: 4, x: 46, y: 70, dy: -38 },
    g4side: { n: 4, x: 66, y: 50, dx: -34 },
  };
  const ORDEN = Object.keys(G);
  const boton = (id) => $(`.g[data-g="${id}"]`);
  const txt = (el, sel) => { const n = el && el.querySelector(`${sel} [data-l="${en ? 'en' : 'es'}"]`); return n ? n.textContent : ''; };
  const dedos = (id) => en ? EN.fingers[G[id].n] : (G[id].n === 3 ? 'Tres dedos' : 'Cuatro dedos');

  // un trackpad que hace un gesto
  function trackpad(pad) {
    const fs = $$('i', pad);
    let t1, t2;
    const ubicar = (g, dx = 0, dy = 0) => {
      const sep = g.edge ? 5 : 12;
      fs.forEach((d, k) => {
        d.classList.toggle('on', k < g.n);
        d.style.setProperty('--x', g.x + (k - (g.n - 1) / 2) * sep + dx + '%');
        d.style.setProperty('--y', g.y + dy + (k % 2 ? -4 : 4) + '%');
      });
    };
    return (id) => {
      const g = G[id];
      clearTimeout(t1); clearTimeout(t2);
      pad.classList.toggle('edge', !!g.edge);
      fs.forEach((d) => { d.style.transition = 'none'; d.classList.remove('tap'); });
      ubicar(g);
      pad.offsetWidth;
      fs.forEach((d) => { d.style.transition = ''; });
      if (quieto) { if (!g.tap) ubicar(g, (g.dx || 0) / 2, (g.dy || 0) / 2); return; }
      t1 = setTimeout(() => {
        if (g.tap) { fs.forEach((d) => d.classList.add('tap')); setTimeout(() => fs.forEach((d) => d.classList.remove('tap')), 180); }
        else ubicar(g, g.dx || 0, g.dy || 0);
      }, 450);
      t2 = setTimeout(() => fs.forEach((d) => d.classList.remove('on')), 2350);
    };
  }

  // arriba: pasa solo por todos los gestos
  const padH = $('.eh .pad'), capH = $('.eh__g');
  const hacerH = trackpad(padH);
  let iH = 0;
  const rotuloH = () => {
    const id = ORDEN[iH], b = boton(id);
    capH.innerHTML = '';
    const a = document.createElement('b'); a.textContent = txt(b, '.g__r');
    const s = document.createElement('span'); s.textContent = dedos(id) + ', ' + txt(b, '.g__q').toLowerCase();
    capH.append(a, s);
  };
  const pasoH = () => { hacerH(ORDEN[iH]); rotuloH(); };
  pasoH();
  if (!quieto) {
    let reloj = null;
    const correr = (si) => { clearInterval(reloj); reloj = si ? setInterval(() => { iH = (iH + 1) % ORDEN.length; pasoH(); }, 2800) : null; };
    new IntersectionObserver(([e]) => correr(e.isIntersecting)).observe(padH);
  }

  // en «Trackpad»: elegís un gesto, el trackpad lo repite
  const padG = $('.pad--g'), res = $('.tp__r');
  const hacerG = trackpad(padG);
  let elegido = 'g3tap', repetir = null;
  const rotuloG = () => {
    const b = boton(elegido);
    res.querySelector('b').textContent = txt(b, '.g__r');
    res.querySelector('span').textContent = dedos(elegido) + ', ' + txt(b, '.g__q').toLowerCase();
  };
  const elegir = (id, mover = true) => {
    elegido = id;
    $$('.g').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === id)));
    rotuloG();
    if (mover) hacerG(id);
    clearInterval(repetir);
    if (!quieto) repetir = setInterval(() => hacerG(elegido), 2800);
  };
  $$('.g').forEach((b) => b.addEventListener('click', () => {
    elegir(b.dataset.g);
    // en el celular el trackpad queda arriba de la lista: si no se ve, lo trae
    const r = padG.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) padG.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' });
  }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); elegir(elegido); } }, { threshold: .3 }).observe(padG);
  elegir(elegido, false);
  hacerG(elegido);

  // idioma: misma clave que el resto del sitio
  const poner = (v) => {
    en = v;
    document.documentElement.lang = v ? 'en' : 'es';
    $$('[data-en-alt]').forEach((e) => { e.dataset.esAlt ??= e.alt; e.alt = v ? e.dataset.enAlt : e.dataset.esAlt; });
    const b = $('.nav__l');
    b.textContent = v ? 'Español' : 'English'; b.lang = v ? 'es' : 'en';
    b.setAttribute('aria-label', v ? 'Cambiar a español' : 'Switch to English');
    document.title = v ? EN.title : 'Express Gestures · Gestos y atajos para Mac';
    rotuloH(); rotuloG();
  };
  $('.nav__l').onclick = () => { poner(!en); try { localStorage.setItem('sscg-lang', en ? 'en' : 'es'); } catch {} };

  // entradas al hacer scroll (visibles sin script)
  const E = $$('[data-e]').flatMap((p) => p.children.length && !p.matches('h2') ? [...p.children] : [p]);
  E.forEach((e) => { e.classList.add('e'); const i = e.parentNode.matches('[data-e]') ? [...e.parentNode.children].indexOf(e) : 0; e.style.setProperty('--d', Math.min(i, 5) * 75 + 'ms'); });
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); } }), { rootMargin: '0px 0px 30px 0px' });
  E.forEach((e) => io.observe(e));

  let g = new URLSearchParams(location.search).get('lang');
  if (g !== 'es' && g !== 'en') try { g = localStorage.getItem('sscg-lang'); } catch {}
  poner(g === 'es' || g === 'en' ? g === 'en' : !/^es/i.test(navigator.language || 'es'));
})();
