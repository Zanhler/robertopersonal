// Roberto Nascimento — movimento (GSAP + ScrollTrigger + SplitText + Lenis).
// Regra: tween de scroll em algo que também tem entrada usa fromTo + immediateRender:false.
(() => {
  const intro = document.querySelector('.intro');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) {
    document.documentElement.classList.add('no-motion'); intro?.remove(); return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const $ = s => document.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const lenis = new Lenis({ lerp: .1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const el = document.querySelector(id); if (!el) return;
    e.preventDefault(); lenis.scrollTo(el, { offset: id === '#inicio' ? 0 : -20, duration: 1.3 });
  }));

  const st = document.createElement('style');
  st.textContent = '.wm{display:inline-block;overflow:hidden;vertical-align:top;padding:.14em .04em .12em 0;margin:-.14em -.04em -.12em 0}.w{display:inline-block}';
  document.head.append(st);
  const splits = $$('[data-split]').map(el => {
    const s = new SplitText(el, { type: 'words', wordsClass: 'w' });
    s.words.forEach(w => { const m = document.createElement('span'); m.className = 'wm'; w.parentNode.insertBefore(m, w); m.append(w); });
    return { el, words: s.words };
  });

  // ---------- capa (toca quando a abertura termina) ----------
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  tl.fromTo('.top .brand, .top .nav a, .top .top__cta, .top .burger', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .8, stagger: .04, clearProps: 'all' })
    .from('.hero__vis', { autoAlpha: 0, x: 70, duration: 2, ease: 'power3.out' }, '<')
    .from('.hero .tag', { autoAlpha: 0, y: 12, duration: .8 }, '<.1')
    .from('.hero__h .ln > span', { yPercent: 112, duration: 1.2, stagger: .12 }, '<')
    .from('.hero .lead, .hero__cta', { autoAlpha: 0, y: 16, duration: .9, stagger: .08 }, '-=.9')
    .from('.hero__facts li', { autoAlpha: 0, y: 20, duration: .9, stagger: .08 }, '-=1')
    .add(() => $$('.hero__facts b').forEach(b => {
      const m = b.textContent.match(/^(\D*)(\d+)$/); if (!m) return;
      const o = { v: 0 }; gsap.to(o, { v: +m[2], duration: 1.6, ease: 'power2.out', onUpdate: () => { b.textContent = m[1] + Math.round(o.v); } });
    }), '-=.9')
    .fromTo('.hero__seal', { autoAlpha: 0, scale: .4, rotate: -120 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4, ease: 'expo.out' }, '-=1.2')
    .fromTo('.hero__down', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .8 }, '-=.8')
    .fromTo('.hero__sw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power3.inOut' }, '-=1.6');

  // ---------- abertura: monograma, linha laranja e nome; a cortina sobe e a capa entra ----------
  if (intro) {
    lenis.stop();
    // o desenho só começa quando a página terminou de carregar (ou após 1,2 s), para não disputar com fontes e imagens
    const it = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    it.fromTo('.intro__mark svg', { yPercent: 104, opacity: 1 }, { yPercent: 0, duration: 1.1, force3D: true })
      .fromTo('.intro__line', { scaleX: 0 }, { scaleX: 1, duration: .9, ease: 'expo.inOut' }, '-=.75')
      .fromTo('.intro__name', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, '-=.45')
      .fromTo('.intro__sub', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, '-=.4')
      .to('.intro__in', { opacity: 0, y: -18, duration: .4, ease: 'power2.in' }, '+=.4')
      .to(intro, { yPercent: -100, duration: .9, ease: 'power3.inOut', force3D: true, onComplete: () => { intro.remove(); lenis.start(); } })
      .add(() => tl.play(), '-=.75');
    let started = false;
    const start = () => { if (started) return; started = true; requestAnimationFrame(() => requestAnimationFrame(() => it.play())); };
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
    setTimeout(start, 1200);
    const skip = () => it.progress() < .9 && it.timeScale(3);
    intro.addEventListener('pointerdown', skip); addEventListener('wheel', skip, { once: true, passive: true });
  } else tl.play();

  // capa: o retrato se desloca de leve com o mouse e com a rolagem
  if (matchMedia('(pointer:fine)').matches) {
    const hero = $('.hero'), px = gsap.quickTo('.hero__vis img', 'x', { duration: 1, ease: 'power3' }), py = gsap.quickTo('.hero__vis img', 'y', { duration: 1, ease: 'power3' });
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; px(dx * -14); py(dy * -8); });
    hero.addEventListener('pointerleave', () => { px(0); py(0); });
  }
  gsap.fromTo('.hero__vis', { yPercent: 0 }, { yPercent: 8, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // ---------- títulos ----------
  splits.forEach(({ el, words }) => {
    gsap.set(words, { yPercent: 115 });
    gsap.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: .05, ease: 'expo.out', immediateRender: true, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    const head = el.closest('.head, .how__txt, .ab__txt, .ag__side, .pk__txt') || el.parentElement;
    const extra = $$('.tag, .sub', head);
    if (extra.length) gsap.fromTo(extra, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8, stagger: .08, immediateRender: true, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // ---------- seções ----------
  const up = (sel, trig, o = {}) => gsap.fromTo(sel, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, stagger: .07, ease: 'expo.out', immediateRender: true, scrollTrigger: { trigger: trig, start: 'top 85%', once: true }, ...o });
  up('.how__txt .bt', '.how__txt', { y: 16 });
  // passos: entram um de cada vez, em sequência, e a linha laranja acompanha de um número ao outro
  const stepEls = $$('.step'), gap = .42;
  gsap.set(stepEls, { autoAlpha: 0, y: 44 });
  gsap.set('.step__n', { scale: 0 });
  const stl = gsap.timeline({ scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true } });
  stepEls.forEach((el, i) => {
    stl.to(el, { autoAlpha: 1, y: 0, duration: .75, ease: 'expo.out', clearProps: 'transform' }, i * gap)
       .to(el.querySelector('.step__n'), { scale: 1, duration: .55, ease: 'expo.out', clearProps: 'transform' }, i * gap + .08);
    if (i) stl.to('.steps', { '--p': i / (stepEls.length - 1), duration: gap, ease: 'none' }, (i - 1) * gap + .25);
  });
  up('.acc__it', '.acc', { y: 60 });
  up('.rc', '.rs', { y: 60, stagger: .12, clearProps: 'transform' });
  gsap.fromTo('.rc__go', { scale: 0 }, { scale: 1, duration: .9, ease: 'expo.out', stagger: .15, immediateRender: true, scrollTrigger: { trigger: '.rs', start: 'top 70%', once: true } });
  gsap.fromTo('.ab__main img', { clipPath: 'inset(100% 0 0 0 round 22px)' }, { clipPath: 'inset(0% 0 0 0 round 22px)', duration: 1.4, ease: 'expo.inOut', immediateRender: true, clearProps: 'clipPath', scrollTrigger: { trigger: '.ab__pics', start: 'top 80%', once: true } });
  gsap.fromTo('.ab__insta', { autoAlpha: 0, scale: .3 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'expo.out', immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.ab__pics', start: 'top 62%', once: true } });
  up('.ab__cta', '.ab__txt', { y: 18 });
  gsap.fromTo('.stats', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.stats', start: 'top 92%', once: true } });
  // parceiros: as pessoas entram uma a uma e o "+" aparece ligando cada uma à anterior
  const smT = gsap.timeline({ scrollTrigger: { trigger: '.sm', start: 'top 80%', once: true } });
  smT.fromTo('.sm', { '--ln': 0 }, { '--ln': 1, duration: 1.1, ease: 'power2.inOut', immediateRender: true }, .1);
  $$('.sm li').forEach((l, i) => {
    smT.fromTo(l.querySelector('.sm__ph'), { scale: .5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .8, ease: 'expo.out', immediateRender: true, clearProps: 'all' }, i * .22)
      .fromTo(l.querySelector('.sm__b'), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, ease: 'expo.out', immediateRender: true, clearProps: 'all' }, i * .22 + .1)
      .fromTo(l, { '--pl': 0 }, { '--pl': 1, duration: .4, ease: 'power2.out', immediateRender: true }, i * .22);
  });
  up('.av__n, .av__e, .av__r', '.av', { clearProps: 'transform' });
  up('.ag__vid', '.ag__side', { y: 30 });
  gsap.fromTo('.ag__card', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'expo.out', immediateRender: true, scrollTrigger: { trigger: '.ag__card', start: 'top 85%', once: true } });
  up('.wz__head, .wz__body, .wz__foot', '.ag__card', { y: 18, stagger: .08, clearProps: 'transform' });

  // ---------- mais movimento ----------
  // barra laranja no topo mostra quanto da página já foi lido
  gsap.fromTo('.prog i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
  // a faixa laranja entorta de leve conforme a velocidade da rolagem e volta ao normal
  const tapeSk = gsap.quickTo('.tape', 'skewX', { duration: .5, ease: 'power3' }); let tapeT;
  ScrollTrigger.create({ onUpdate: s => { tapeSk(gsap.utils.clamp(-7, 7, s.getVelocity() / -320)); clearTimeout(tapeT); tapeT = setTimeout(() => tapeSk(0), 120); } });
  // a capa escurece e encolhe um pouco ao sair
  gsap.fromTo('.hero__txt', { autoAlpha: 1, y: 0 }, { autoAlpha: .25, y: -40, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // fotos dos resultados: entram com uma cortina que abre do centro
  gsap.fromTo('.rc__pair', { clipPath: 'inset(0 50% 0 50% round 14px)' }, { clipPath: 'inset(0 0% 0 0% round 14px)', duration: 1.3, ease: 'expo.inOut', stagger: .15, immediateRender: true, clearProps: 'clipPath', scrollTrigger: { trigger: '.rs', start: 'top 78%', once: true } });
  // "você" do cartão laranja desliza com a rolagem
  gsap.fromTo('.rc__big', { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.rs', start: 'top bottom', end: 'bottom top', scrub: true } });
  // desafio: o "60s" do fundo desliza, os motivos entram, o cartão do cronômetro sobe e o boneco é desenhado
  gsap.fromTo('.pk__big', { xPercent: 10 }, { xPercent: -14, ease: 'none', scrollTrigger: { trigger: '#desafio', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.pk__why li', { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: .9, stagger: .1, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: '.pk__why', start: 'top 85%', once: true } });
  gsap.fromTo('.pk__box', { autoAlpha: 0, y: 70, rotate: 3 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.4, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: '.pk', start: 'top 75%', once: true } });
  gsap.fromTo('.pk__fig [pathLength]', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: .15, ease: 'power2.inOut', delay: .4, clearProps: 'strokeDasharray,strokeDashoffset', scrollTrigger: { trigger: '.pk__box', start: 'top 80%', once: true } });
  gsap.fromTo('.pk__run', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', delay: .3, yoyo: true, repeat: 1, clearProps: 'strokeDashoffset', scrollTrigger: { trigger: '.pk__box', start: 'top 80%', once: true } });
  // foto do Roberto sobe um pouco mais devagar que a página
  gsap.fromTo('.ab__pics', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: '#roberto', start: 'top bottom', end: 'bottom top', scrub: true } });
  // formação: os itens da barra entram um a um
  gsap.fromTo('.stats li', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .8, stagger: .1, ease: 'expo.out', immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.stats', start: 'top 92%', once: true } });

  // etiquetas: o tracinho laranja cresce antes do texto
  $$('.tag').forEach(t => gsap.fromTo(t, { '--tl': 0 }, { '--tl': 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 90%', once: true } }));
  // resultados: os cartões inclinam em 3D seguindo o mouse
  if (matchMedia('(pointer:fine)').matches) $$('.rc').forEach(c => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .6, ease: 'power3' }), ty = gsap.quickTo(c, 'y', { duration: .6, ease: 'power3' });
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 10); rx(((e.clientY - r.top) / r.height - .5) * -8); ty(-8); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); ty(0); });
  });
  // especialidades: as fotos entram com uma cortina de baixo para cima
  gsap.fromTo('.acc__it img', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut', stagger: .08, immediateRender: true, clearProps: 'clipPath', scrollTrigger: { trigger: '.acc', start: 'top 80%', once: true } });
  // quem sou: o letreiro do fundo corre mais rápido ao rolar
  gsap.fromTo('.ab__mq', { xPercent: 0 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '#roberto', start: 'top bottom', end: 'bottom top', scrub: true } });
  // chamada final: "Vamos treinar?" sobe palavra por palavra e o botão gira até o lugar
  gsap.fromTo('.fim__big > *', { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: 1.2, stagger: .12, ease: 'expo.out', immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.fim', start: 'top 85%', once: true } });
  gsap.fromTo('.fim__go', { autoAlpha: 0, scale: .6, rotate: -90 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, ease: 'expo.out', delay: .25, immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.fim', start: 'top 85%', once: true } });
  gsap.fromTo('.fim__sub, .fim__bt', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: .1, delay: .3, ease: 'expo.out', immediateRender: true, clearProps: 'transform', scrollTrigger: { trigger: '.fim', start: 'top 85%', once: true } });
  gsap.fromTo('.fim__img img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.fim', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.fim__bg', { xPercent: 8 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: '.fim', start: 'top bottom', end: 'bottom top', scrub: true } });

  // botões: leve atração pelo cursor
  if (matchMedia('(pointer:fine)').matches) {
    $$('.zap, .hero__cta .bt, .wz__next, .wz__send, .rc--cta .bt').forEach(b => {
      const qx = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .2); qy((e.clientY - r.top - r.height / 2) * .25); });
      b.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200); }).observe(document.body);
})();
