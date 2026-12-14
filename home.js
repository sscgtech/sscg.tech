// SSCG — portada: el teléfono de la primera pantalla (capturas reales con un detalle vivo por app),
// las barras del fondo y las animaciones de cada capítulo. Sin librerías. Todo corre solo mientras se ve.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = (es, en) => SSCG.t(es, en);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set = (el, v) => { if (el && el.textContent !== String(v)) el.textContent = v; };
  const C = { work: '#c8ff00', rest: '#00e5ff' };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const sale = (x) => 1 - Math.pow(1 - clamp(x), 3);

  function whileVisible(el, on, off, threshold = 0.2) {
    if (el) new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off && off()), { threshold }).observe(el);
  }
  // Marca el elemento con .is-play mientras está en pantalla y corre su reloj, si tiene.
  function play(el, ms, fn) {
    let id = 0;
    if (fn) fn();
    whileVisible(el, () => { el.classList.add('is-play'); if (fn && !reduced && !id) id = setInterval(fn, ms); }, () => { el.classList.remove('is-play'); clearInterval(id); id = 0; });
  }

  // ═══════════ Capturas en el idioma elegido ═══════════
  function idioma() {
    $$('img[data-en]').forEach((i) => {
      const a = i.dataset.src ? 'data-src' : 'src';
      if (!i.dataset.es) i.dataset.es = i.getAttribute(a);
      const v = SSCG.lang === 'en' ? i.dataset.en : i.dataset.es;
      if (i.getAttribute(a) !== v) i.setAttribute(a, v);
    });
  }
  idioma();

  // ═══════════ Las cifras de Lapso y ROPE LAB, como trazos (JetBrains Mono ExtraBold, la de las apps) ═══════════
  const CIFRAS = {"0": "M300 740Q227 740 173 712Q119 685 90 636Q60 586 60 520V210Q60 144 90 94Q119 45 173 18Q227 -10 300 -10Q374 -10 428 18Q481 45 510 94Q540 144 540 210V520Q540 586 510 636Q481 685 428 712Q374 740 300 740ZM300 610Q347 610 374 586Q400 562 400 520V210Q400 168 374 144Q347 120 300 120Q253 120 226 144Q200 168 200 210V520Q200 562 227 586Q254 610 300 610ZM300 429Q269 429 250 412Q230 394 230 362Q230 330 250 314Q269 297 300 297Q332 297 351 314Q370 330 370 362Q370 394 351 412Q332 429 300 429Z", "1": "M80 730V595H264V152L78 286V120L249 0H414V595H560V730Z", "2": "M65 730V596L342 321Q384 279 384 220Q384 179 360 152Q335 125 295 125Q254 125 228 153Q203 181 203 225H53Q53 155 84 102Q116 50 172 20Q227 -10 300 -10Q371 -10 424 18Q477 45 507 94Q537 144 537 209Q537 267 512 322Q487 376 431 429L257 595H545V730Z", "3": "M296 740Q184 740 118 684Q52 627 52 530H202Q202 567 228 588Q253 610 296 610Q340 610 365 588Q390 567 390 530V472Q390 431 366 408Q341 386 296 386H196V270L356 130H82V0H518V121L357 265Q443 280 492 334Q540 388 540 471V530Q540 627 474 684Q409 740 296 740Z", "4": "M370 730V596H52V387L324 0H489L192 429V466H370V310H520V730Z", "5": "M298 740Q186 740 119 684Q52 627 52 530H202Q202 567 228 588Q255 610 298 610Q342 610 366 588Q390 565 390 525V474Q390 390 298 390H77V0H513V135H220V260H304Q417 260 478 316Q540 372 540 474V525Q540 625 476 682Q411 740 298 740Z", "6": "M300 740Q222 740 164 710Q107 679 76 624Q45 568 45 492Q45 451 64 393Q83 335 116 275L266 0H437L244 328L249 331Q266 306 296 292Q327 278 364 278Q452 278 504 338Q555 398 555 501Q555 611 486 676Q418 740 300 740ZM300 615Q350 615 380 585Q409 555 409 503Q409 450 380 420Q350 389 300 389Q250 389 220 420Q191 450 191 503Q191 555 220 585Q250 615 300 615Z", "7": "M136 730 408 130H207V250H57V0H570V129L300 730Z", "8": "M300 740Q224 740 166 712Q109 685 76 636Q44 586 44 522Q44 478 62 441Q79 404 110 378Q140 352 179 343V341Q129 332 97 290Q65 247 65 188Q65 129 95 84Q125 40 178 15Q231 -10 300 -10Q370 -10 423 15Q476 40 506 84Q536 129 536 188Q536 247 504 290Q471 332 421 341V343Q461 352 491 378Q521 404 538 441Q556 478 556 522Q556 586 524 636Q491 685 434 712Q376 740 300 740ZM300 293Q341 293 366 268Q392 242 392 202Q392 161 366 136Q341 111 300 111Q260 111 234 136Q209 161 209 202Q209 242 234 268Q260 293 300 293ZM300 617Q350 617 381 588Q412 559 412 513Q412 466 381 438Q350 409 300 409Q251 409 220 438Q188 466 188 513Q188 559 220 588Q251 617 300 617Z", "9": "M160 730 324 449Q316 454 306 458Q295 462 266 462Q208 462 158 432Q107 403 76 350Q45 297 45 229Q45 119 114 54Q182 -10 300 -10Q379 -10 436 20Q493 51 524 106Q555 162 555 238Q555 278 536 336Q517 395 484 455L334 730ZM300 341Q350 341 380 310Q409 279 409 227Q409 175 380 145Q350 115 300 115Q250 115 220 145Q191 175 191 227Q191 279 220 310Q250 341 300 341Z", ":": "M300 350Q255 350 228 325Q200 300 200 260Q200 219 228 194Q255 170 300 170Q345 170 372 194Q400 219 400 260Q400 300 372 325Q345 350 300 350ZM300 740Q255 740 228 715Q200 690 200 650Q200 609 228 584Q255 560 300 560Q345 560 372 584Q400 609 400 650Q400 690 372 715Q345 740 300 740Z"};
  const cifras = (txt, x, y, sx, sy = sx) => [...String(txt)].map((c, i) => `<path transform="translate(${(x + i * 600 * sx).toFixed(1)} ${y}) scale(${sx} ${sy})" d="${CIFRAS[c]}"/>`).join('');
  const conSombra = (g, dx, c, sombra) => `<g fill="${sombra}" transform="translate(${dx} ${dx})">${g}</g><g fill="${c}">${g}</g>`;

  // ═══════════ Primera pantalla ═══════════
  const hero = $('.hero'), DURA = 7000;
  const orden = ['marea', 'deltamaps', 'lapso', 'ropelab'];
  const scr = Object.fromEntries(orden.map((a) => [a, $(`.scr[data-app="${a}"]`)]));
  const btn = Object.fromEntries(orden.map((a) => [a, $(`.pick__b[data-app="${a}"]`)]));
  let app = 'marea', t0 = performance.now(), visible = true, sigue = null, pausa = reduced, freno = false, pulso = 0, cambiando = false;

  // Cada app dibuja su estado a los `s` segundos de haber entrado.
  const vivo = {
    marea: (() => {
      const niv = $('.md-nivel'), o1 = $('.md-o1'), o2 = $('.md-o2'), fl = $$('.md-flor > g');
      return (s) => {
        const sube = (1 - sale(s / 2.6)) * 560 + Math.sin(s * 1.1) * 5;
        niv.style.setProperty('--nivel', sube.toFixed(1) + 'px');
        o1.setAttribute('transform', `translate(${(-(s * 46) % 612).toFixed(1)} 0)`);
        o2.setAttribute('transform', `translate(${(-612 + (s * 62) % 612).toFixed(1)} 0)`);
        fl.forEach((f, i) => f.setAttribute('transform', `translate(0 ${(Math.sin(s * 1.5 + i * 2) * 7).toFixed(1)}) rotate(${(Math.sin(s * 1.2 + i) * 3).toFixed(1)})`));
      };
    })(),
    deltamaps: (() => {
      const r = $('.dm-ruta'), b = $('.dm-borde'), tapa = $('.dm-tapa'), p = $('.dm-pulso'), h = $('.dm-halo');
      return (s) => {
        const k = sale((s - .25) / 2);
        tapa.style.opacity = k < 1 ? 1 : 0;
        for (const e of [r, b]) { e.style.strokeDasharray = `${k} 2`; e.style.opacity = k > 0 ? 1 : 0; }
        const q = ((s - 2.2) % 1.7) / 1.7;
        p.style.opacity = s > 2.2 ? .9 : 0; p.style.strokeDashoffset = -(q * 1.07);
        h.style.transform = `scale(${1 + .22 * (.5 + .5 * Math.sin(s * 2.6))})`;
      };
    })(),
    lapso: (() => {
      const n = $('.lp-n'), r = $('.lp-r'), cp = $('#lp-c'); let ult = -1;
      // los siete segmentos del marco que faltan en la captura, en el orden en que se llenan
      const seg = [[0, 1360, 30, 310], [0, 1040, 30, 310], [0, 725, 30, 310], [0, 405, 30, 310], [0, 95, 52, 300], [52, 0, 283, 92], [345, 0, 315, 30]];
      return (s) => {
        const d = clamp(7 - Math.floor(s), 0, 7); if (d === ult) return; ult = d; if (s > .2) pulso = performance.now();
        n.innerHTML = conSombra(cifras(d, 72.8, 442, 1.916, 1.61), 67, '#c6ff00', '#00e5ff');
        r.innerHTML = cifras('38:' + (30 + d), 94.5, 2300, .0865);
        cp.innerHTML = seg.slice(0, 7 - d).map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}"/>`).join('');
      };
    })(),
    ropelab: (() => {
      const n = $('.rl-n'), g = $('.rl-s'), tx = $('.rl-t'); let ult = -1, seg = -1, l = '';
      return (s) => {
        const c = 15 + Math.floor(s * 122 / 60), m = 8 + Math.floor(s);   // 122 saltos por minuto, el ritmo de la captura
        if (c !== ult) { ult = c; if (s > .2) pulso = performance.now(); n.innerHTML = conSombra(cifras(c, 72, 319, .498), 16.5, '#ff8000', '#00ffe5'); g.innerHTML = cifras(c, 372, 780, .1); }
        if (m !== seg || l !== SSCG.lang) { seg = m; l = SSCG.lang; $('.rl-caja').setAttribute('transform', `translate(${t(0, -52)} 0)`); tx.textContent = `${t('LIBRE', 'FREE')} · 0:${String(m).padStart(2, '0')}`; }
        const salto = reduced ? 0 : Math.abs(Math.sin(s * Math.PI * 122 / 60)); n.setAttribute('transform', `translate(0 ${(-salto * 7).toFixed(1)})`);
      };
    })(),
  };

  // Las imágenes de las otras tres apps se piden recién después de mostrar la primera.
  function cargar(a) {
    const i = $('img[data-src]', scr[a]); const im = $('image[data-href]', scr[a]);
    if (im) { im.setAttribute('href', im.dataset.href); im.removeAttribute('data-href'); }
    if (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); }
    const x = $('img', scr[a]); return x.decode ? x.decode().catch(() => {}) : Promise.resolve();
  }
  const marcar = () => {
    orden.forEach((a) => { btn[a].classList.toggle('is-on', a === app); btn[a].setAttribute('aria-pressed', a === app); });
    $$('.pick__d p').forEach((p) => p.classList.toggle('is-on', p.dataset.app === app));
  };
  const mostrar = () => orden.forEach((a) => scr[a].classList.toggle('is-on', a === app));
  async function ir(a) {
    if (cambiando) { sigue = a; return; }
    if (a === app) return;
    cambiando = true; app = a; marcar(); orden.forEach((x) => btn[x].style.setProperty('--t', 0));
    await cargar(a);
    const b = $('.barrido'), bs = $$('i', b);
    if (reduced || !bs[0].animate) { mostrar(); vivo[a](reduced ? 99 : 0); }
    else {
      b.style.visibility = 'visible';
      const an = bs.map((e, i) => e.animate([{ transform: 'translateX(-101%)' }, { transform: 'translateX(-30%)', offset: .5 }, { transform: 'translateX(40%)' }], { duration: 780, delay: [0, 70, 30, 100][i], easing: 'cubic-bezier(.6,0,.35,1)', fill: 'both' }));
      setTimeout(() => { vivo[a](0); mostrar(); }, 440);
      await Promise.all(an.map((x) => x.finished.catch(() => {}))); an.forEach((x) => x.cancel()); b.style.visibility = 'hidden';
    }
    t0 = performance.now() - (reduced ? 0 : 440); cambiando = false;
    if (sigue) { const x = sigue; sigue = null; ir(x); }
  }
  if (reduced) { ['lapso', 'ropelab'].forEach((a) => vivo[a](0)); }

  orden.forEach((a) => {
    const b = btn[a]; b.setAttribute('role', 'button');
    b.addEventListener('click', (e) => { e.preventDefault(); ir(a); });
    b.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); ir(a); } });
  });
  marcar();
  const pb = $('.pick__p');
  const rotulo = () => pb.setAttribute('aria-label', pausa ? t('Reanudar las pantallas', 'Resume the screens') : t('Pausar las pantallas', 'Pause the screens'));
  if (!reduced) pb.hidden = false;
  pb.addEventListener('click', () => { pausa = !pausa; pb.classList.toggle('is-off', pausa); if (!pausa) t0 = performance.now(); rotulo(); });
  rotulo(); SSCG.onLang(() => { idioma(); rotulo(); });

  // ═══════════ Las barras del fondo ═══════════
  // Filas de barras como las del isotipo. Se mueven según la app: oleaje, corriente, segundos o saltos.
  const cv = $('.hero__bars'), cx = cv.getContext('2d'), dev = $('.hero__dev');
  let W = 0, H = 0, filas = [], mx = -999, my = -999, foco = { x: 0, w: 0 }, mezcla = { marea: 1, deltamaps: 0, lapso: 0, ropelab: 0 };
  function medir() {
    const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const d = dev.getBoundingClientRect(); foco = { x: d.left - r.left + d.width / 2, y: d.top - r.top, w: d.width };
    const paso = W < 700 ? 34 : 46, alto = W < 700 ? 9 : 12; let k = 7; const az = () => (k = (k * 16807) % 2147483647) / 2147483647;
    filas = Array.from({ length: Math.ceil(H / paso) + 1 }, (_, i) => {
      const bs = []; let x = -260; while (x < W + 260) { const w = [46, 78, 78, 128, 190][Math.floor(az() * 5)] * (W < 700 ? .7 : 1); if (az() < .62) bs.push({ x, w, c: az() < .62 ? 0 : 1, v: az() }); x += w + 24 + az() * 70; }
      return { y: i * paso + paso / 2, alto, bs, dir: i % 2 ? 1 : -1, vel: .5 + az() };
    });
  }
  function fondo(s, ahora) {
    cx.clearRect(0, 0, W, H);
    for (const a of orden) mezcla[a] += ((a === app ? 1 : 0) - mezcla[a]) * .05;
    const golpe = Math.max(0, 1 - (ahora - pulso) / 420), largo = W + 520, celu = W < 861;
    for (const f of filas) {
      const corr = s * f.dir * (6 + 10 * f.vel) + s * 46 * (.4 + f.vel) * mezcla.deltamaps;
      for (const b of f.bs) {
        let x = ((b.x + corr + 260) % largo + largo) % largo - 260;
        let y = f.y + Math.sin(x * .006 + s * 1.3 + f.y * .004) * (4 + 22 * mezcla.marea) - golpe * 26 * mezcla.ropelab * (b.v > .4 ? 1 : .4);
        let w = b.w * (1 - .62 * mezcla.lapso * (1 - golpe) * b.v);
        const cerca = celu ? clamp(1 - Math.abs(y - foco.y - foco.w * .7) / (foco.w * 1.2)) : clamp(1 - Math.abs(x + w / 2 - foco.x) / (foco.w * 1.5));
        const m = Math.max(0, 1 - Math.hypot(x + w / 2 - mx, y - my) / 190);
        cx.globalAlpha = Math.min(.95, (.035 + b.v * .055) + cerca * cerca * (.22 + .42 * b.v) + m * .5);
        x -= m * 14; w += m * 28;
        cx.fillStyle = b.c ? '#facc15' : '#22d3ee';
        cx.beginPath(); cx.roundRect ? cx.roundRect(x, y - f.alto / 2, w, f.alto, f.alto / 2) : cx.rect(x, y - f.alto / 2, w, f.alto); cx.fill();
      }
    }
    cx.globalAlpha = 1;
  }

  // ═══════════ Un solo reloj para la primera pantalla ═══════════
  let s = 0, ant = 0;
  function cuadro(ahora) {
    if (!visible) return;
    const dt = Math.min(.05, (ahora - ant) / 1000); ant = ahora; if (!pausa) s += dt;
    if (pausa) t0 += dt * 1000;
    fondo(s, ahora);
    if (!cambiando) {
      const e = ahora - t0; vivo[app](e / 1000);
      if (freno && e > DURA - 900) t0 = ahora - (DURA - 900);
      btn[app].style.setProperty('--t', clamp(e / DURA).toFixed(3));
      if (e >= DURA) ir(orden[(orden.indexOf(app) + 1) % 4]);
    }
    requestAnimationFrame(cuadro);
  }
  medir(); addEventListener('resize', () => { medir(); if (reduced) fondo(2, 0); });
  if (reduced) { fondo(2, 0); vivo.marea(99); }
  else {
    new IntersectionObserver(([e]) => { const antes = visible; visible = e.isIntersecting; if (visible && !antes) { ant = performance.now(); requestAnimationFrame(cuadro); } }).observe(hero);
    ant = performance.now(); t0 = ant + 250; requestAnimationFrame(cuadro);
    addEventListener('load', () => setTimeout(() => orden.slice(1).forEach(cargar), 600));
    // Respuesta al mouse y al dedo
    const ph = $('.phone');
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
      if (e.pointerType === 'mouse') { ph.style.setProperty('--mx', ((mx / W - .5) * 2).toFixed(3)); ph.style.setProperty('--my', ((my / H - .5) * 2).toFixed(3)); }
    });
    const fuera = () => { mx = my = -999; ph.style.setProperty('--mx', 0); ph.style.setProperty('--my', 0); };
    hero.addEventListener('pointerleave', fuera); hero.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && fuera()); hero.addEventListener('pointercancel', fuera);
    $('.pick').addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) freno = true; }); $('.pick').addEventListener('focusout', () => { freno = false; });
    // Deslizar el teléfono con el dedo cambia de app
    let px = null; dev.addEventListener('pointerdown', (e) => { px = e.clientX; });
    dev.addEventListener('pointerup', (e) => { if (px === null) return; const d = e.clientX - px; px = null; if (Math.abs(d) > 36) ir(orden[(orden.indexOf(app) + (d < 0 ? 1 : 3)) % 4]); });
    dev.style.touchAction = 'pan-y';
  }

  // ═══════════ Capítulos: los aparatos entran y se mueven a distinta velocidad al bajar ═══════════
  const devs = $$('.cap__dev');
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 }); devs.forEach((d) => io.observe(d)); }
  else devs.forEach((d) => d.classList.add('is-in'));
  if (!reduced) {
    const mueve = $$('[data-sp]').map((el) => ({ el, sp: +el.dataset.sp, caja: el.closest('.cap') })); let pend = false;
    const paso = () => { pend = false; for (const m of mueve) { const r = m.caja.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) continue; const p = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1); m.el.style.setProperty('--sy', (p * m.sp * (innerWidth < 861 ? .6 : 1.5)).toFixed(1) + 'px'); } };
    addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(paso); } }, { passive: true }); paso();
  }

  // ═══════════ Lapso: el reloj, con la misma cuenta que en la app ═══════════
  function frame(svg, n, { radius = 0, thick = 0.03, gap = 0.3 } = {}) {
    const box = svg.getBoundingClientRect(); const w = box.width || 100, h = box.height || 100;
    const th = Math.max(3, w * thick), d = th / 2 + Math.max(1, w * 0.012);
    const x0 = d, y0 = d, x1 = w - d, y1 = h - d, r = Math.max(0, w * radius - d);
    const top = x1 - x0 - 2 * r, side = y1 - y0 - 2 * r, arc = Math.PI * r / 2, L = 2 * top + 2 * side + 4 * arc, cx = (x0 + x1) / 2;
    const A = (cxx, cyy, a0) => (u) => { const a = a0 + u / r; return [cxx + r * Math.cos(a), cyy + r * Math.sin(a), a * 180 / Math.PI + 90]; };
    const segs = [[top / 2, (u) => [cx + u, y0, 0]], [arc, A(x1 - r, y0 + r, -Math.PI / 2)], [side, (u) => [x1, y0 + r + u, 90]], [arc, A(x1 - r, y1 - r, 0)],
      [top, (u) => [x1 - r - u, y1, 180]], [arc, A(x0 + r, y1 - r, Math.PI / 2)], [side, (u) => [x0, y1 - r - u, 270]], [arc, A(x0 + r, y0 + r, Math.PI)], [top / 2, (u) => [x0 + r + u, y0, 0]]];
    const at = (s) => { for (const [len, f] of segs) { if (s <= len) return f(s); s -= len; } return segs[8][1](top / 2); };
    const step = L / n, len = step * (1 - gap);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.innerHTML = '';
    return Array.from({ length: n }, (_, i) => {
      const [x, y, ang] = at(step * (i + 0.5));
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      el.setAttribute('x', -len / 2); el.setAttribute('y', -th / 2); el.setAttribute('width', len); el.setAttribute('height', th);
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      svg.appendChild(el); return el;
    });
  }
  (() => {
    const vis = $('.v-lapso'), w = $('.lp-watch'); let wr = [], b = 0, left = 20, n = 0;
    const plan = [{ work: true, len: 20 }, { work: false, len: 50 }];
    const tick = () => {
      const p = plan[b];
      if (n !== p.len) { wr = frame($('.aw__frame', w), p.len, { radius: 0.23, thick: 0.016, gap: 0.2 }); n = p.len; }
      w.style.setProperty('--c', p.work ? C.work : C.rest); w.style.setProperty('--sh', p.work ? C.rest : C.work);
      set($('.aw__num', w), left);
      set($('.aw__name', w), p.work ? t('PRESS DE BANCA', 'BENCH PRESS') : t('DESCANSO 2/6', 'REST 2/6'));
      set($('.aw__bar', w), p.work ? t('DESCANSO · 0:50', 'REST · 0:50') : t('PRESS DE BANCA · 3/6', 'BENCH PRESS · 3/6'));
      $('.aw__bar', w).style.setProperty('--c2', p.work ? C.rest : C.work);
      set($('.aw__lbl', w), t('SIGUE', 'NEXT')); set($('.aw__afterTxt', w), t('DESPUÉS · APERTURAS', 'AFTER · FLYES'));
      wr.forEach((r, i) => r.classList.toggle('on', i < p.len - left));
      left -= 1; if (left < 0) { b = (b + 1) % plan.length; left = plan[b].len; }
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => play(vis, 1000, tick));
    addEventListener('resize', () => { n = 0; });
  })();

  // ═══════════ Express Gestures: un gesto distinto cada tanto ═══════════
  (() => {
    const vis = $('.v-eg'), g = $('.eg-g'), a = $('.eg-a');
    const G = [['tap3', ['3 DEDOS · TOQUE', '3 FINGERS · TAP'], ['Click del medio', 'Middle click']], ['up3', ['3 DEDOS · HACIA ARRIBA', '3 FINGERS · UP'], ['Mission Control', 'Mission Control']], ['side4', ['4 DEDOS · AL COSTADO', '4 FINGERS · SIDEWAYS'], ['Canción siguiente', 'Next song']]];
    let i = 0;
    const draw = () => { const [k, gg, aa] = G[i]; vis.dataset.g = k; set(g, t(...gg)); set(a, t(...aa)); };
    draw();
    play(vis, 2400, () => { i = (i + 1) % G.length; draw(); });
    SSCG.onLang(draw);
  })();

  // ═══════════ Cómo las hacemos ═══════════
  (() => {
    const num = $('.how__num'); let v = 45;
    play(num, 1000, () => { set(num, v); v = v === 0 ? 45 : v - 1; });
    $$('.how__sw, .how__buzz').forEach((el) => play(el));
  })();
})();
