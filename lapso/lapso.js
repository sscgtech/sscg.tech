// Lapso — el timer de la primera pantalla y las entradas de las fotos.
// El tiempo avanza de golpe, de a un segundo, como en la app. Idioma: assets/sscg.js (SSCG.t / SSCG.onLang).
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = (es, en) => (window.SSCG ? SSCG.t(es, en) : es);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ——— el timer: serie de 10 s (lima), descanso de 5 s (turquesa) ———
  const lh = $('.lh'), btn = $('.tim'), num = $('.tim__n'), cuad = $('.tim__q'), est = $('.tim__e');
  const SERIE = 10, DESC = 5;
  const textos = {
    listo: () => T('Una serie de 10 segundos y un descanso de 5. Tocá el número.', 'A 10‑second set and a 5‑second rest. Tap the number.'),
    serie: () => T('Serie. Tocá para cortar.', 'Work. Tap to stop.'),
    descanso: () => T('Descanso. Respirá.', 'Rest. Breathe.'),
    fin: () => T('Listo. Tocá para otra.', 'Done. Tap for one more.'),
  };
  let modo = 'listo', n = SERIE, total = SERIE, reloj = 0;

  const cuadros = (k) => { cuad.innerHTML = '<i></i>'.repeat(k); };
  const pintar = () => {
    num.textContent = num.dataset.n = n;
    const hechos = total - n;
    [...cuad.children].forEach((c, i) => c.classList.toggle('on', modo !== 'listo' && modo !== 'fin' && i < hechos));
    if (!quieto) { num.classList.add('t'); setTimeout(() => num.classList.remove('t'), 150); }
  };
  const poner = (m, k) => {
    modo = m; lh.dataset.m = m === 'descanso' ? 'descanso' : 'serie';
    if (m === 'listo' || m === 'fin') lh.dataset.m = 'listo';
    total = k; n = k; cuadros(k); est.textContent = textos[m](); pintar();
  };
  const parar = () => { clearInterval(reloj); reloj = 0; };
  const tic = () => {
    n--;
    if (n > 0) return pintar();
    if (modo === 'serie') return poner('descanso', DESC);
    parar(); poner('fin', SERIE);
  };
  btn.addEventListener('click', () => {
    if (reloj) { parar(); poner('listo', SERIE); return; }
    poner('serie', SERIE); reloj = setInterval(tic, 1000);
  });
  // si se va de pantalla, se corta (no cuenta de fondo)
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && reloj) { parar(); poner('listo', SERIE); } }).observe(lh);
  const TIT = document.title;
  window.SSCG && SSCG.onLang((l) => { est.textContent = textos[modo](); document.title = l === 'en' ? 'Lapso · Interval timer for iPhone and Apple Watch' : TIT; });
  est.textContent = textos.listo();
  if (window.SSCG && SSCG.lang === 'en') document.title = 'Lapso · Interval timer for iPhone and Apple Watch';

  // ——— el video: quieto si el sistema pide menos movimiento, y pausado fuera de pantalla ———
  const vid = $('.col__f video');
  if (vid) {
    if (quieto) { vid.removeAttribute('autoplay'); vid.pause(); }
    else new IntersectionObserver(([e]) => (e.isIntersecting ? vid.play().catch(() => {}) : vid.pause())).observe(vid);
    window.SSCG && SSCG.onLang(() => { if (!quieto) vid.play().catch(() => {}); });
  }

  // ——— las capturas suben una vez al entrar ———
  const fotos = $$('main .cel:not(.lh__p), .aw__f img');
  fotos.forEach((f) => { f.classList.add('sube'); const i = [...f.parentNode.children].filter((x) => x.tagName === 'IMG').indexOf(f); f.style.setProperty('--d', Math.max(i, 0) * 110 + 'ms'); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    fotos.forEach((f) => io.observe(f));
  } else fotos.forEach((f) => f.classList.add('is-in'));
})();
