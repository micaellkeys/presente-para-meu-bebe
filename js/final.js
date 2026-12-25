/* ---------- FINAL: código, caixa e carta ---------- */
function telaCodigo() {
  SOM.volumeMusica(.5); SOM.musica("final");
  const N = CONFIG.codigo.length, t = mostra(`<section class="tela cod"><h1>O presente está aqui!</h1><p class="sub">Digite o código que você juntou lá em cima.</p><div class="cx">${ARTE.caixa}</div><div class="visor" aria-live="polite"></div><p class="zoa" role="status"></p><div class="teclas">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(k => k === "" ? "<span></span>" : `<button class="tc" ${k === "⌫" ? 'aria-label="Apagar"' : ""}>${k}</button>`).join("")}</div></section>`);
  let d = "", trava = false; const vis = $(".visor", t);
  const pinta = () => vis.innerHTML = Array.from({ length: N }, (_, i) => `<span class="${d[i] ? "tem" : ""}">${d[i] || ""}</span>`).join("");
  pinta(); ajusta();
  async function tecla(k) {
    if (trava) return; if (k === "⌫") d = d.slice(0, -1); else if (d.length < N) d += k; SOM.toca("toque"); pinta();
    if (d.length < N) return; trava = true; const v = vez; await espera(260); if (v !== vez) return;
    if (d === CONFIG.codigo) { S.aberto = true; salva(); abreCaixa(t); }
    else { SOM.toca("errado"); vis.classList.add("treme"); $(".zoa", t).textContent = "Quase! A ordem é a mesma lá de cima 👆"; await espera(520); vis.classList.remove("treme"); d = ""; pinta(); trava = false; }
  }
  t.querySelectorAll(".tc").forEach(b => b.onclick = () => tecla(b.textContent));
  const kd = e => { if (/^\d$/.test(e.key)) tecla(e.key); else if (e.key === "Backspace") tecla("⌫"); }; addEventListener("keydown", kd); limpa = () => removeEventListener("keydown", kd);
}
async function abreCaixa(t) {
  const v = vez; t.classList.add("abrindo"); SOM.toca("sinos"); await espera(1100); if (v !== vez) return;
  $(".caixa", t).classList.add("aberta"); SOM.toca("abre"); FX.confete(200, app.clientHeight * .42);
  await espera(700); if (v !== vez) return; FX.confete(120, app.clientHeight * .42); await espera(1300); if (v === vez) carta();
}
async function carta() {
  SOM.volumeMusica(.42); SOM.musica("final");
  const t = mostra(`<section class="tela carta"><div class="papel"><div class="txt"></div><div class="fimc"></div></div></section>`), v = vez; app.classList.add("lendo");
  const txt = $(".txt", t), fim = $(".fimc", t), papel = $(".papel", t);
  let rapido = false; papel.addEventListener("click", () => rapido = true);
  // A maior letra que cabe sem rolar, já contando o botão do fim da página
  arruma = (W, H) => { t.style.transform = ""; t.style.width = W + "px"; t.style.height = H + "px"; for (let f = 31; f >= 15; f -= .5) { txt.style.fontSize = f + "px"; if (sobra(t, H) >= 0) break; } };
  const letras = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(s)].map(k => k.segment) : Array.from(s);
  async function pagina(s, bloco) {
    rapido = false; txt.innerHTML = ""; fim.innerHTML = ""; const a = el("<span></span>"), b = el('<span class="oculto" aria-hidden="true"></span>'); txt.append(a, b); b.textContent = s; bloco.classList.add("espera"); fim.append(bloco); ajusta();
    papel.classList.remove("vira"); void papel.offsetWidth; papel.classList.add("vira"); await espera(700);
    const L = letras(s); let i = 0, ult = performance.now(), saldo = 0;
    await new Promise(ok => (function q(n) {
      if (v !== vez) return ok(); saldo += Math.min(100, n - ult); ult = n; let mudou = false;
      while (saldo > 0 && i < L.length) { const c = L[i++]; mudou = true; saldo -= rapido ? 7 : c === "\n" ? 260 : /[.!?,]/.test(c) ? 120 : 42; if (i % 3 === 0 && c.trim()) SOM.toca("letra"); }
      if (mudou) { a.textContent = L.slice(0, i).join(""); b.textContent = L.slice(i).join(""); }
      if (i < L.length) requestAnimationFrame(q); else ok();
    })(ult));
    if (v === vez) { bloco.classList.remove("espera"); bloco.classList.add("surge"); }
  }
  const am = el('<button class="bt" id="amem">AMÉM 🙏</button>'), disse = new Promise(ok => am.onclick = e => { e.stopPropagation(); am.onclick = null; FX.coracoes(...centro(am), 26); FX.chuva(60); SOM.toca("vitoria"); ok(); });
  await pagina(CONFIG.carta[0], am); if (v !== vez) return;
  await disse; await espera(1100); if (v !== vez) return;
  const r = el(`<div class="resg">${ARTE.casal}<button class="bt" id="resgatar">Resgatar presente</button></div>`); $("button", r).onclick = e => { e.stopPropagation(); SOM.toca("toque"); raspadinha(); };
  await pagina(CONFIG.carta[1].trimStart(), r); if (v !== vez) return;
  FX.chuva(50); SOM.toca("sinos");
}

/* ---------- RASPADINHA ---------- */
function raspadinha(pronta = false) {
  SOM.volumeMusica(.4); SOM.musica("final");
  const V = CONFIG.vale, t = mostra(`<section class="tela rasp"><h1>${pronta ? "Seu presente" : "Raspe com o dedo!"}</h1>
    <div class="bilhete"><div class="premiado"><p class="vt">${esc(V.titulo)}</p>${ARTE.casal}<p class="vx">${esc(V.texto)}</p><p class="va">${esc(V.assinatura)}</p></div><canvas width="640" height="760" aria-label="Raspadinha: passe o dedo para revelar"></canvas></div>
    <p class="recado">${pronta ? esc(V.recado) : "Tem um presente escondido aqui"}</p><button class="bt" id="volta">Voltar ao início</button></section>`);
  app.classList.add("lendo"); ajusta();
  const c = $("canvas", t), x = c.getContext("2d"), bv = $("#volta", t), v = vez; bv.onclick = () => { SOM.toca("toque"); inicio(); };
  if (pronta) { c.remove(); return; }
  bv.classList.add("espera");
  // película dourada
  const g = x.createLinearGradient(0, 0, 640, 760); g.addColorStop(0, "#f6bd55"); g.addColorStop(.45, "#ffe3a0"); g.addColorStop(.6, "#ffd27a"); g.addColorStop(1, "#e9a23c"); x.fillStyle = g; x.fillRect(0, 0, 640, 760);
  x.fillStyle = "#d98f2f"; x.globalAlpha = .38; for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { x.save(); x.translate(j * 106 + (i % 2) * 53, i * 95); for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.fillRect(-2.5, 0, 5, 24); x.fillRect(-9, 14, 18, 4); } x.restore(); } x.globalAlpha = 1;
  x.fillStyle = "#a81e38"; x.beginPath(); x.arc(320, 380, 165, 0, 7); x.fill(); x.strokeStyle = "#fff6ee"; x.lineWidth = 7; x.setLineDash([16, 12]); x.beginPath(); x.arc(320, 380, 147, 0, 7); x.stroke(); x.setLineDash([]);
  x.fillStyle = "#fff6ee"; x.textAlign = "center"; x.font = "800 74px Grandstander, sans-serif"; x.fillText("Raspe", 320, 382); x.fillText("aqui", 320, 452);
  x.globalCompositeOperation = "destination-out"; x.lineCap = x.lineJoin = "round"; x.lineWidth = 84;
  const NX = 16, NY = 19, feito = new Set(); let ant = null, fim = false, som = 0;
  const marca = (a, b) => { for (let i = Math.floor((a - 42) / 40); i <= (a + 42) / 40; i++) for (let j = Math.floor((b - 42) / 40); j <= (b + 42) / 40; j++) if (i >= 0 && j >= 0 && i < NX && j < NY && Math.hypot(i * 40 + 20 - a, j * 40 + 20 - b) < 44) feito.add(j * NX + i); };
  const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 640, (e.clientY - r.top) / r.height * 760]; };
  const raspa = e => {
    if (!ant || fim) return; const p = pt(e), d = Math.hypot(p[0] - ant[0], p[1] - ant[1]);
    x.beginPath(); x.moveTo(...ant); x.lineTo(p[0] + .1, p[1]); x.stroke(); for (let i = 0; i <= d; i += 20) marca(ant[0] + (p[0] - ant[0]) * i / (d || 1), ant[1] + (p[1] - ant[1]) * i / (d || 1)); marca(...p); ant = p;
    if (Date.now() - som > 70) { som = Date.now(); SOM.toca("raspa"); }
    if (feito.size > NX * NY * .55) ganhou();
  };
  c.addEventListener("pointerdown", e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (_) {} ant = pt(e); raspa(e); }); c.addEventListener("pointermove", raspa); ["pointerup", "pointercancel"].forEach(n => c.addEventListener(n, () => ant = null));
  function ganhou() {
    fim = true; S.raspou = true; salva(); c.classList.add("some"); SOM.toca("abre"); if (navigator.vibrate) navigator.vibrate([50, 40, 120]); FX.confete(200); FX.chuva(40);
    $("h1", t).textContent = "Você ganhou!"; $(".recado", t).textContent = V.recado; bv.classList.remove("espera"); bv.classList.add("surge"); ajusta(); setTimeout(() => { if (v === vez) { c.remove(); FX.confete(100); } }, 800);
  }
}
