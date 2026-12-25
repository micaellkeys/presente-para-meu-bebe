/* ---------- FASE 4: trenó ---------- */
async function voo(livre = S.fase >= 4) {
  // livre: modo infinito pelo recorde, sem ajuda automática (usado em /game e depois de vencer)
  const t = mostra(`<section class="tela tj"><canvas class="cv"></canvas><div class="placar" id="pl">0</div><div class="rec">Recorde <b id="rc">${S.recorde}</b></div></section>`, { jogo: true });
  const v = vez, [tr, co, ...fv] = await Promise.all([sprite(ARTE.treno), sprite(ARTE.coracao()), ...CONFIG.fotosVoo.map(foto)]);
  if (v !== vez) return; SOM.volumeMusica(.22);
  const META = CONFIG.metaTreno, CHAO = 762, TX = 96, LC = 74, camadas = cidade(), tij = chamine();
  const neve = Array.from({ length: 46 }, () => ({ x: Math.random() * 1.2, y: Math.random() * 800, r: .9 + Math.random() * 2.4 }));
  let J, P, seg = false;
  const placar = () => { const p = $("#pl", t); p.textContent = J.n; p.classList.remove("pula"); void p.offsetWidth; p.classList.add("pula"); };

  function novo() {
    const e = livre ? 0 : facil(3), n = livre ? 0 : S.checkpoint; seg = false;
    J = { fase: "pronto", e, n, rec0: S.recorde, y: 350, vy: 0, canos: [], cor: [], dist: 0, treme: 0, flash: 0, inv: 0, escudo: [0, 0, 1, 3, 99][e],  voa: null, ultimo: 350, prox: 0, pops: [], rastro: [], msg: n ? "Checkpoint: você começa com " + n + "!" : "" };
    placar();
  }
  const nivel = () => Math.floor(J.n / 5);
  const vel = () => (192 + Math.min(nivel(), 7) * 14) * (1 - J.e * .06);
  const vao = () => Math.max(160, 194 - nivel() * 6) + J.e * 24;

  function cria() {
    const g = vao(), c = limita(J.ultimo + (Math.random() - .5) * 2 * (215 - J.e * 28), 130 + g / 2, CHAO - 90 - g / 2), x = P.W + 60;
    if (J.canos.length && Math.random() < .55) J.cor.push({ x: x - 128, y: (J.ultimo + c) / 2 + (Math.random() - .5) * 60, t: Math.random() * 6 });
    J.canos.push({ x, c, base: c, amp: J.n >= 15 ? 26 * (1 - J.e / 4) : 0, f: Math.random() * 6, g, ok: false }); J.ultimo = c;
  }
  function soma(k, x, y, s) {
    const ant = J.n; J.n += k; J.pops.push({ x, y, s, t: 0 }); placar();
    if (J.n > S.recorde) { S.recorde = J.n; $("#rc", t).textContent = J.n; }
    for (let m = Math.floor(ant / 5) * 5 + 5; m <= J.n; m += 5) { const f = fv[livre ? (m / 5 - 1) % fv.length : m / 5 - 1]; if (f) J.voa = { f, x: P.W + 90 }; if (m % 10 === 0 && m < META && !livre) { S.checkpoint = m; J.msg = "Checkpoint! Daqui você não volta 🎉"; J.msgT = 2.4; } }
    salva();
    if (!livre && J.n >= META && J.fase === "voando") { J.fase = "venceu"; S.checkpoint = 0; salva(); FX.confete(120); SOM.toca("sinos"); const q = vez; setTimeout(() => q === vez && venceu(3), 1500); }
  }
  function bate() {
    if (J.inv > 0) return;
    if (J.escudo > 0) { J.escudo--; J.inv = 1.4; J.treme = .5; J.pops.push({ x: TX + 20, y: J.y - 50, s: "Protegida!", t: 0 }); SOM.toca("carvao"); return; }
    J.fase = "caiu"; J.treme = 1; J.flash = 1; J.vy = -250; SOM.toca("batida"); if (navigator.vibrate) navigator.vibrate([60, 40, 90]);
    if (!livre) perdeu(3); const q = vez, e0 = J.e, novoRec = livre && J.n > J.rec0;
    setTimeout(() => {
      if (q !== vez) return; const e = livre ? 0 : facil(3); if (novoRec) { FX.confete(110); SOM.toca("vitoria"); }
      const p = painel(t, `<p class="grande">${J.n}</p><h2>${esc(sorteia(CONFIG.frasesBatida))}</h2><p>${e > e0 ? ["", "Deixei os vãos maiores pra você 😉", "Agora o trenó tem um escudo 🛡️", "Agora o trenó tem três escudos 🛡️", "Trenó mágico ligado: você não bate mais ✨"][e] : novoRec ? "Novo recorde! 🏆" : `Recorde: ${S.recorde}`}</p><button class="bt">Tentar de novo</button>`, "baixo");
      $(".bt", p).onclick = () => { SOM.toca("toque"); p.remove(); novo(); };
    }, 420);
  }
  function passo(dt) {
    J.treme = Math.max(0, J.treme - dt * 2.4); J.flash = Math.max(0, J.flash - dt * 5); J.inv = Math.max(0, J.inv - dt); if (J.msgT) J.msgT = Math.max(0, J.msgT - dt);
    const mov = J.fase === "voando" || J.fase === "venceu" || J.fase === "pronto"; const V = mov ? vel() : 0; J.dist += V * dt;
    for (const s of neve) { s.y += (34 + s.r * 20) * dt; s.x -= (.05 + s.r * .02 + V * .0006) * dt; if (s.y > 805) s.y = -5; if (s.x < -.05) s.x += 1.2; }
    J.pops = J.pops.filter(p => (p.t += dt) < .9); J.rastro = J.rastro.filter(r => (r.t += dt) < .7);
    if (J.voa) { J.voa.x -= 62 * dt; if (J.voa.x < -190) J.voa = null; }
    if (J.fase === "pronto") { J.y = 350 + Math.sin(P.t * 3) * 12; return; }
    // Toque dá um impulso; segurar continua subindo; soltar cai
    J.vy = limita(J.vy + (seg && J.fase === "voando" ? -880 : 1080) * dt, -330, 460); J.y += J.vy * dt;
    if (J.fase === "venceu") { J.vy *= 1 - 5 * dt; J.y += (330 - J.y) * dt * 3; for (const c of J.canos) c.x -= V * dt; for (const h of J.cor) h.x -= V * dt; return; }
    if (J.fase === "caiu") { J.y = Math.min(J.y, CHAO - 20); return; }
    if (J.y < 40) { J.y = 40; J.vy = Math.max(0, J.vy); }
    if (J.y > CHAO - 24) { J.y = CHAO - 24; if (J.escudo > 0 || J.inv > 0) { J.vy = -330; bate(); } else return bate(); }
    if (Math.random() < dt * 26) J.rastro.push({ x: TX - 44, y: J.y + 26, d: J.dist, t: 0 });
    J.prox -= V * dt; if (J.prox <= 0) { cria(); J.prox = 272 + J.e * 16; }
    for (const c of J.canos) {
      c.x -= V * dt; if (c.amp) c.c = c.base + Math.sin(P.t * 1.7 + c.f) * c.amp;
      if (Math.abs(c.x - TX) < LC / 2 + 32 && (J.y - 24 < c.c - c.g / 2 || J.y + 25 > c.c + c.g / 2)) { bate(); if (J.fase === "caiu") return; }
      if (!c.ok && c.x < TX - 20) { c.ok = true; SOM.toca("ponto"); soma(1, TX + 30, J.y - 40, "+1"); if (J.fase !== "voando") return; }
    }
    for (const h of J.cor) { h.x -= V * dt; h.t += dt; if (!h.foi && Math.hypot(h.x - TX, h.y - J.y) < 52) { h.foi = true; SOM.toca("amor"); soma(1, h.x, h.y - 20, "+1 ♥"); if (J.fase !== "voando") return; } }
    J.canos = J.canos.filter(c => c.x > -80); J.cor = J.cor.filter(h => h.x > -40 && !h.foi);
  }
  function desenha(x) {
    x.save(); if (J.treme && !calmo) x.translate(Math.sin(P.t * 83) * 15 * J.treme, Math.cos(P.t * 71) * 12 * J.treme);
    x.drawImage(camadas.ceu, -20, -20, P.W + 40, 840);
    x.fillStyle = "#ffeed0"; x.globalAlpha = .13; x.beginPath(); x.arc(P.W * .76, 215, 74, 0, 7); x.fill(); x.globalAlpha = 1; x.beginPath(); x.arc(P.W * .76, 215, 36, 0, 7); x.fill();
    if (J.voa) { x.save(); x.globalAlpha = .6; x.translate(J.voa.x, 262 + Math.sin(P.t * 1.4) * 9); x.rotate(-.06 + Math.sin(P.t) * .03); x.fillStyle = "#fff6ee"; x.fillRect(-84, -84, 168, 190); x.drawImage(J.voa.f, -75, -75, 150, 150); x.restore(); }
    faixa(x, camadas.longe, .16); faixa(x, camadas.perto, .42);
    x.fillStyle = "#fffaf3"; x.globalAlpha = .75; for (const s of neve) { x.beginPath(); x.arc(s.x * P.W, s.y, s.r, 0, 7); x.fill(); } x.globalAlpha = 1;
    for (const c of J.canos) {
      const a = c.c - c.g / 2, b = c.c + c.g / 2, L = LC;
      x.drawImage(tij.corpo, c.x - L / 2, a - 820, L, 800); x.drawImage(tij.topo2, c.x - L / 2 - 9, a - 26, L + 18, 48 * (L + 18) / 92);
      x.drawImage(tij.corpo, c.x - L / 2, b + 16, L, 800); x.drawImage(tij.topo, c.x - L / 2 - 9, b - 9, L + 18, 48 * (L + 18) / 92);
    }
    x.fillStyle = "#fff6f2"; x.fillRect(-20, CHAO, P.W + 40, 60); x.fillStyle = "#ead0d8"; for (let i = -1; i < P.W / 60 + 2; i++) { x.beginPath(); x.ellipse(i * 60 - J.dist % 60, CHAO + 22, 18, 4, 0, 0, 7); x.fill(); }
    for (const h of J.cor) { const s = 1 + Math.sin(h.t * 5) * .09; x.drawImage(co, h.x - 21 * s, h.y - 19 * s, 42 * s, 38 * s); }
    x.fillStyle = "#ffe7a8"; for (const r of J.rastro) { x.globalAlpha = .9 * (1 - r.t / .7); x.beginPath(); x.arc(r.x - (J.dist - r.d), r.y + r.t * 22, 3.6 * (1 - r.t), 0, 7); x.fill(); } x.globalAlpha = 1;
    x.save(); x.translate(TX, J.y); x.rotate(limita(J.vy / 900, -.32, .5)); if (J.inv > 0) x.globalAlpha = .55 + .45 * Math.sin(P.t * 30); x.drawImage(tr, -55, -49, 110, 85); x.globalAlpha = 1;
    if (J.escudo > 0) { x.strokeStyle = "#fff1c9"; x.globalAlpha = .5 + .2 * Math.sin(P.t * 4); x.lineWidth = 3; x.beginPath(); x.ellipse(0, -5, 66, 56, 0, 0, 7); x.stroke(); x.globalAlpha = 1; } x.restore();
    x.textAlign = "center"; x.font = "800 25px Grandstander, sans-serif"; x.fillStyle = "#ffe7a8"; for (const p of J.pops) { x.globalAlpha = 1 - p.t / .9; x.fillText(p.s, p.x, p.y - p.t * 55); } x.globalAlpha = 1;
    if (J.fase === "pronto") { rotulo(x, "Toque para voar", 480, 28); if (J.msg) rotulo(x, J.msg, 526, 17); }
    else if (J.msgT > 0) rotulo(x, J.msg, 690, 17);
    if (J.flash) { x.fillStyle = "#fff"; x.globalAlpha = J.flash * .6; x.fillRect(-20, -20, P.W + 40, 840); }
    x.restore(); if (P.pausado) pausa(x, P);
  }
  function rotulo(x, s, y, t) { x.font = `800 ${t}px Grandstander, sans-serif`; x.textAlign = "center"; const w = x.measureText(s).width + 32; x.fillStyle = "rgba(43,15,46,.82)"; x.beginPath(); x.moveTo(P.W / 2 - w / 2 + 14, y - t * 1.15); x.arcTo(P.W / 2 + w / 2, y - t * 1.15, P.W / 2 + w / 2, y + t * .7, 14); x.arcTo(P.W / 2 + w / 2, y + t * .7, P.W / 2 - w / 2, y + t * .7, 14); x.arcTo(P.W / 2 - w / 2, y + t * .7, P.W / 2 - w / 2, y - t * 1.15, 14); x.arcTo(P.W / 2 - w / 2, y - t * 1.15, P.W / 2 + w / 2, y - t * 1.15, 14); x.fill(); x.fillStyle = "#fff6ee"; x.fillText(s, P.W / 2, y); }
  function faixa(x, im, k) { const w = im.width / 2, h = im.height / 2; let o = -((J.dist * k) % w); for (; o < P.W + 20; o += w) x.drawImage(im, o, 800 - h, w + .5, h); }

  const c = $(".cv", t); P = palco(c, d => J && passo(d), x => J && desenha(x)); novo();
  const desce = e => { e.preventDefault(); if (P.pausado) { P.pausado = false; return; } if (J.fase === "pronto") { J.fase = "voando"; J.prox = 60; } if (J.fase !== "voando") return; seg = true; J.vy = Math.min(J.vy, -245); SOM.toca("sobe"); };
  const solta = () => seg = false;
  const tecla = e => { if (e.code === "Space" && !e.repeat && !$(".painel", t)) desce(e); }, tsolta = e => e.code === "Space" && solta();
  c.addEventListener("pointerdown", desce); addEventListener("pointerup", solta); addEventListener("pointercancel", solta); addEventListener("blur", solta); addEventListener("keydown", tecla); addEventListener("keyup", tsolta);
  limpa = () => { P.fim(); SOM.volumeMusica(.5); removeEventListener("pointerup", solta); removeEventListener("pointercancel", solta); removeEventListener("blur", solta); removeEventListener("keydown", tecla); removeEventListener("keyup", tsolta); };
}

/* Cidade nevada e chaminés desenhadas uma vez só, em bitmap */
function tela2(w, h, f) { const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; const x = c.getContext("2d"); x.scale(2, 2); f(x); return c; }
function cidade() {
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const ceu = tela2(200, 400, x => { const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, "#240c2c"); g.addColorStop(.45, "#53193f"); g.addColorStop(.78, "#a83f55"); g.addColorStop(.95, "#ee8a6b"); x.fillStyle = g; x.fillRect(0, 0, 200, 400); x.fillStyle = "#fff1dc"; for (let i = 0; i < 50; i++) { x.globalAlpha = .3 + R() * .5; x.beginPath(); x.arc(R() * 200, R() * 220, .3 + R() * .5, 0, 7); x.fill(); } });
  const casas = (W, H, cores, lmin, lmax, hmin, hmax, jan) => tela2(W, H, x => {
    let p = 0; while (p < W) {
      let w = lmin + R() * (lmax - lmin); if (W - p - w < lmin) w = W - p; const h = hmin + R() * (hmax - hmin), y = H - h, m = w / 2;
      x.fillStyle = cores[Math.floor(R() * cores.length)]; const tipo = R();
      if (tipo < .62) { x.beginPath(); x.moveTo(p, H); x.lineTo(p, y); x.lineTo(p + m, y - m * .75); x.lineTo(p + w, y); x.lineTo(p + w, H); x.fill(); x.strokeStyle = "#fbe6e4"; x.lineWidth = Math.max(4, w * .09); x.lineJoin = x.lineCap = "round"; x.beginPath(); x.moveTo(p + 3, y); x.lineTo(p + m, y - m * .75); x.lineTo(p + w - 3, y); x.stroke(); }
      else { x.fillRect(p, y, w, h); x.fillStyle = "#fbe6e4"; x.beginPath(); x.ellipse(p + m, y, m, 7, 0, 0, 7); x.fill(); if (tipo > .85) { x.fillStyle = "#7c2e50"; x.beginPath(); x.moveTo(p + m - 12, y - 4); x.lineTo(p + m, y - 60); x.lineTo(p + m + 12, y - 4); x.fill(); x.fillStyle = "#ffe7a8"; x.beginPath(); x.arc(p + m, y - 62, 5, 0, 7); x.fill(); } }
      for (let a = y + 14; a < H - 24; a += jan * 2.1) for (let b = p + jan * .8; b < p + w - jan * 1.3; b += jan * 1.8) if (R() < .6) { x.fillStyle = R() < .75 ? "#ffcf73" : "#ff9f6e"; x.globalAlpha = .55 + R() * .4; x.fillRect(b, a, jan, jan * 1.25); } x.globalAlpha = 1;
      p += w;
    }
  });
  return { ceu, longe: casas(620, 330, ["#7c2e50", "#8a3655", "#6d2749"], 38, 70, 110, 220, 7), perto: casas(760, 230, ["#4b1a3f", "#5a2146", "#3e1537"], 64, 120, 70, 140, 11) };
}
function chamine() {
  const corpo = tela2(74, 800, x => {
    x.fillStyle = "#8f3a40"; x.fillRect(0, 0, 74, 800); const c = ["#c05a50", "#b54f4b", "#cc6a58", "#aa4648"]; let s = 3;
    for (let y = 0, l = 0; y < 800; y += 16, l++) for (let k = l % 2 ? -15 : 0; k < 74; k += 30) { s = (s * 7 + 3) % 97; x.fillStyle = c[s % 4]; x.fillRect(k + 1, y + 1, 27.5, 13.5); }
    const g = x.createLinearGradient(0, 0, 74, 0); g.addColorStop(0, "rgba(255,225,190,.24)"); g.addColorStop(.35, "rgba(255,225,190,0)"); g.addColorStop(1, "rgba(50,10,45,.5)"); x.fillStyle = g; x.fillRect(0, 0, 74, 800);
  });
  const aba = x => { x.fillStyle = "#7d2f3b"; x.fillRect(0, 9, 92, 24); x.fillStyle = "#d9766a"; for (let k = 2; k < 92; k += 30) x.fillRect(k, 12, 27, 17); };
  const topo = tela2(92, 48, x => { aba(x); x.fillStyle = "#fff6f2"; x.beginPath(); x.moveTo(-2, 14); x.quadraticCurveTo(2, 0, 18, 3); x.quadraticCurveTo(46, -4, 74, 3); x.quadraticCurveTo(92, 0, 94, 14); x.quadraticCurveTo(84, 25, 74, 16); x.quadraticCurveTo(62, 30, 50, 17); x.quadraticCurveTo(38, 24, 28, 16); x.quadraticCurveTo(12, 28, -2, 14); x.fill(); });
  const topo2 = tela2(92, 48, x => { x.fillStyle = "#7d2f3b"; x.fillRect(0, 0, 92, 24); x.fillStyle = "#d9766a"; for (let k = 2; k < 92; k += 30) x.fillRect(k, 4, 27, 16); x.fillStyle = "#e9f3f7"; [[8, 12], [24, 20], [42, 10], [58, 18], [78, 13]].forEach(([k, h]) => { x.beginPath(); x.moveTo(k - 6, 23); x.lineTo(k + 6, 23); x.lineTo(k, 23 + h); x.fill(); }); });
  return { corpo, topo, topo2 };
}
