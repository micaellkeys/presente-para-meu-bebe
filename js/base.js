/* Estado salvo, navegação, neve e partículas */
const $ = (s, r = document) => r.querySelector(s);
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const espera = ms => new Promise(r => setTimeout(r, ms));
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const limita = (v, a, b) => Math.max(a, Math.min(b, v));
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* fase: quantas já foram vencidas (0 a 4) */
const CHAVE = "natal-presente-v1";
const ZERO = () => ({ fase: 0, quiz: 0, derrotas: [0, 0, 0, 0], checkpoint: 0, recorde: 0, mudo: false, aberto: false, raspou: false });
let S = ZERO();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) {}
if (S.checkpoint === true) S.checkpoint = 10; S.checkpoint = +S.checkpoint || 0;
const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };
// 0 = normal; sobe 1 nível a cada 3 derrotas; no nível 4 é impossível perder
const facil = i => Math.min(4, Math.floor(S.derrotas[i] / 3));

const app = $("#app"), tela = $("#tela");
let limpa = null, vez = 0; // vez: invalida animações de telas antigas
function mostra(html, { barra = true, jogo = false } = {}) {
  if (limpa) { limpa(); limpa = null; } arruma = null;
  vez++;
  $("#barra").hidden = !barra; app.classList.toggle("jogo", jogo); app.classList.remove("lendo");
  tela.innerHTML = ""; const n = el(html); tela.append(n); pintaSlots(); ajusta();
  return n;
}
function pintaSlots(novo = -1) {
  $("#slots").innerHTML = [...CONFIG.codigo].map((d, i) => `<span class="slot ${i < S.fase ? "tem" : ""} ${i === novo ? "novo" : ""}">${i < S.fase ? esc(d) : ""}</span>`).join("");
}
function pintaSom() { $("#btSom").innerHTML = ARTE.mudo(S.mudo); $("#btSom").setAttribute("aria-label", S.mudo ? "Ligar som" : "Desligar som"); $("#btSom").setAttribute("aria-pressed", S.mudo); }

/* Nada rola: se o conteúdo não couber na altura do aparelho, a tela inteira encolhe até caber */
function sobra(s, h) {
  const c = getComputedStyle(s); let a = 1e9, b = 0;
  for (const k of s.children) if (getComputedStyle(k).position !== "absolute") { a = Math.min(a, k.offsetTop); b = Math.max(b, k.offsetTop + k.offsetHeight); }
  return h - (b - a + parseFloat(c.paddingTop) + parseFloat(c.paddingBottom));
}
let arruma = null; // ajuste próprio da tela atual (memória e carta)
function ajusta() {
  const s = tela.firstElementChild, W = tela.clientWidth, H = tela.clientHeight; if (!s || !H) return;
  const c = $(".cartao", s); if (c) c.style.scale = Math.min(1, (H - 24) / c.offsetHeight);
  if (s.classList.contains("tj")) return;
  if (arruma) arruma(W, H);
  for (let k = 1; k > .2; k -= .02) { s.style.width = W / k + "px"; s.style.height = H / k + "px"; s.style.transform = k < 1 ? `scale(${k})` : ""; if (sobra(s, H / k) >= -1) break; }
}
// altura realmente visível, com a barra do navegador aberta ou fechada
const visor = window.visualViewport;
function altura() { if (visor && visor.scale < 1.01) app.style.height = Math.min(innerHeight, Math.round(visor.height)) + "px"; }
altura(); addEventListener("resize", altura, true); if (visor) visor.addEventListener("resize", () => dispatchEvent(new Event("resize")));
addEventListener("resize", ajusta); if (document.fonts) document.fonts.ready.then(ajusta);

/* Telas que entram por cima dos jogos */
function painel(pai, html, extra = "") { const p = el(`<div class="painel ${extra}"><div class="cartao">${html}</div></div>`); pai.append(p); ajusta(); return p; }

/* Neve de fundo */
(() => {
  const c = $("#neve"), x = c.getContext("2d"); let W, H, f = [], ult = 0;
  const mede = () => { const d = Math.min(2, devicePixelRatio || 1); W = app.clientWidth; H = app.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  mede(); addEventListener("resize", mede);
  for (let i = 0; i < 70; i++) f.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, v: 18 + Math.random() * 34, p: Math.random() * 7 });
  (function q(t) {
    requestAnimationFrame(q); const dt = Math.min(.05, (t - ult) / 1000 || 0); ult = t;
    if (app.classList.contains("jogo") || (calmo && t > 200)) return;
    x.clearRect(0, 0, W, H); x.fillStyle = "#fffaf3";
    for (const n of f) { n.y += n.v * dt / H; if (n.y > 1.02) { n.y = -.02; n.x = Math.random(); } x.globalAlpha = .35 + n.r / 5; x.beginPath(); x.arc(n.x * W + Math.sin(t / 1400 + n.p) * 14, n.y * H, n.r, 0, 7); x.fill(); }
  })(0);
})();

/* Corações e confete */
const FX = (() => {
  const c = $("#fx"), x = c.getContext("2d"); let W, H, p = [], ult = 0, ativo = false;
  const mede = () => { const d = Math.min(2, devicePixelRatio || 1); W = app.clientWidth; H = app.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  mede(); addEventListener("resize", mede);
  const cores = ["#ffcc66", "#ff5d78", "#7fd8c4", "#fff6ee", "#ffa35c"];
  function q(t) {
    const dt = Math.min(.04, (t - ult) / 1000 || .016); ult = t; x.clearRect(0, 0, W, H);
    p = p.filter(k => (k.t += dt) < k.d && k.y < H + 40);
    for (const k of p) {
      k.vy += k.g * dt; k.vx *= 1 - 1.4 * dt; if (!k.h) k.vy = Math.min(k.vy, 260); k.x += k.vx * dt; k.y += k.vy * dt; k.a += k.va * dt;
      x.save(); x.globalAlpha = Math.min(1, (k.d - k.t) * 2.5); x.translate(k.x, k.y); x.fillStyle = k.c;
      if (k.h) { const s = k.s * Math.min(1, k.t * 6) / 20; x.rotate(Math.sin(k.t * 3 + k.a) * .25); x.scale(s, s); x.beginPath(); x.moveTo(0, 16); x.bezierCurveTo(-24, 0, -16, -18, -7, -16); x.bezierCurveTo(-3, -15, 0, -11, 0, -8); x.bezierCurveTo(0, -11, 3, -15, 7, -16); x.bezierCurveTo(16, -18, 24, 0, 0, 16); x.fill(); }
      else { x.rotate(k.a); x.scale(1, Math.cos(k.t * 7 + k.va)); x.fillRect(-k.s / 2, -k.s / 3, k.s, k.s / 1.5); }
      x.restore();
    }
    if (p.length) requestAnimationFrame(q); else ativo = false;
  }
  const vai = () => { if (!ativo) { ativo = true; ult = performance.now(); requestAnimationFrame(q); } };
  const R = (a, b) => a + Math.random() * (b - a);
  return {
    coracoes(cx, cy, n = 12) { for (let i = 0; i < n; i++) p.push({ h: 1, x: cx + R(-14, 14), y: cy, vx: R(-120, 120), vy: R(-230, -90), g: -20, s: R(9, 20), t: 0, d: R(1, 1.9), c: sorteia(["#ff5d78", "#ff8fa0", "#ffd0c9", "#d8324a"]), a: R(0, 6), va: 0 }); vai(); },
    confete(n = 140, cy = H * .4) { for (let i = 0; i < n; i++) p.push({ x: W / 2 + R(-30, 30), y: cy, vx: R(-460, 460), vy: R(-760, -180), g: 620, s: R(7, 13), t: 0, d: R(2.4, 4.6), c: sorteia(cores), a: R(0, 6), va: R(-7, 7) }); vai(); },
    chuva(n = 60) { for (let i = 0; i < n; i++) p.push({ h: 1, x: R(0, W), y: H + R(0, 30), vx: R(-30, 30), vy: R(-420, -210), g: 0, s: R(10, 26), t: 0, d: R(1.8, 3.4), c: sorteia(["#ff5d78", "#ff8fa0", "#ffd0c9", "#d8324a"]), a: R(0, 6), va: 0 }); vai(); }
  };
})();
const centro = n => { const a = n.getBoundingClientRect(), b = app.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; };

/* SVG -> bitmap, para os jogos em canvas rodarem leves */
const sprite = svg => new Promise(ok => {
  const i = new Image(), w = +svg.match(/width="(\d+)"/)[1], h = +svg.match(/height="(\d+)"/)[1];
  i.onload = () => { const c = document.createElement("canvas"), k = 3; c.width = w * k; c.height = h * k; c.getContext("2d").drawImage(i, 0, 0, w * k, h * k); c.w = w; c.h = h; ok(c); };
  i.onerror = () => ok(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});
const foto = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

/* Laço de jogo com altura lógica fixa de 800 */
function palco(cv, passo, desenha) {
  const x = cv.getContext("2d"), P = { x, W: 370, H: 800, pausado: false, t: 0 }; let id, ult = 0, vivo = true, k = 1;
  const mede = () => { const d = Math.min(2.5, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; cv.width = w * d; cv.height = h * d; k = h * d / 800; P.W = w / h * 800; };
  const q = t => {
    if (!vivo) return; id = requestAnimationFrame(q); let dt = Math.min(.05, (t - ult) / 1000 || 0); ult = t;
    if (!P.pausado) { P.t += dt; const n = Math.ceil(dt / .0085) || 1; for (let i = 0; i < n; i++) passo(dt / n); }
    x.setTransform(k, 0, 0, k, 0, 0); desenha(x);
  };
  const some = () => { if (document.hidden) P.pausado = true; };
  mede(); addEventListener("resize", mede); document.addEventListener("visibilitychange", some); id = requestAnimationFrame(q);
  P.fim = () => { vivo = false; cancelAnimationFrame(id); removeEventListener("resize", mede); document.removeEventListener("visibilitychange", some); };
  P.logico = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.height * 800, (e.clientY - r.top) / r.height * 800]; };
  return P;
}
