/* /game: só o trenó, em modo infinito */
SOM.mudar(S.mudo); SOM.musica("fase4"); pintaSom();
$("#btSom").onclick = () => { S.mudo = !S.mudo; salva(); SOM.mudar(S.mudo); pintaSom(); SOM.toca("toque"); };
["pointerdown", "pointerup", "keydown"].forEach(e => addEventListener(e, () => SOM.liga(), { capture: true, passive: true }));
document.addEventListener("visibilitychange", () => SOM.dorme(document.hidden));
addEventListener("contextmenu", e => e.preventDefault()); document.addEventListener("gesturestart", e => e.preventDefault());
voo(true);
