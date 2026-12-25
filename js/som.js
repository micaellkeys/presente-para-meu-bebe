/* Todos os sons são gerados por código (Web Audio) */
const SOM = (() => {
  let ctx, mestre, musica, mudo = false, prox = 0, timer;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // Só canções de Natal em domínio público. n: nota e duração; b: acorde por compasso;
  // m: tempos por compasso; T: segundos por tempo; p: tempos antes do 1º compasso; t: tom
  const L = s => s.trim().split(/\s+/).map(Number);
  const TAN = "65 .75 65 .25 65 1.5 67 .5 69 .75 69 .25 69 1.5 69 .5 67 .5 69 .5 70 1 64 1 67 1 65 1.5 ";
  const WW = "72 1 72 .5 74 .5 72 .5 71 .5 69 1 69 1 69 1 74 1 74 .5 76 .5 74 .5 72 .5 71 1 67 1 67 1 76 1 76 .5 77 .5 76 .5 74 .5 72 1 69 1 67 .5 67 .5 69 1 74 1 71 1 72 2 67 1 ";
  const DH = "79 1.5 77 .5 76 1 74 1 72 1 74 1 76 1 72 1 74 .5 76 .5 77 .5 74 .5 76 1.5 74 .5 72 1 71 1 72 2 ";
  const MUS = {
    inicio: { m: 3, T: .62, t: 12, p: 0, // Noite Feliz
      n: L("67 1.5 69 .5 67 1 64 3 67 1.5 69 .5 67 1 64 3 74 2 74 1 71 3 72 2 72 1 67 3 69 2 69 1 72 1.5 71 .5 69 1 67 1.5 69 .5 67 1 64 3 69 2 69 1 72 1.5 71 .5 69 1 67 1.5 69 .5 67 1 64 3 74 2 74 1 77 1.5 74 .5 71 1 72 3 76 3 72 1.5 67 .5 64 1 67 1.5 65 .5 62 1 60 6"), b: L("0 0 0 0 7 7 0 0 5 5 0 0 5 5 0 0 7 7 0 0 0 7 0 0") },
    fase1: { m: 4, T: .34, t: 0, p: 0, // Jingle Bells
      n: L("67 1 76 1 74 1 72 1 67 3 67 .5 67 .5 67 1 76 1 74 1 72 1 69 4 69 1 77 1 76 1 74 1 71 4 79 1 79 1 77 1 74 1 76 4 67 1 76 1 74 1 72 1 67 4 67 1 76 1 74 1 72 1 69 3 69 1 69 1 77 1 76 1 74 1 79 1 79 1 79 1 79 1 81 1 79 1 77 1 74 1 72 2 79 2 76 1 76 1 76 2 76 1 76 1 76 2 76 1 79 1 72 1.5 74 .5 76 4 77 1 77 1 77 1.5 77 .5 77 1 76 1 76 1 76 .5 76 .5 76 1 74 1 74 1 76 1 74 2 79 2 76 1 76 1 76 2 76 1 76 1 76 2 76 1 79 1 72 1.5 74 .5 76 4 77 1 77 1 77 1.5 77 .5 77 1 76 1 76 1 76 .5 76 .5 79 1 79 1 77 1 74 1 72 4"), b: L("0 0 0 5 5 7 7 0 0 0 0 5 5 7 7 0 0 0 0 0 5 0 7 7 0 0 0 0 5 0 7 0") },
    fase2: { m: 4, T: .33, t: 2, p: 0, // Deck the Halls
      n: L(DH + DH + "74 1.5 76 .5 77 1 74 1 76 1.5 77 .5 79 1 74 1 76 .5 78 .5 79 1 81 .5 83 .5 84 1 83 1 81 1 79 2 79 1.5 77 .5 76 1 74 1 72 1 74 1 76 1 72 1 81 .5 81 .5 81 .5 81 .5 79 1.5 77 .5 76 1 74 1 72 2"), b: L("0 0 7 0 0 0 7 0 7 0 0 7 0 0 5 0") },
    fase3: { m: 3, T: .58, t: 7, p: .5, // O Tannenbaum (Ó Pinheirinho)
      n: L("60 .5 " + TAN + "60 .5 " + TAN + "72 .5 72 .5 69 .5 74 1.5 72 .5 72 .5 70 .5 70 1.5 70 .5 70 .5 67 .5 72 1.5 70 .5 70 .5 69 .5 69 1.5 60 .5 " + TAN), b: L("5 5 0 5 5 5 0 5 5 0 0 5 5 5 0 5") },
    fase4: { m: 3, T: .36, t: 4, p: 1, // We Wish You a Merry Christmas
      n: L("67 1 " + WW + "72 1 72 1 72 1 71 2 71 1 72 1 71 1 69 1 67 2 74 1 76 1 74 .5 74 .5 72 .5 72 .5 79 1 67 1 67 .5 67 .5 69 1 74 1 71 1 72 2 67 1 " + WW.trim().replace(/ 67 1$/, "")), b: L("0 5 2 7 0 5 7 0 0 7 2 7 0 0 7 0 0 5 2 7 0 5 7 0") },
    final: { m: 4, T: .6, t: 0, p: 1, // Adeste Fideles (Ó vinde, adoremos)
      n: L("72 1 72 2 67 1 72 1 74 2 67 2 76 1 74 1 76 1 77 1 76 2 74 1 72 1 72 2 71 1 69 1 71 1 72 1 74 1 76 1 71 2 69 1.5 67 .5 67 4 79 2 77 1 76 1 77 2 76 2 74 1 76 1 72 1 74 1 71 1.5 69 .5 67 1 72 1 72 1 71 1 72 1 74 1 72 2 67 1 76 1 76 1 74 1 76 1 77 1 76 2 74 1 76 1 77 1 76 1 74 1 72 1 71 2 72 1 77 1 76 2 74 1.5 72 .5 72 3"), b: L("0 7 0 0 5 7 2 7 0 5 7 7 0 0 0 0 7 7 0 0") }
  };
  let atual = "inicio", ev = [], pos = 0, dur = 0, bus = null;
  function monta() { // vira uma lista de eventos ordenada no tempo
    const k = MUS[atual]; ev = []; let t = 0;
    for (let i = 0; i < k.n.length; i += 2) { const f = hz(k.n[i] + k.t), d = k.n[i + 1] * k.T; ev.push([t, f, Math.max(.7, d * 1.3), .07, "sine"], [t, f * 2, .45, .02, "sine"]); t += d; }
    k.b.forEach((r, c) => { for (let j = 0; j < k.m; j++) ev.push([(k.p + c * k.m + j) * k.T, hz(48 + (r + k.t) % 12 + [0, 7, 16, 7][j]), k.T * 1.9, .034, "triangle"]); });
    ev.sort((a, b) => a[0] - b[0]); pos = 0; dur = Math.max(t, (k.p + k.b.length * k.m) * k.T) + k.T * k.m;
  }
  function entra() { bus = ctx.createGain(); bus.gain.value = 1; bus.connect(musica); monta(); prox = ctx.currentTime + .35; }

  function liga() {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      try { ctx = new A(); } catch (e) { return; }
      mestre = ctx.createGain(); mestre.gain.value = mudo ? 0 : .9; mestre.connect(ctx.destination);
      musica = ctx.createGain(); musica.gain.value = .5; musica.connect(mestre);
      entra(); timer = setInterval(agenda, 400);
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  }
  function nota(f, t, d, v, tipo = "sine", dest = mestre, f2) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(dest); o.start(t); o.stop(t + d + .03);
  }
  function chiado(t, d, v, fc) {
    const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
    const f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = "lowpass"; f.frequency.value = fc; g.gain.value = v;
    n.buffer = b; n.connect(f).connect(g).connect(mestre); n.start(t);
  }
  function agenda() {
    if (ctx.state !== "running") return;
    const ate = ctx.currentTime + 1.3;
    while (prox + ev[pos][0] < ate) {
      const [t, f, d, v, tp] = ev[pos], q = prox + t; if (!mudo && q > ctx.currentTime) nota(f, q, d, v, tp, bus);
      if (++pos >= ev.length) { pos = 0; prox += dur; }
    }
  }
  const seq = (ns, passo, v, tipo, d = .3) => ns.forEach((n, i) => nota(hz(n), ctx.currentTime + i * passo, d, v, tipo));
  const S = {
    toque: () => nota(620, ctx.currentTime, .09, .12, "triangle", mestre, 880),
    certo: () => seq([76, 79, 84], .08, .16, "triangle", .35),
    errado: () => { nota(240, ctx.currentTime, .18, .13, "square", mestre, 170); nota(180, ctx.currentTime + .17, .3, .13, "square", mestre, 90); },
    pega: () => seq([84, 91], .05, .13, "triangle", .2),
    carvao: () => { chiado(ctx.currentTime, .22, .5, 500); nota(130, ctx.currentTime, .25, .3, "sine", mestre, 50); },
    vira: () => nota(420, ctx.currentTime, .07, .1, "sine", mestre, 640),
    par: () => seq([79, 83, 86, 91], .07, .14, "sine", .4),
    sobe: () => nota(330, ctx.currentTime, .13, .1, "sine", mestre, 600),
    ponto: () => nota(hz(88), ctx.currentTime, .16, .11, "triangle"),
    amor: () => seq([81, 88, 93], .05, .13, "sine", .3),
    batida: () => { chiado(ctx.currentTime, .4, .8, 900); nota(170, ctx.currentTime, .4, .4, "triangle", mestre, 45); },
    vitoria: () => { seq([72, 76, 79, 84, 79, 84, 88], .11, .16, "triangle", .5); S.sinos(); },
    sinos: () => { for (let i = 0; i < 8; i++) { const t = ctx.currentTime + i * .13; nota(3100 + (i % 2) * 500, t, .1, .035, "sine"); nota(4700, t, .07, .02, "sine"); } },
    abre: () => { seq([60, 64, 67, 72, 76, 79, 84, 88, 91, 96], .06, .14, "triangle", .7); S.sinos(); },
    raspa: () => chiado(ctx.currentTime, .09, .22, 3800),
    letra: () => nota(1500 + Math.random() * 300, ctx.currentTime, .025, .012, "triangle")
  };
  return {
    liga, toca(n) { if (!ctx || mudo || ctx.state !== "running") return; try { S[n](); } catch (e) {} },
    mudar(m) { mudo = m; if (ctx) { mestre.gain.setTargetAtTime(m ? 0 : .9, ctx.currentTime, .03); if (!m) liga(); } },
    musica(n) { // troca com um fade curto
      if (n === atual || !MUS[n]) return; atual = n; if (!ctx) return;
      const v = bus; v.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => v.disconnect(), 900); entra(); agenda();
    },
    qual: () => atual,
    volumeMusica(v) { if (ctx) musica.gain.setTargetAtTime(v, ctx.currentTime, .4); },
    dorme(s) { if (ctx) s ? ctx.suspend().catch(() => {}) : liga(); }
  };
})();
