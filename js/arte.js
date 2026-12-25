/* Personagens e objetos originais em SVG */
const ARTE = (() => {
  const X = 'xmlns="http://www.w3.org/2000/svg"';

  // Rostinhos: ela (cabelo escuro na altura do ombro) e ele (cachinhos), os dois de óculos redondos
  const oculos = (x1, x2, y, r) => `<g fill="#fff" fill-opacity=".22" stroke="#3a2230" stroke-width="2.2"><circle cx="${x1}" cy="${y}" r="${r}"/><circle cx="${x2}" cy="${y}" r="${r}"/><path d="M${x1 + r} ${y - 1}q${(x2 - x1) / 2 - r} -4 ${x2 - x1 - 2 * r} 0" fill="none"/></g>`;
  const olhos = (x1, x2, y) => `<g class="pisca" fill="#2a1620"><ellipse cx="${x1}" cy="${y}" rx="2.7" ry="3.5"/><ellipse cx="${x2}" cy="${y}" rx="2.7" ry="3.5"/></g>`;
  const gorro = `<path d="M22 37C22 12 42 5 58 9c18 3 22 14 21 28z" fill="#d8324a"/><path d="M58 9c14-6 27 2 29 14-8-6-14-5-19-2z" fill="#b8213c"/><circle cx="87" cy="25" r="7" fill="#fff6ee"/><rect x="17" y="31" width="67" height="13" rx="6.5" fill="#fff6ee"/>`;
  const ela = () => `<path d="M17 46C14 74 12 92 20 100c14 5 47 5 61 0 8-8 5-28 2-54C80 20 20 20 17 46z" fill="#1e1420"/>
    <ellipse cx="50" cy="61" rx="27" ry="27" fill="#f3c4a3"/><path d="M23 58c2-15 12-22 27-23 15 1 25 8 27 23-9-3-20-9-27-18-7 9-18 15-27 18z" fill="#1e1420"/>
    <circle cx="32" cy="72" r="5" fill="#ee8f86" opacity=".6"/><circle cx="68" cy="72" r="5" fill="#ee8f86" opacity=".6"/>
    ${olhos(39, 61, 62)}${oculos(39, 61, 62, 9.5)}<path d="M42 75q8 9 16 0z" fill="#c22f49"/>${gorro}`;
  const ele = () => `<ellipse cx="50" cy="61" rx="27" ry="28" fill="#dca681"/><g fill="#231513"><circle cx="25" cy="46" r="10"/><circle cx="33" cy="36" r="12"/><circle cx="48" cy="31" r="14"/><circle cx="64" cy="35" r="12"/><circle cx="75" cy="46" r="10"/><circle cx="41" cy="43" r="8"/><circle cx="57" cy="42" r="8"/></g>
    ${olhos(39, 61, 62)}${oculos(39, 61, 62, 9.5)}<path d="M41 75q9 8 18 0" fill="none" stroke="#7c2f2f" stroke-width="3" stroke-linecap="round"/>`;

  const noel = (humor = "triste") => {
    const t = humor === "triste";
    return `<svg ${X} viewBox="0 0 260 290" class="noel ${humor}">
    <ellipse cx="130" cy="280" rx="92" ry="9" fill="#1d0a26" opacity=".25"/>
    <path d="M84 246h40v30H76c-6 0-6-12 8-14zM136 246h40v16c14 2 14 14 8 14h-48z" fill="#2c1a2b"/>
    <path d="M58 250C44 176 74 128 130 128s86 48 72 122c-30 14-114 14-144 0z" fill="#d8324a"/>
    <path d="M176 141c24 20 34 60 26 109-10 5-24 8-38 9 20-34 22-80 12-118z" fill="#b8213c"/>
    <path d="M119 134h22v126h-22z" fill="#fff6ee"/>
    <path d="M54 216c40 13 112 13 152 0l-1 21c-40 13-110 13-150 0z" fill="#2c1a2b"/><rect x="112" y="217" width="36" height="29" rx="6" fill="#ffcc66"/><rect x="121" y="225" width="18" height="13" rx="2" fill="#2c1a2b"/>
    ${t ? `<g><path d="M66 160c-30 6-44 34-40 60l24 2c0-18 8-30 26-36z" fill="#d8324a"/><path d="M22 214h32v14H22z" fill="#fff6ee"/><circle cx="38" cy="237" r="13" fill="#2f7a5a"/>
      <path d="M30 244c-12 2-20 16-16 34h48c4-18-4-32-16-34z" fill="#a9744f"/><path d="M28 246h20" stroke="#ffcc66" stroke-width="4" stroke-linecap="round"/></g>
      <g class="coca"><path d="M190 162c30-2 46-26 38-62l-24 4c4 20-4 30-24 32z" fill="#d8324a"/><path d="M200 96l32-6 3 14-32 6z" fill="#fff6ee"/><circle cx="213" cy="84" r="13" fill="#2f7a5a"/></g>`
      : `<g class="aceno"><path d="M66 162C38 152 24 126 30 98l24 4c-2 18 8 28 26 34z" fill="#d8324a"/><path d="M26 96l3-14 31 6-3 14z" fill="#fff6ee"/><circle cx="46" cy="74" r="14" fill="#2f7a5a"/></g><g class="aceno b"><path d="M194 162c28-10 42-36 36-64l-24 4c2 18-8 28-26 34z" fill="#d8324a"/><path d="M234 96l-3-14-31 6 3 14z" fill="#fff6ee"/><circle cx="214" cy="74" r="14" fill="#2f7a5a"/></g>`}
    <g class="cabeca"><ellipse cx="130" cy="98" rx="48" ry="46" fill="#f6c9a8"/>
    <path d="M80 92c-8 50 14 92 50 94 36-2 58-44 50-94-6 16-14 22-22 24-16-8-40-8-56 0-8-2-16-8-22-24z" fill="#fff6ee"/>
    <path d="M100 150c6 14 14 22 30 26M160 146c-4 10-8 16-14 20" stroke="#ead9d2" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="${t ? "M120 136q10 -9 20 0" : "M114 128q16 20 32 0z"}" fill="${t ? "none" : "#a02038"}" stroke="#a02038" stroke-width="4" stroke-linecap="round"/>
    <path d="M130 116c-10-6-32-4-38 12 14 4 28 4 38-4 10 8 24 8 38 4-6-16-28-18-38-12z" fill="#fff"/>
    <ellipse cx="130" cy="108" rx="10" ry="8" fill="#ec8c7a"/><circle cx="96" cy="108" r="8" fill="#ee8f86" opacity=".55"/><circle cx="164" cy="108" r="8" fill="#ee8f86" opacity=".55"/>
    <g class="pisca" fill="#2a1620"><ellipse cx="111" cy="92" rx="4.6" ry="6"/><ellipse cx="149" cy="92" rx="4.6" ry="6"/><circle cx="113" cy="90" r="1.6" fill="#fff"/><circle cx="151" cy="90" r="1.6" fill="#fff"/></g>
    
    <g fill="none" stroke="#3a2230" stroke-width="3.4"><circle cx="111" cy="93" r="15" fill="#fff" fill-opacity=".2"/><circle cx="149" cy="93" r="15" fill="#fff" fill-opacity=".2"/><path d="M126 91q4-4 8 0"/></g><g fill="#231513"><circle cx="84" cy="84" r="9"/><circle cx="96" cy="80" r="8"/><circle cx="110" cy="79" r="7"/><circle cx="150" cy="79" r="7"/><circle cx="164" cy="80" r="8"/><circle cx="176" cy="84" r="9"/></g><path d="M80 72C84 26 126 6 160 18c26 8 40 30 42 56-14-12-22-12-28-8z" fill="#d8324a"/><path d="M160 18c26 8 40 30 42 56-14-12-22-12-28-8 0-16-4-34-14-48z" fill="#b8213c"/>
    <g class="pompom"><circle cx="203" cy="80" r="13" fill="#fff6ee"/></g>
    <rect x="72" y="58" width="116" height="22" rx="11" fill="#fff6ee"/></g></svg>`;
  };

  const rena = `<svg ${X} viewBox="0 0 120 176" class="rena"><path d="M30 174c-6-40 4-70 30-70s36 30 30 70z" fill="#a9744f"/><path d="M46 174c-3-26 2-44 14-44s17 18 14 44z" fill="#ebc8a4"/><path d="M30 116c16 12 44 12 60 0l3 13c-18 13-48 13-66 0z" fill="#2f7a5a"/><path d="M76 124l12 28-13 3-9-28z" fill="#378a69"/><path d="M28 168h26v8H28zM66 168h26v8H66z" fill="#4d2a2c"/><g stroke="#8a5a3c" stroke-width="7" fill="none" stroke-linecap="round"><path d="M42 40C34 26 24 24 18 10M31 26c-6 0-11-1-16-4M78 40c8-14 18-16 24-30M89 26c6 0 11-1 16-4"/></g><path d="M22 52c-14-6-18 4-16 12 8 6 16 4 22-2zM98 52c14-6 18 4 16 12-8 6-16 4-22-2z" fill="#a9744f"/><path d="M60 32c26 0 36 20 34 44-2 26-14 44-34 44S28 102 26 76c-2-24 8-44 34-44z" fill="#c08a60"/><ellipse cx="60" cy="96" rx="25" ry="23" fill="#ebc8a4"/><g class="pisca" fill="#2a1620"><ellipse cx="44" cy="66" rx="4.5" ry="6"/><ellipse cx="76" cy="66" rx="4.5" ry="6"/></g><ellipse class="nariz" cx="60" cy="86" rx="12" ry="9.5" fill="#e63b50"/><ellipse cx="56" cy="83" rx="4" ry="2.4" fill="#fff" opacity=".7"/><path d="M50 105q10 8 20 0" stroke="#7a4a32" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;

  const presente = (a = "#d8324a", b = "#ffcc66", c = "#b8213c") => `<svg ${X} viewBox="0 0 64 64" width="64" height="64"><path d="M32 17C24 0 8 6 14 15c3 4 12 3 18 2zM32 17c8-17 24-11 18-2-3 4-12 3-18 2z" fill="none" stroke="${b}" stroke-width="5"/><rect x="9" y="26" width="46" height="34" rx="5" fill="${a}"/><path d="M40 26h15v29a5 5 0 0 1-5 5H40z" fill="${c}"/><rect x="5" y="17" width="54" height="13" rx="4" fill="${a}"/><path d="M27 17h10v43H27z" fill="${b}"/></svg>`;
  const carvao = `<svg ${X} viewBox="0 0 64 64" width="64" height="64"><path d="M10 40L16 20l16-10 18 8 6 18-8 16-20 5z" fill="#3b3242" stroke="#8d7f96" stroke-width="3" stroke-linejoin="round"/><path d="M16 20l16 8 18-10M32 28l-4 28M32 28l24 8" stroke="#6a5d73" stroke-width="2.5" fill="none"/><g fill="#ffd9c9"><circle cx="24" cy="39" r="3.4"/><circle cx="39" cy="41" r="3.4"/></g><path d="M19 32l8 3M44 34l-7 3M27 50q5-4 9 0" stroke="#ffd9c9" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
  const saco = `<svg ${X} viewBox="0 0 130 110" width="130" height="110"><path d="M20 26C2 56 0 104 26 106h78c26-2 24-50 6-80z" fill="#c4364c"/><path d="M92 28c14 30 14 62 2 78h10c26-2 24-50 6-80z" fill="#9c2140"/><path d="M52 58l5 11 12 1-9 8 3 12-11-6-10 6 2-12-9-8 12-1z" fill="#ffcc66"/><ellipse cx="65" cy="24" rx="50" ry="15" fill="#fff6ee"/><ellipse cx="65" cy="23" rx="37" ry="8" fill="#3a1228"/><path d="M18 30c14 12 80 12 94 0" stroke="#ead9d2" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const coracao = (c = "#ff5d78") => `<svg ${X} viewBox="0 0 40 36" width="40" height="36"><path d="M20 34C4 23 0 14 4 7 8 0 17 1 20 9 23 1 32 0 36 7c4 7 0 16-16 27z" fill="${c}"/><path d="M9 9c2-3 5-3 7-1" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;

  const treno = `<svg ${X} viewBox="0 0 150 116" width="150" height="116">
    <g transform="translate(34 0) scale(.62)">${ela()}</g>
    <path d="M42 60c4-9 48-9 52 0l3 16H39z" fill="#2f7a5a"/><path d="M41 60c14 9 40 9 54 0l-1 9c-14 6-38 6-52 0z" fill="#ffcc66"/>
    <path d="M12 48c-6 0-10 5-8 10 3 6 10 2 11 10 2 18 12 28 30 28h52c26 0 40-12 42-36 1-10-14-10-16-1-2 9-8 13-18 13H38c-12 0-12-24-26-24z" fill="#d8324a"/>
    <path d="M22 78c4 12 12 18 23 18h52c22 0 35-9 40-26-10 9-24 12-40 12H45c-10 0-17-1-23-4z" fill="#a81e38"/>
    <path d="M34 80h74" stroke="#ffcc66" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"/>
    <path d="M44 96l-3 12M98 96l3 12M18 108h104c14 0 20-6 21-14" stroke="#ffcc66" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const casal = `<svg ${X} viewBox="0 0 200 150" class="casal"><path d="M14 150c0-38 14-52 40-52s40 14 40 52z" fill="#2f7a5a"/><path d="M104 150c0-38 14-52 42-52s42 14 42 52z" fill="#d8324a"/><path d="M41 99q13 21 26 0z" fill="#dca681"/><path d="M45 80h18v21q-9 9-18 0z" fill="#c98e69"/><path d="M133 99q13 19 26 0z" fill="#f3c4a3"/><path d="M137 80h18v21q-9 9-18 0z" fill="#dfa988"/><g transform="translate(4 -4)">${ele()}</g><g transform="translate(96 -2)">${ela()}</g><path d="M50 98h20l-10 12z" fill="#dca681" opacity=".9"/><g class="bate" style="transform-origin:100px 26px"><path d="M100 38C88 30 86 23 89 18c3-5 9-4 11 2 2-6 8-7 11-2 3 5 1 12-11 20z" fill="#ff5d78"/></g></svg>`;

  // Árvore do quiz: 5 fileiras de luzes que acendem com os acertos
  const arvore = () => {
    const f = [[262, 34, 206, 7], [218, 52, 188, 6], [168, 66, 174, 5], [122, 80, 160, 4], [78, 96, 144, 3]];
    const cor = ["#ffcc66", "#ff7a8a", "#8fe0d0", "#fff1c9", "#ffa35c"];
    let l = "", fio = "";
    f.forEach(([y, a, b, n], i) => {
      fio += `<path d="M${a - 4} ${y - 8}Q120 ${y + 26} ${b + 4} ${y - 8}" stroke="#17483a" stroke-width="2.5" fill="none"/>`;
      l += `<g class="fila" data-f="${i}">`;
      for (let k = 0; k < n; k++) { const t = k / (n - 1), x = a + (b - a) * t, yy = y - 8 + 34 * 2 * t * (1 - t) + 5; l += `<circle class="luz" cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="6.4" style="--c:${cor[(k + i) % 5]};animation-delay:${((k * .37 + i * .2) % 1.6).toFixed(2)}s"/>`; }
      l += "</g>";
    });
    return `<svg ${X} viewBox="0 0 240 330" class="arvore"><ellipse cx="120" cy="318" rx="96" ry="10" fill="#1d0a26" opacity=".3"/><path d="M104 280h32v34h-32z" fill="#7d4c39"/>
    <path d="M120 178C96 226 52 262 18 280c30 16 174 16 204 0-34-18-78-54-102-102z" fill="#1f6049"/><path d="M120 112c-20 50-56 84-86 100 26 16 146 16 172 0-30-16-66-50-86-100z" fill="#2a7558"/><path d="M120 34c-16 54-44 88-70 106 24 14 116 14 140 0-26-18-54-52-70-106z" fill="#378a69"/>
    <g fill="#fff6ee" opacity=".92"><path d="M120 34c-7 24-15 42-24 57 8 5 13-3 19 0 6 4 12-6 26 0-8-16-15-33-21-57z"/><path d="M34 212c14-8 28-18 40-31-2 14 10 10 4 22-8 14-30 12-44 9zM206 212c-14-8-28-18-40-31 2 12-8 12-3 22 8 12 29 12 43 9zM18 280c14-7 30-17 46-30 0 12 10 12 3 21-10 12-34 12-49 9zM222 280c-14-7-30-17-46-30 0 12-8 12-3 21 10 12 34 12 49 9z"/></g>
    ${fio}${l}<g class="estrela"><path d="M120 2l9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2z" fill="#6b5560"/></g></svg>`;
  };

  // Paisagem de fundo
  const casinha = (x, y, s, c, t) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M66-62h14v34H66z" fill="#8c3a48"/><path d="M63-68h20v9H63z" fill="#fff6ee"/><path d="M0 0v-44l45-34 45 34V0z" fill="${c}"/><path d="M-9-38l54-44 54 44c3 9-8 11-13 6L45-65 4-32c-5 5-16 3-13-6z" fill="#fff6ee"/><path d="M36 0v-26a9 9 0 0 1 18 0V0z" fill="#4d1f33"/><g class="janela" style="animation-delay:-${t}s" fill="#ffcf73"><rect x="11" y="-34" width="17" height="19" rx="3"/><rect x="62" y="-34" width="17" height="19" rx="3"/></g></g>`;
  const pinheiro = (x, y, s, c = "#235a4a") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5-8H5V4H-5z" fill="#5d3536"/><path d="M0-96c-9 32-26 60-38 86 24 7 52 7 76 0C26-36 9-64 0-96z" fill="${c}"/><path d="M0-96c-5 18-13 36-21 51 8 3 11-5 18-1 7 5 13-5 24 2C13-59 5-77 0-96z" fill="#fff6ee" opacity=".92"/></g>`;
  const cena = () => {
    let est = ""; for (let i = 0; i < 46; i++) { const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 480, y = (Math.sin(i * 78.233) * 12543.123 % 1 + 1) % 1 * 470; est += `<circle class="${i % 4 ? "" : "cint"}" style="animation-delay:-${i % 5}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(.8 + (i % 3) * .5).toFixed(1)}"/>`; }
    return `<svg ${X} viewBox="0 0 480 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#240c2c"/><stop offset=".42" stop-color="#53193f"/><stop offset=".72" stop-color="#a83f55"/><stop offset=".84" stop-color="#ee8a6b"/></linearGradient><radialGradient id="halo"><stop offset="0" stop-color="#ffe9c4" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/></radialGradient></defs>
    <rect width="480" height="900" fill="url(#ceu)"/><g fill="#fff1dc">${est}</g>
    <circle cx="404" cy="372" r="110" fill="url(#halo)"/><circle cx="404" cy="372" r="36" fill="#ffeed0"/><g fill="#f2d6ae"><circle cx="393" cy="362" r="7"/><circle cx="416" cy="382" r="5"/><circle cx="410" cy="356" r="3"/></g>
    <path d="M0 690l70-74 58 50 82-96 92 100 62-54 116 90v80H0z" fill="#7c2e50"/><path d="M210 570l-32 38 20-6 12 12 14-14 24 8zM70 616l-22 24 16-3 8 9 10-10 14 2z" fill="#f7d9d3" opacity=".85"/>
    <path d="M0 706c90-44 170-30 250-6s160 20 230-12v212H0z" fill="#d9b3c4"/>${casinha(26, 712, .74, "#b5495b", 1)}${casinha(330, 712, .8, "#c96a4f", 2.4)}${casinha(130, 706, .6, "#6d3a63", 3.3)}${pinheiro(118, 716, .62)}${pinheiro(306, 722, .8)}${pinheiro(430, 716, .7)}${pinheiro(12, 726, .7)}
    <path d="M0 758c80-42 190-48 280-14 70 26 140 24 200 2v154H0z" fill="#f1dbe0"/><path d="M0 812c120-40 300-34 480 8v80H0z" fill="#fff6f2"/>${pinheiro(456, 806, 1.25, "#1f5243")}${pinheiro(18, 818, 1.15, "#1f5243")}</svg>`;
  };

  const varal = () => {
    const c = ["#ffcc66", "#ff6b7f", "#7fd8c4", "#ffa35c", "#fff1c9"], Y = x => 13 + 20 * Math.abs(Math.sin((x - 10) / 38.3 * Math.PI / 4)); let s = "", w = ""; for (let x = -4; x < 486; x += 6) w += (w ? "L" : "M") + x + " " + Y(x).toFixed(1);
    for (let i = 0; i < 13; i++) { const x = 10 + i * 38.3, y = Y(x) + 3; s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-3-3h6v6h-6z" fill="#17483a"/><path class="luz on" style="--c:${c[i % 5]};animation-delay:-${(i * .43 % 1.6).toFixed(2)}s" d="M0 2c7 3 7 13 0 19-7-6-7-16 0-19z"/></g>`; }
    return `<svg ${X} viewBox="0 0 480 64" class="varal"><path d="${w}" fill="none" stroke="#17483a" stroke-width="3"/>${s}</svg>`;
  };

  const caixa = `<svg ${X} viewBox="0 0 220 220" class="caixa"><ellipse cx="110" cy="208" rx="92" ry="9" fill="#1d0a26" opacity=".25"/><ellipse class="brilho" cx="110" cy="94" rx="88" ry="60" fill="#ffe7a8"/><rect x="30" y="96" width="160" height="110" rx="10" fill="#d8324a"/><path d="M146 96h44v100a10 10 0 0 1-10 10h-34z" fill="#b8213c"/><path d="M94 96h32v110H94z" fill="#ffcc66"/><g class="tampa"><path d="M110 58C86 6 40 24 58 48c10 12 36 12 52 10zM110 58c24-52 70-34 52-10-10 12-36 12-52 10z" fill="#ffb84a" stroke="#ffcc66" stroke-width="9"/><rect x="18" y="58" width="184" height="44" rx="10" fill="#e8455b"/><path d="M92 58h36v44H92z" fill="#ffdb8f"/></g></svg>`;

  const icones = {
    arvore: `<svg ${X} viewBox="-50 -106 100 120">${pinheiro(0, 0, 1)}</svg>`, presente: presente(), rena, noel: noel("feliz"),
    coracao: coracao(), estrela: `<svg ${X} viewBox="0 0 60 60"><path d="M30 4l8 17 19 2-14 13 4 19-17-10-17 10 4-19L3 23l19-2z" fill="#ffcc66"/></svg>`
  };
  const mudo = m => `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/>${m ? '<path class="r" d="M16 9l6 6M22 9l-6 6"/>' : '<path class="r" d="M16 9q3 3 0 6M19 6q6 6 0 12"/>'}</svg>`;

  return { noel, rena, presente, carvao, saco, coracao, treno, casal, arvore, cena, varal, caixa, icones, mudo };
})();
