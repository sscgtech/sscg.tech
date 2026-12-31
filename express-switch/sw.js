// Express Switch — el selector de la portada recorre las teclas, una cada tanto.
// Cada paso: qué tecla, qué hace, y cómo queda el selector (elegida, minimizada, cerrada, mitad).
(() => {
  const sel = document.querySelector('.sel');
  if (!sel) return;
  const ventanas = [...sel.querySelectorAll('.sel__w')];
  const k = sel.querySelector('.sel__k');
  const a = sel.querySelector('.sel__a');

  const PASOS = [
    { on: 1, es: ['⌥ TAB', 'La ventana anterior'], en: ['⌥ TAB', 'The previous window'] },
    { on: 2, es: ['TAB', 'Siguiente'], en: ['TAB', 'Next'] },
    { on: 3, es: ['→', 'Siguiente'], en: ['→', 'Next'] },
    { on: 2, es: ['⇧ TAB', 'Anterior'], en: ['⇧ TAB', 'Previous'] },
    { on: 2, min: [2], es: ['M', 'Minimiza la ventana'], en: ['M', 'Minimizes the window'] },
    { on: 1, min: [2], gone: [], es: ['←', 'Anterior'], en: ['←', 'Previous'] },
    { on: 2, min: [], gone: [1], es: ['W', 'Cierra la ventana'], en: ['W', 'Closes the window'] },
    { on: 2, gone: [1], half: true, es: ['⇧ ←', 'A la mitad izquierda'], en: ['⇧ ←', 'To the left half'] },
    { on: 3, gone: [1], half: true, es: ['TAB', 'Elegí la otra mitad'], en: ['TAB', 'Pick the other half'] },
  ];

  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;

  function etiqueta(paso) {
    const [t1, t2] = paso[SSCG.lang === 'en' ? 'en' : 'es'];
    k.textContent = t1;
    a.textContent = t2;
  }

  function mostrar() {
    const paso = PASOS[i];
    sel.classList.toggle('is-half', !!paso.half);
    ventanas.forEach((v, n) => {
      v.classList.toggle('is-on', n === paso.on);
      v.classList.toggle('is-min', (paso.min || []).includes(n));
      v.classList.toggle('is-gone', (paso.gone || []).includes(n) || (!!paso.half && n === 0));
    });
    etiqueta(paso);
  }

  SSCG.onLang(() => etiqueta(PASOS[i]));
  mostrar();
  if (!quieto) setInterval(() => { i = (i + 1) % PASOS.length; mostrar(); }, 1700);
})();
