const FASES = [
  { nome: "Quiz do casal", quem: () => ARTE.rena, texto: "Minha árvore apagou! Cada resposta certa acende uma fileira de luzes.", dica: "5 perguntas sobre nós dois", abre: quiz },
  { nome: "Chuva de presentes", quem: () => ARTE.presente(), texto: `Meu trenó virou e os presentes estão caindo do céu! Arraste o saco com o dedo e pegue ${CONFIG.metaPresentes}.`, dica: "Cuidado: 3 carvões e já era", abre: presentes },
  { nome: "Memória de nós dois", quem: () => ARTE.casal, texto: "Misturei as nossas fotos todas! Vire as cartas e junte os pares.", dica: "", abre: memoria },
  { nome: "Pilote o trenó", quem: () => ARTE.treno, texto: `Desafio final! Toque ou segure para subir, solte para descer. Desvie das chaminés e faça ${CONFIG.metaTreno} pontos.`, dica: "Cada coração vale 1 ponto extra", abre: () => voo() }
];

function abreFase(i) {
  SOM.volumeMusica(.5); SOM.musica("fase" + (i + 1));
  const f = FASES[i], t = mostra(`<section class="tela intro"><div class="quem">${f.quem()}</div><div class="fala"><p class="num">Fase ${i + 1} de 4</p><h1>${f.nome}</h1><p>${f.texto}</p>${f.dica ? `<p class="dica">${f.dica}</p>` : ""}</div><button class="bt" id="bora">Bora!</button></section>`);
  $("#bora", t).onclick = () => { SOM.toca("toque"); f.abre(); };
}
async function perdeu(i) { S.derrotas[i]++; salva(); }

function venceu(i) {
  const nova = S.fase === i; if (nova) S.fase = i + 1; salva();
  const p = CONFIG.premios[i], d = CONFIG.codigo[i];
  SOM.volumeMusica(.5); SOM.toca("vitoria");
  const t = mostra(`<section class="tela premio"><h1>${["Árvore acesa!", "Saco cheio!", "Memória perfeita!", "Pouso perfeito!"][i]}</h1>
    <figure class="polaroid"><img src="${esc(p.foto)}" alt="Foto de nós dois"><figcaption>${esc(p.legenda)}</figcaption></figure>
    <div class="digito"><span class="bola">${esc(d)}</span><p>${["Primeiro", "Segundo", "Terceiro", "Último"][i]} dígito<br>do código do presente</p></div>
    <button class="bt" id="prox">${i < 3 ? "Próxima fase" : "Abrir o presente"}</button></section>`);
  pintaSlots(i); FX.confete(90);
  $("#prox", t).onclick = () => { SOM.toca("toque"); i < 3 ? abreFase(i + 1) : telaCodigo(); };
}

/* ---------- FASE 1 ---------- */
function quiz() {
  let q = S.fase === 0 ? Math.min(S.quiz, CONFIG.perguntas.length - 1) : 0;
  const t = mostra(`<section class="tela quiz"><div class="topo">${ARTE.arvore()}</div><div class="caixaq"></div></section>`), cx = $(".caixaq", t);
  const luzes = n => t.querySelectorAll(".fila").forEach((f, i) => f.classList.toggle("on", i < n));
  luzes(q);
  function pergunta() {
    const P = CONFIG.perguntas[q];
    cx.innerHTML = `<p class="num">Pergunta ${q + 1} de ${CONFIG.perguntas.length}</p><h2>${esc(P.pergunta)}</h2><div class="ops">${embaralha(P.opcoes).map(o => `<button class="op">${esc(o)}</button>`).join("")}</div><p class="zoa" role="status"></p>`; ajusta();
    let ok = false;
    cx.querySelectorAll(".op").forEach(b => b.onclick = async () => {
      if (ok) return;
      if (b.textContent !== P.certa) { b.disabled = true; b.classList.add("nao"); const z = $(".zoa", cx); z.textContent = P.zoeira; z.classList.remove("vai"); void z.offsetWidth; z.classList.add("vai"); SOM.toca("errado"); return; }
      ok = true; b.classList.add("sim"); cx.querySelectorAll(".op").forEach(o => { if (o !== b) o.disabled = true; });
      $(".zoa", cx).textContent = ""; SOM.toca("certo"); q++; if (S.fase === 0) { S.quiz = q; salva(); } luzes(q); FX.coracoes(...centro(b), 8);
      const v = vez, fim = q >= CONFIG.perguntas.length;
      if (fim) { t.querySelector(".arvore").classList.add("cheia"); SOM.toca("sinos"); }
      await espera(fim ? 2200 : 1150); if (v !== vez) return;
      fim ? venceu(0) : pergunta();
    });
  }
  pergunta();
}

/* ---------- FASE 2 ---------- */
async function presentes() {
  const META = CONFIG.metaPresentes, t = mostra(`<section class="tela tj"><canvas class="cv"></canvas><div class="hud"><span class="conta"><b id="pg">0</b>/${META}</span><span id="vd"></span></div></section>`, { jogo: true });
  const v = vez, img = await Promise.all([sprite(ARTE.presente()), sprite(ARTE.presente("#2f7a5a", "#ffe1a0", "#21604a")), sprite(ARTE.presente("#f08a5a", "#fff6ee", "#d56d43")), sprite(ARTE.carvao), sprite(ARTE.saco), fundo(ARTE.cena())]);
  if (v !== vez) return;
  const [g1, g2, g3, cv, sc, bg] = img; let J; SOM.volumeMusica(.25);
  const neve = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random() * 800, r: 1 + Math.random() * 2.4 }));
  const hud = () => { $("#pg", t).textContent = J.n; $("#vd", t).innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i < J.vidas ? "" : "foi"}">${ARTE.coracao()}</i>`).join(""); };
  function novo() { const e = facil(1); J = { on: true, e, n: 0, vidas: 3, x: P.W / 2, alvo: P.W / 2, itens: [], prox: .5, bate: 0, treme: 0, pops: [], seg: 0 }; hud(); }
  function passo(dt) {
    J.bate = Math.max(0, J.bate - dt * 4); J.treme = Math.max(0, J.treme - dt * 3);
    for (const s of neve) { s.y += (30 + s.r * 16) * dt; if (s.y > 805) s.y = -5; }
    J.pops = J.pops.filter(p => (p.t += dt) < .8);
    if (!J.on) return;
    const larg = 47 + J.e * 10; J.x += (limita(J.alvo, 50, P.W - 50) - J.x) * Math.min(1, dt * 22);
    J.prox -= dt;
    if (J.prox <= 0) {
      const p = Math.max(0, .44 - J.e * .11), ruim = J.seg < 3 && Math.random() < p; J.seg = ruim ? J.seg + 1 : 0;
      const mira = ruim && Math.random() < .45; // parte dos carvões cai perto do saco
      J.itens.push({ x: mira ? limita(J.x + (Math.random() - .5) * 150, 36, P.W - 36) : 36 + Math.random() * (P.W - 72), y: -40, ruim, im: ruim ? cv : sorteia([g1, g2, g3]), a: Math.random() * 6, va: (Math.random() - .5) * 3, v: (300 + J.n * 10) * (1 - J.e * .1) * (.92 + Math.random() * .16) });
      J.prox = Math.max(.36, .74 - J.n * .014) + J.e * .05;
    }
    const by = 694;
    J.itens = J.itens.filter(o => {
      const ant = o.y; o.y += o.v * dt; o.a += o.va * dt;
      if (ant < by && o.y >= by - 0 && Math.abs(o.x - J.x) < (o.ruim ? 42 : larg + 5)) {
        J.bate = 1;
        if (o.ruim) { J.vidas--; J.treme = 1; SOM.toca("carvao"); J.pops.push({ x: o.x, y: by - 30, s: "Carvão!", t: 0, c: "#ffd9c9" }); if (navigator.vibrate) navigator.vibrate(80); hud(); if (J.vidas <= 0) derrota(); }
        else { J.n++; SOM.toca("pega"); J.pops.push({ x: o.x, y: by - 30, s: "+1", t: 0, c: "#ffdf94" }); hud(); if (J.n >= META) { J.on = false; const q = vez; FX.confete(60); setTimeout(() => q === vez && venceu(1), 700); } }
        return false;
      }
      return o.y < 850;
    });
  }
  function desenha(x) {
    x.save(); if (J.treme && !calmo) x.translate(Math.sin(P.t * 90) * 8 * J.treme, 0);
    const bw = 800 * 480 / 900; x.fillStyle = "#53193f"; x.fillRect(-20, 0, P.W + 40, 800); const k = Math.max(P.W / bw, 1); x.drawImage(bg, P.W / 2 - bw * k / 2, 800 - 800 * k, bw * k, 800 * k);
    x.fillStyle = "#fffaf3"; x.globalAlpha = .7; for (const s of neve) { x.beginPath(); x.arc(s.x * P.W, s.y, s.r, 0, 7); x.fill(); } x.globalAlpha = 1;
    for (const o of J.itens) { x.save(); x.translate(o.x, o.y); x.rotate(Math.sin(o.a) * .35); x.drawImage(o.im, -31, -31, 62, 62); x.restore(); }
    const w = 104 + J.e * 20, h = w * 110 / 130; x.save(); x.translate(J.x, 676 + h); x.scale(1 + J.bate * .1, 1 - J.bate * .1); x.rotate(limita((J.alvo - J.x) * .002, -.2, .2)); x.drawImage(sc, -w / 2, -h, w, h); x.restore();
    x.textAlign = "center"; x.font = "800 26px Grandstander, sans-serif"; for (const p of J.pops) { x.globalAlpha = 1 - p.t / .8; x.fillStyle = p.c; x.strokeStyle = "#3a1734"; x.lineWidth = 6; x.lineJoin = "round"; x.strokeText(p.s, limita(p.x, 50, P.W - 50), p.y - p.t * 60); x.fillText(p.s, limita(p.x, 50, P.W - 50), p.y - p.t * 60); } x.globalAlpha = 1;
    if (P.pausado) pausa(x, P);
    x.restore();
  }
  async function derrota() {
    J.on = false; await perdeu(1); const q = vez; await espera(450); if (q !== vez) return;
    const p = painel(t, `<div class="quem">${ARTE.noel()}</div><h2>${esc(sorteia(CONFIG.frasesCarvao))}</h2><p>${J.n} de ${META} presentes${facil(1) > J.e ? ". Deixei um pouquinho mais fácil pra você!" : ""}</p><button class="bt">Tentar de novo</button>`);
    $(".bt", p).onclick = () => { SOM.toca("toque"); p.remove(); novo(); };
  }
  const c = $(".cv", t), P = palco(c, d => J && passo(d), x => J && desenha(x)); limpa = () => { P.fim(); SOM.volumeMusica(.5); };
  novo();
  const move = e => { if (P.pausado) { if (e.type === "pointerdown") P.pausado = false; return; } J.alvo = P.logico(e)[0]; };
  c.addEventListener("pointerdown", e => { try { c.setPointerCapture(e.pointerId); } catch (_) {} move(e); }); c.addEventListener("pointermove", e => (e.pointerType !== "mouse" || e.buttons) && move(e));
}
function pausa(x, P) { x.fillStyle = "rgba(43,15,46,.72)"; x.fillRect(0, 0, P.W, 800); x.fillStyle = "#fff6ee"; x.textAlign = "center"; x.font = "800 34px Grandstander, sans-serif"; x.fillText("Pausado", P.W / 2, 380); x.font = "500 20px Figtree, sans-serif"; x.fillText("Toque para continuar", P.W / 2, 416); }
const fundo = svg => new Promise(ok => { const i = new Image(); i.onload = () => { const c = document.createElement("canvas"); c.width = 960; c.height = 1800; c.getContext("2d").drawImage(i, 0, 0, 960, 1800); ok(c); }; i.onerror = () => ok(document.createElement("canvas")); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg width="960" height="1800" ')); });

/* ---------- FASE 3 ---------- */
async function memoria() {
  const t = mostra(`<section class="tela mem"><h2 id="ms">Memorize!</h2><div class="grade"></div><p class="dica">Pares: <b id="pr">0</b> de <span id="tt">9</span></p></section>`), g = $(".grade", t), v = vez;
  const ok = (await Promise.all(CONFIG.fotosMemoria.map(async s => (await foto(s)) && s))).filter(Boolean); if (v !== vez) return;
  const faces = ok.map(s => `<img src="${esc(s)}" alt="Foto de nós dois" draggable="false">`); Object.values(ARTE.icones).forEach(i => faces.length < 6 && faces.push(`<div class="icone">${i}</div>`));
  const N = faces.length, total = N * 2; $("#tt", t).textContent = N;
  // Escolhe quantas colunas deixam as cartas maiores nesta tela
  let cols = 3;
  arruma = (W, H) => {
    let m = 0; const w = Math.min(W - 32, 420), h = H - 64 - 16 - 35 - 38 - 28;
    for (let c = 3; c <= 9; c++) { const l = Math.ceil(total / c), k = Math.min((w - 8 * (c - 1)) / c, (h - 8 * (l - 1)) / l); if (k > m) { m = k; cols = c; } }
    m = Math.max(28, Math.floor(m)); g.style.setProperty("--c", m + "px"); g.style.width = m * cols + 8 * (cols - 1) + 1 + "px";
  };
  ajusta();
  // Sorteia até nenhum par ficar perto do outro
  const perto = o => { const p = {}; let m = 99; o.forEach((id, i) => { const x = i % cols, y = Math.floor(i / cols); if (p[id]) m = Math.min(m, Math.hypot(x - p[id][0], y - p[id][1])); else p[id] = [x, y]; }); return m; };
  let ordem, melhor = -1;
  for (let i = 0; i < 3000 && melhor < 2.2; i++) { const o = embaralha([...faces.keys(), ...faces.keys()]), d = perto(o); if (d > melhor) { melhor = d; ordem = o; } }
  const cartas = ordem.map((id, i) => {
    const b = el(`<button class="carta" aria-label="Carta ${i + 1}"><span class="lados"><span class="verso">${ARTE.icones.estrela}</span><span class="frente">${faces[id]}</span></span></button>`);
    g.append(b); return { id, b, feita: false };
  });
  ajusta();
  let sel = [], trava = true, pares = 0; const msg = s => $("#ms", t).textContent = s, vira = (c, s) => c.b.classList.toggle("aberta", s);
  cartas.forEach(c => c.b.onclick = async () => {
    if (trava || c.feita || sel.includes(c)) return;
    vira(c, true); SOM.toca("vira"); sel.push(c); if (sel.length < 2) return;
    trava = true; const [a, b] = sel; sel = [];
    if (a.id === b.id) {
      a.feita = b.feita = true; pares++; $("#pr", t).textContent = pares; await espera(380); if (v !== vez) return;
      [a, b].forEach(k => { k.b.classList.add("feita"); FX.coracoes(...centro(k.b), 9); }); SOM.toca("par"); msg(sorteia(["Isso!", "Que memória!", "Acertou!", "Lindos demais!"])); trava = false;
      if (pares === N) { trava = true; await espera(1300); if (v === vez) venceu(2); }
    } else { await espera(800); if (v !== vez) return; vira(a, false); vira(b, false); await espera(200); trava = false; }
  });
  // As fotos aparecem uma única vez, só aqui no começo
  await espera(500); if (v !== vez) return; cartas.forEach(c => vira(c, true)); await espera(1900); if (v !== vez) return;
  cartas.forEach(c => vira(c, false)); await espera(400); trava = false; if (v === vez) msg("Ache os pares");
}
