// Roberto Nascimento — interações (topo, menu, sanfona, vídeo, desafio da prancha, pedido + IMC → WhatsApp)
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const DM = 'https://ig.me/m/robertonascimentopersonall';
  // WhatsApp do Roberto: só dígitos, com 55 + DDD. Se ficar vazio, os botões abrem o Direct do Instagram.
  const WHATS = '5511971239118';
  const WA_TEXT = 'Oi, Roberto! Vim pelo site e quero começar a treinar com você.';
  const waUrl = t => WHATS ? `https://wa.me/${WHATS}?text=${encodeURIComponent(t)}` : DM;
  $$('[data-wa]').forEach(a => { a.href = waUrl(WA_TEXT); });

  // ---------- topo: transparente na capa; ao rolar vira uma pílula flutuante ----------
  const top = $('.top'), zap = $('.zap'), mcta = $('.mcta');
  const onScroll = () => {
    const y = scrollY;
    top.classList.toggle('is-solid', y > 30);
    zap.classList.toggle('is-on', y > 480);
    mcta?.classList.toggle('is-on', y > 480);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = o => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  // no celular, a barra "Quero começar" some quando o formulário já está na tela
  if (mcta && 'IntersectionObserver' in window) {
    const vis = new Set();
    const io = new IntersectionObserver(ens => { ens.forEach(en => en.isIntersecting ? vis.add(en.target) : vis.delete(en.target)); mcta.classList.toggle('is-away', vis.size > 0); }, { rootMargin: '0px 0px -25% 0px' });
    io.observe($('#comecar')); io.observe($('.fim')); io.observe($('.foot'));
  }

  // ---------- especialidades: sanfona; a primeira fica aberta e volta quando o mouse sai ----------
  const its = $$('.acc__it'), acc = $('.acc');
  const open = it => its.forEach(x => x.classList.toggle('is-on', x === it));
  its.forEach(it => {
    it.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(it); });
    it.addEventListener('click', e => { if (!e.target.closest('a')) open(it); });
    it.addEventListener('focus', () => open(it));
  });
  acc.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') open(its[0]); });
  // no celular a sanfona abre sozinha conforme a pessoa desce: a altura total da lista não muda
  // (um cartão fecha enquanto o outro abre), então a faixa de cada cartão é fixa e não treme
  const accMq = matchMedia('(max-width:760px)');
  let accIdx = -1, accTick = false;
  const accScroll = () => {
    accTick = false;
    if (!accMq.matches) { accIdx = -1; return; }
    const r = acc.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight * .45 - r.top) / r.height;
    const i = Math.max(0, Math.min(its.length - 1, Math.floor(p * its.length)));
    if (i !== accIdx) { accIdx = i; open(its[i]); }
  };
  addEventListener('scroll', () => { if (!accTick) { accTick = true; requestAnimationFrame(accScroll); } }, { passive: true });
  accScroll();

  // ---------- vídeo do treino: toca só quando está na tela ----------
  const vid = $('.ag__vid video');
  if (vid && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { if (en.isIntersecting) vid.play().catch(() => {}); else vid.pause(); }, { threshold: .35 }).observe(vid);
  }

  // ---------- desafio da prancha: contagem 3-2-1, cronômetro de 1 minuto e o tempo alcançado ----------
  const pk = $('.pk__box');
  if (pk) {
    const T = 60, ring = $('.pk__run', pk), num = $('.pk__t', pk), unit = $('.pk__u', pk), msg = $('.pk__msg', pk),
      go = $('.pk__go', pk), stop = $('.pk__stop', pk), send = $('.pk__send', pk), best = $('.pk__best', pk);
    let t0 = 0, raf = 0, cd = 0, rec = 0;
    try { rec = +localStorage.getItem('rn-prancha') || 0; } catch (e) {}
    const showBest = () => { best.textContent = rec ? `Seu recorde neste aparelho: ${rec} s` : ''; };
    const set = st => { pk.dataset.st = st; };
    const draw = s => { ring.style.strokeDashoffset = 1 - Math.min(s / T, 1); };
    const pop = () => { num.classList.remove('is-pop'); void num.offsetWidth; num.classList.add('is-pop'); };
    const frase = s =>
      s >= T ? 'Desafio completo! Seu core está forte. Bora para o próximo nível?' :
      s >= 30 ? 'Mandou bem! Falta pouco para fechar o minuto.' :
      s >= 15 ? 'Bom começo! Com treino de core, você chega ao minuto.' :
      'Todo mundo começa de algum lugar. Com treino, esse número sobe rápido.';
    const tick = () => {
      const s = (performance.now() - t0) / 1000;
      num.textContent = String(Math.floor(Math.min(s, T))).padStart(2, '0'); draw(s);
      pk.classList.toggle('is-shake', s > 40);
      if (s >= T) return finish(T);
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      set('run'); unit.textContent = 'segundos'; stop.hidden = false; pop();
      msg.textContent = 'Segura firme! Respire e mantenha o abdômen contraído.';
      t0 = performance.now(); tick();
    };
    const start = () => {
      cancelAnimationFrame(raf); clearInterval(cd);
      pk.classList.remove('is-win', 'is-shake'); set('count'); draw(0);
      go.hidden = true; stop.hidden = true; send.hidden = true;
      let n = 3; num.textContent = n; unit.textContent = 'prepare-se'; pop();
      msg.textContent = 'Posicione-se: antebraços no chão e corpo alinhado.';
      cd = setInterval(() => { if (--n > 0) { num.textContent = n; pop(); } else { clearInterval(cd); run(); } }, 1000);
    };
    const finish = s => {
      cancelAnimationFrame(raf); set('done'); pk.classList.remove('is-shake');
      s = Math.floor(s); num.textContent = String(s).padStart(2, '0'); draw(s);
      stop.hidden = true; go.hidden = false; go.textContent = 'Tentar de novo';
      msg.innerHTML = `Você aguentou <b>${s} segundo${s === 1 ? '' : 's'}</b>. ${frase(s)}`;
      if (s >= T) pk.classList.add('is-win');
      if (s > rec) { rec = s; try { localStorage.setItem('rn-prancha', s); } catch (e) {} showBest(); }
      send.href = waUrl(`Oi, Roberto! Fiz o desafio da prancha no seu site e aguentei ${s} segundos. Quero melhorar minha força e resistência!`);
      send.hidden = false;
    };
    showBest();
    go.addEventListener('click', start);
    stop.addEventListener('click', () => { if (pk.dataset.st === 'run') finish((performance.now() - t0) / 1000); });
  }

  // ---------- começar: formulário em 4 páginas (objetivo → rotina → IMC → você) → WhatsApp ----------
  const wz = $('[data-wz]'), steps = $$('.wz__step', wz), prog = $$('.wz__prog li', wz), body = $('.wz__body', wz);
  const back = $('[data-back]', wz), next = $('[data-next]', wz), send = $('[data-send]', wz), nCount = $('[data-n]', wz), bar = $('.wz__bar i', wz);
  const prev = $('[data-prev]', wz), nome = $('input[name=nome]', wz), peso = $('input[name=peso]', wz), alt = $('input[name=altura]', wz), res = $('.imc__res', wz);
  const LAST = 3;
  const CL = [
    [18.5, 'Abaixo do peso', 'Seu peso está abaixo do esperado para a sua altura. O foco é ganhar massa muscular com treino de força e boa alimentação, sem pressa.'],
    [25, 'Peso adequado', 'Você está na faixa considerada saudável. Agora o objetivo é melhorar a composição corporal: mais músculo, mais força e mais disposição.'],
    [30, 'Sobrepeso', 'Um pouco acima da faixa ideal. Treino de força com progressão e constância ajuda a reduzir gordura e preservar a massa muscular.'],
    [35, 'Obesidade grau I', 'Acima da faixa saudável. Um plano bem estruturado, começando no seu ritmo, faz diferença na saúde e na disposição do dia a dia.'],
    [40, 'Obesidade grau II', 'Merece atenção. O treino entra com segurança e progressão, de preferência junto com acompanhamento médico e nutricional.'],
    [Infinity, 'Obesidade grau III', 'Merece cuidado especial. Começamos devagar, com exercícios seguros, junto com acompanhamento médico e nutricional.'],
  ];
  const toNum = v => parseFloat(String(v).replace(',', '.'));
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  const label = b => ($('b', b) || b).textContent;
  let imc = null, text = '', st = 0, cdT = 0;

  function calc() {
    const p = toNum(peso.value); let a = toNum(alt.value);
    if (a && a < 3) a *= 100;            // escreveu a altura em metros (1,70)
    if (!(p >= 25 && p <= 350 && a >= 100 && a <= 230)) { imc = null; res.classList.remove('is-on'); wz.classList.remove('has-imc'); return; }
    const v = p / (a / 100) ** 2, i = CL.findIndex(x => v < x[0]);
    const changed = !imc || Math.abs(imc.v - v) > .05;
    imc = { v, p, a, i };
    $('.imc__n', res).textContent = fmt(v);
    $('.imc__cl', res).textContent = CL[i][1];
    $('.imc__tx', res).textContent = CL[i][2];
    $('.imc__pin', res).style.left = Math.min(Math.max((v - 15) / 30, 0), 1) * 100 + '%';
    res.dataset.c = i;
    if (changed) { const n = $('.imc__n', res); n.classList.remove('is-pop'); void n.offsetWidth; n.classList.add('is-pop'); }
    res.classList.add('is-on'); wz.classList.add('has-imc');
  }

  $$('.ch', wz).forEach(g => $$('button', g).forEach(b => {
    b.type = 'button';
    b.dataset.def = b.classList.contains('is-on') ? '1' : '';
    b.setAttribute('aria-pressed', b.classList.contains('is-on'));
    b.addEventListener('click', () => {
      if (g.classList.contains('ch--multi')) b.classList.toggle('is-on');
      else $$('button', g).forEach(x => x.classList.toggle('is-on', x === b));
      $$('button', g).forEach(x => x.setAttribute('aria-pressed', x.classList.contains('is-on')));
      if (g.dataset.k === 'p') wz.classList.remove('is-err');
      build();
    });
  }));
  const picks = () => $$('[data-k=p] .is-on', wz).map(label);
  function build() {
    const ps = picks(), d = label($('[data-k=d] .is-on', wz)), h = $('[data-k=h] .is-on', wz).textContent, n = nome.value.trim();
    text = [`Oi, Roberto! ${n ? `Aqui é ${n}. ` : ''}Vim pelo site e quero começar minha consultoria.`,
      `• Objetivo: ${ps.length ? ps.join(', ') : 'quero uma orientação'}`, `• Formato: ${d}`, `• Dias por semana: ${h}`,
      ...(imc ? [`• IMC: ${fmt(imc.v)} (${CL[imc.i][1].toLowerCase()}) · ${fmt(imc.p, imc.p % 1 ? 1 : 0)} kg, ${fmt(imc.a / 100, 2)} m`] : [])].join('\n');
    prev.textContent = text;
    $('[data-resend]', wz).href = waUrl(text);
  }
  [peso, alt].forEach(el => el.addEventListener('input', () => {
    const v = el.value.replace(/[^\d,.]/g, ''); if (v !== el.value) el.value = v;
    calc(); build();
  }));
  nome.addEventListener('input', build);

  // troca de página: a altura do cartão acompanha suavemente e o passo novo entra pelo lado certo
  function go(i) {
    const dir = i > st ? 1 : -1, h0 = body.offsetHeight;
    steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
    steps[i].style.setProperty('--dx', dir * 34 + 'px');
    steps[i].classList.remove('is-in'); void steps[i].offsetWidth; steps[i].classList.add('is-in');
    const h1 = body.offsetHeight;
    if (h0 !== h1 && body.animate) body.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    st = i;
    prog.forEach((li, k) => { li.classList.toggle('is-on', k <= Math.min(i, LAST)); li.classList.toggle('is-done', k < i); });
    nCount.textContent = String(Math.min(i, LAST) + 1).padStart(2, '0');
    bar.style.transform = `scaleX(${i > LAST ? 1 : (i + 1) / (LAST + 1)})`;
    wz.dataset.st = i > LAST ? 'done' : i === LAST ? 'last' : i === 0 ? 'first' : 'mid';
    if (i === 2) setTimeout(() => matchMedia('(pointer:fine)').matches && peso.focus({ preventScroll: true }), 450);
  }
  next.addEventListener('click', () => {
    if (st === 0 && !picks().length) {
      wz.classList.add('is-err');
      $('[data-k=p]', wz).animate([{ transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 360 });
      return;
    }
    go(st + 1);
  });
  back.addEventListener('click', () => st > 0 && go(st - 1));

  function reset() {
    clearInterval(cdT);
    $$('.ch button', wz).forEach(b => { const on = b.dataset.def === '1'; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    nome.value = peso.value = alt.value = ''; $('[data-nm]', wz).textContent = '';
    calc(); build(); go(0);
  }
  send.addEventListener('click', () => {
    build();
    window.open(waUrl(text), '_blank', 'noopener');
    const n = nome.value.trim().split(' ')[0];
    $('[data-nm]', wz).textContent = n ? `, ${n}` : '';
    go(LAST + 1);
    // mensagem de sucesso por 4 s e o formulário recomeça
    let c = 4; const cd = $('[data-cd]', wz); cd.textContent = c;
    clearInterval(cdT); cdT = setInterval(() => { if (--c <= 0) reset(); else cd.textContent = c; }, 1000);
  });
  // "Quero esse" das especialidades já marca o objetivo no pedido
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => {
    const b = $$('[data-k=p] button', wz).find(x => label(x) === a.dataset.pick);
    if (b && !b.classList.contains('is-on')) { b.classList.add('is-on'); b.setAttribute('aria-pressed', true); wz.classList.remove('is-err'); build(); }
  }));
  build(); go(0);

  // ---------- avaliações do Google ----------
  // Quando o Google Business estiver no ar, preencha aqui (textos copiados de lá, sem mudar). O cartão de espera some sozinho.
  const GOOGLE = { nota: '', total: 0, link: '' };            // ex.: { nota: '5,0', total: 12, link: 'https://maps.app.goo.gl/...' }
  const AVALIACOES = [];                                      // ex.: [{ nome: 'Fulano', texto: '...' }]
  const av = $('.av');
  if (GOOGLE.link) { const l = $('[data-link]', av); l.href = GOOGLE.link; l.hidden = false; }
  if (GOOGLE.nota) { $('[data-nota]', av).textContent = GOOGLE.nota; av.classList.add('has-nota'); }
  if (GOOGLE.total) { const q = $('[data-total]', av); q.textContent = `${GOOGLE.total} avaliações`; q.hidden = false; }
  if (AVALIACOES.length) {
    const box = $('.av__c', av), nv = $('.av__v', av); let k = 0, t = 0;
    box.replaceChildren(...AVALIACOES.map(a => { const q = document.createElement('blockquote'), p = document.createElement('p'), c = document.createElement('cite'); p.textContent = `“${a.texto}”`; c.textContent = a.nome; q.append(p, c); return q; }));
    $('span', nv).replaceChildren(...AVALIACOES.map(() => document.createElement('i'))); nv.hidden = AVALIACOES.length < 2;
    const show = n => { k = (n + AVALIACOES.length) % AVALIACOES.length; [$$('blockquote', box), $$('i', nv)].forEach(l => l.forEach((e, i) => e.classList.toggle('is-on', i === k))); };
    const play = () => { clearInterval(t); if (AVALIACOES.length > 1) t = setInterval(() => show(k + 1), 5000); };
    $$('button', nv).forEach((b, i) => b.addEventListener('click', () => { show(k + (i ? 1 : -1)); play(); }));
    av.addEventListener('mouseenter', () => clearInterval(t)); av.addEventListener('mouseleave', play); show(0); play();
  }

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
