function inicio() {
  SOM.volumeMusica(.5); SOM.musica("inicio");
  const novo = S.fase === 0 && S.quiz === 0, ap = esc(CONFIG.apelido);
  const t = mostra(`<section class="tela ini">${ARTE.varal()}<button class="ic som" aria-label="Som"></button>
    <div class="tit"><h1>${ap}</h1><p>${S.aberto ? "Você salvou o Natal! A carta é sua pra sempre." : novo ? "Seu Papai Noel aqui perdeu o seu presente. Só você pode recuperar." : "Ainda tô procurando o seu presente. Me ajuda!"}</p></div>
    <div class="palco">${ARTE.noel(S.aberto ? "feliz" : "triste")}<div class="rn">${ARTE.rena}</div></div>
    <div class="acoes"><button class="bt" id="vai">${S.aberto ? "Reler a carta" : novo ? "Começar" : "Continuar"}</button>
    ${S.fase ? `<div class="fases">${FASES.map((f, i) => `<button class="fs" ${i < S.fase ? "" : "disabled"} data-i="${i}" aria-label="Jogar de novo: ${f.nome}">${i + 1}</button>`).join("")}${S.raspou ? `<button class="fs vale" id="vv">${esc(CONFIG.vale.titulo)}</button>` : ""}</div><button class="lk" id="zera">Recomeçar do zero</button>` : ""}</div></section>`, { barra: false });
  const bs = $(".som", t); bs.innerHTML = ARTE.mudo(S.mudo); bs.onclick = () => { trocaSom(); bs.innerHTML = ARTE.mudo(S.mudo); };
  $("#vai", t).onclick = () => { SOM.toca("certo"); S.aberto ? carta() : S.fase >= 4 ? telaCodigo() : novo ? historia() : abreFase(S.fase); };
  if ($("#vv", t)) $("#vv", t).onclick = () => { SOM.toca("toque"); raspadinha(true); };
  t.querySelectorAll(".fs[data-i]").forEach(b => b.onclick = () => { SOM.toca("toque"); abreFase(+b.dataset.i); });
  const z = $("#zera", t); let certeza = false; if (z) z.onclick = () => { if (!certeza) { certeza = true; z.textContent = "Tem certeza? Toque de novo pra apagar tudo"; return; } const m = S.mudo; S = ZERO(); S.mudo = m; salva(); inicio(); };
}
function historia() {
  const falas = [`${CONFIG.apelido}, eu tinha UM presente muito especial pra te entregar…`, "…e ele caiu do trenó. Tá trancado numa caixa com um código de 4 números, e eu esqueci todos.", "Me ajuda? São 4 fases, e cada uma devolve uma foto nossa e um número do código."];
  const t = mostra(`<section class="tela intro"><div class="quem noelzao">${ARTE.noel()}</div><div class="fala"><p id="fl"></p></div><button class="bt" id="ok"></button></section>`); let i = 0;
  const vai = () => { const f = $("#fl", t); f.textContent = falas[i]; f.classList.remove("vai"); void f.offsetWidth; f.classList.add("vai"); $("#ok", t).textContent = ["Ram, cadê?", "E agora, mo?", "Deixa comigo!"][i]; ajusta(); }; vai();
  $("#ok", t).onclick = () => { SOM.toca("toque"); if (++i < falas.length) vai(); else abreFase(0); };
}
function trocaSom() { S.mudo = !S.mudo; salva(); SOM.mudar(S.mudo); pintaSom(); SOM.toca("toque"); }

SOM.mudar(S.mudo); pintaSom();
$("#cena").innerHTML = ARTE.cena();
$("#btSom").onclick = trocaSom; $("#btCasa").onclick = () => { SOM.toca("toque"); inicio(); };
["pointerdown", "pointerup", "keydown"].forEach(e => addEventListener(e, () => SOM.liga(), { capture: true, passive: true }));
document.addEventListener("visibilitychange", () => SOM.dorme(document.hidden));
addEventListener("contextmenu", e => e.preventDefault()); document.addEventListener("gesturestart", e => e.preventDefault());
[...CONFIG.premios.map(p => p.foto), ...CONFIG.fotosMemoria, ...CONFIG.fotosVoo].forEach(foto);
inicio();
