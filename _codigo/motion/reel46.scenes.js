const VO = 0.5;
const W0 = [["Você",0,0.24],["dirige",0.32,0.64],["com",0.68,0.72],["a",0.76,0.8],["mão",0.84,0.96],["descansando",1.08,1.52],["no",1.6,1.68],["câmbio?",1.76,2.16],["Tá",2.56,2.64],["fazendo",2.72,2.96],["errado.",3.04,3.76],["Parece",4,4.24],["que",4.28,4.32],["não",4.36,4.48],["faz",4.52,4.72],["nada,",4.8,5.36],["mas,",5.56,5.8],["com",5.84,5.92],["o",5.96,6],["carro",6.08,6.24],["balançando,",6.32,7.2],["o",7.28,7.36],["peso",7.44,7.72],["da",7.76,7.84],["mão",7.92,8.08],["fica",8.12,8.32],["empurrando",8.4,8.88],["a",8.92,8.96],["alavanca.",9,9.76],["Isso",10,10.24],["força",10.32,10.64],["o",10.68,10.72],["trambulador",10.76,11.36],["e",11.6,11.68],["pode",11.76,11.92],["gastar",11.96,12.4],["antes",12.48,12.8],["da",12.88,12.96],["hora",13.04,13.2],["os",13.24,13.28],["sincronizadores,",13.32,14.4],["que",14.44,14.48],["ajudam",14.56,14.96],["a",15,15.04],["marcha",15.12,15.387],["a",15.413,15.44],["entrar.",15.56,16.08],["O",16.32,16.4],["certo:",16.48,17.28],["mão",17.36,17.52],["no",17.56,17.6],["volante,",17.68,18.4],["e",18.44,18.48],["no",18.52,18.56],["câmbio",18.64,19.12],["só",19.2,19.36],["na",19.44,19.52],["hora",19.6,19.76],["de",19.84,19.88],["trocar",19.92,20.24],["a",20.267,20.293],["marcha.",20.32,21.12],["Com",21.16,21.2],["as",21.28,21.44],["duas",21.48,21.68],["mãos",21.76,21.92],["no",21.96,22],["volante,",22.08,22.64],["você",22.72,22.88],["ainda",22.96,23.12],["reage",23.16,23.44],["mais",23.52,23.68],["rápido.",23.76,24.56],["Manda",24.64,24.8],["pra",24.84,24.88],["quem",24.96,25.04],["dirige",25.12,25.36],["assim.",25.48,25.92],["Você",26.16,26.4],["faz",26.48,26.64],["isso?",26.72,27.28],["Comenta",27.36,27.6],["aí.",27.68,28.08]];
const T = {total: 32, s1:[0,4.35], s2:[4.35,10.35], s3:[10.35,16.7], s4:[16.7,21.55], s5:[21.55,25.0], s6:[25.0,26.55], s7:[26.55,28.95], s8:[28.95,32],
  breaks: [0, 5, 8, 11, 16, 21, 25, 29, 33, 36, 39, 41, 47, 49, 52, 55, 62, 65, 68, 73, 78, 81]};
T.words = W0.map(([w,a,b]) => [w, +(a+VO).toFixed(3), +(b+VO).toFixed(3)]);
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .55, s[0]), last ? '' : A('sceneOut', .45, s[1] - .45, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .55, at + i * step)}">${w}</span>`).join('');
const neonWords = (txt, at, step) => words(txt, at, step, 'neon');
const redWords = (txt, at, step) => words(txt, at, step, 'red');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
const SKIN = '#e5a97e', SKIN2 = '#c98b62';
// mão vista de cima, palma para baixo (desenho nosso)
const HAND = (s = 1) => `<svg width="${300 * s}" height="${330 * s}" viewBox="0 0 300 330" style="overflow:visible">
  <rect x="110" y="250" width="110" height="100" rx="30" fill="${SKIN2}"/>
  <rect x="70" y="120" width="170" height="160" rx="60" fill="${SKIN}"/>
  ${[[78,40,92],[118,18,110],[158,24,104],[198,50,84]].map(([x,y,h])=>`<rect x="${x}" y="${y}" width="36" height="${h+40}" rx="18" fill="${SKIN}" stroke="${SKIN2}" stroke-width="3"/>`).join('')}
  <rect x="20" y="170" width="40" height="110" rx="20" fill="${SKIN}" stroke="${SKIN2}" stroke-width="3" transform="rotate(-35 40 225)"/>
  <path d="M110 300 Q165 315 220 300" stroke="${SKIN2}" stroke-width="4" fill="none"/>
</svg>`;
// alavanca do câmbio com a grade em H atrás
const LEVER = (cls = '') => `<svg width="480" height="720" viewBox="0 0 400 600" style="overflow:visible">
  <rect x="40" y="430" width="320" height="170" rx="40" fill="#172537" stroke="#3ac7ff" stroke-width="6"/>
  <path d="M110 470 V560 M200 470 V560 M290 470 V560 M110 515 H290" stroke="#5d6b7b" stroke-width="10" stroke-linecap="round"/>
  <g class="e46lever ${cls}">
    <rect x="188" y="170" width="24" height="350" rx="10" fill="#97a7b7"/>
    <ellipse cx="200" cy="520" rx="70" ry="22" fill="#0b1626" stroke="#5d6b7b" stroke-width="5"/>
    <circle cx="200" cy="140" r="92" fill="#0e2236" stroke="#3ac7ff" stroke-width="9" style="filter:drop-shadow(0 0 18px #3ac7ff)"/>
    <text x="200" y="125" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="#3ac7ff">1 3 5</text>
    <text x="200" y="180" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="#3ac7ff">2 4 R</text>
  </g>
</svg>`;
// volante (desenho nosso), com mãos nas posições 9 e 3
const WHEEL = (hands) => `<svg width="640" height="640" viewBox="0 0 640 640" style="overflow:visible">
  <circle cx="320" cy="320" r="270" fill="none" stroke="#e8f1f8" stroke-width="56"/>
  <circle cx="320" cy="320" r="270" fill="none" stroke="#3ac7ff" stroke-width="6" style="filter:drop-shadow(0 0 16px #3ac7ff)"/>
  <path d="M60 330 H240 M400 330 H580 M320 400 V590" stroke="#e8f1f8" stroke-width="40" stroke-linecap="round"/>
  <circle cx="320" cy="320" r="100" fill="#172537" stroke="#e8f1f8" stroke-width="12"/>
  <circle cx="320" cy="320" r="34" fill="#3ac7ff"/>
  ${hands ? `<g><rect x="12" y="250" width="100" height="150" rx="44" fill="${SKIN}" stroke="${SKIN2}" stroke-width="5"/><rect x="528" y="250" width="100" height="150" rx="44" fill="${SKIN}" stroke="${SKIN2}" stroke-width="5"/>
   <path d="M30 290 H94 M30 320 H94 M30 350 H94 M546 290 H610 M546 320 H610 M546 350 H610" stroke="${SKIN2}" stroke-width="4"/></g>` : ''}
</svg>`;
// engrenagem com dentes
const GEAR = (cx, cy, r, dur, col = '#97a7b7') => `<g style="transform-origin:${cx}px ${cy}px;transform-box:view-box;animation:rot40 ${dur}s linear infinite">
  ${Array.from({length: 16}, (_, k) => { const a = k * Math.PI / 8; return `<rect x="${cx - 9}" y="${cy - r - 16}" width="18" height="24" rx="3" fill="${col}" transform="rotate(${k * 22.5} ${cx} ${cy})"/>`; }).join('')}
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="${r * .42}" fill="#0b1626"/></g>`;
// câmbio em corte: eixo, duas engrenagens, anel sincronizador no meio, garfo e o trambulador subindo até a alavanca
const GBOX = `<svg width="860" height="640" viewBox="0 0 860 640" style="overflow:visible">
  <rect x="20" y="170" width="820" height="450" rx="50" fill="rgba(58,199,255,.06)" stroke="#3ac7ff" stroke-width="6"/>
  <rect x="60" y="420" width="740" height="26" rx="10" fill="#5d6b7b"/>
  ${GEAR(220, 433, 95, 4)}${GEAR(640, 433, 115, 5)}
  <rect x="395" y="330" width="70" height="206" rx="16" class="e46sync" style="animation:wear46 1.2s ease-in-out 0s infinite"/>
  <path d="M430 330 V250 H560 V40" stroke="#f9c718" stroke-width="16" fill="none" stroke-linejoin="round"/>
  <path d="M400 330 V300 H460 V330" stroke="#f9c718" stroke-width="14" fill="none"/>
  <circle cx="560" cy="40" r="40" fill="#0e2236" stroke="#3ac7ff" stroke-width="8"/>
</svg>`;
let h = '';

// CENA 1: gancho, mão descansando no câmbio? Tá fazendo errado
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie todo"><span>VOCÊ FAZ ISSO TODO DIA</span></div>
  <div class="hd c" style="top:280px;font-size:100px;line-height:1.06;white-space:nowrap">Mão descansando<br><span class="w neon" style="opacity:1">no câmbio?</span></div>
  <div class="e46p" style="left:300px;top:600px;opacity:1">${LEVER()}</div>
  <div class="e46p" style="left:378px;top:540px;opacity:1"><div style="transform:rotate(180deg)">${HAND(1.08)}</div></div>
  <div class="stamp" style="top:1230px;--r:-7deg;font-size:96px;white-space:nowrap;animation:${A('pop', .5, W(8) - .1, BOUNCE)}">TÁ ERRADO</div>
</div></div>`;

// CENA 2: com o carro balançando, o peso da mão empurra a alavanca
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:150px;font-size:92px;line-height:1.06">${words('Parece que', W(11), .12)}<br>${neonWords('não faz nada...', W(13), .14)}</div>
  <div class="abs" style="left:0;right:0;top:375px;text-align:center"><span class="pillx wa" style="position:relative;font-size:38px;padding:16px 34px;animation:${A('popb', .45, W(19), BOUNCE)}">🚗 Carro balançando</span></div>
  <div class="e46p" style="left:300px;top:620px;opacity:1;animation:bump46 .7s linear ${W(19)}s infinite">${LEVER('push')}</div>
  <div class="e46p" style="left:378px;top:560px;opacity:1;animation:bump46 .7s linear ${W(19)}s infinite"><div style="animation:push46 .7s linear ${W(19)}s infinite;transform-origin:162px 600px"><div style="transform:rotate(180deg)">${HAND(1.08)}</div></div></div>
  <div class="e46p" style="left:150px;top:640px;font-size:110px;animation:${A('fade', .3, W(22))},arw46 .8s ease-in-out ${W(22)}s infinite">⬇️</div>
  <div class="e43tag y" style="left:70px;top:790px;line-height:1.15;text-align:center;animation:${A('popb', .45, W(22) - .1, BOUNCE)}">PESO<br>DA MÃO</div>
  <div class="e46lab" style="right:40px;top:800px;font-size:30px;text-align:center;animation:${A('fade', .4, W(26))}">EMPURRA<br>A ALAVANCA</div>
</div></div>`;
h = h.replace("class=\"e46lever push\"", `class="e46lever" style="animation:push46 .7s linear ${W(19)}s infinite"`);

// CENA 3: força o trambulador e gasta os sincronizadores
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:170px;font-size:88px;line-height:1.06">${words('Por dentro', W(29), .12)}<br>${neonWords('do câmbio', W(30), .14)}</div>
  <div class="e46p" style="left:110px;top:470px;animation:${A('stIn', .5, W(29))}">${GBOX}</div>
  <div class="e46ring" style="left:520px;top:360px;animation:ring46 1s ease-out ${W(31)}s 3"></div>
  <div class="e46lab" style="left:150px;top:560px;font-size:40px;animation:${A('popb', .4, W(32), BOUNCE)}">TRAMBULADOR ➜</div>
  <div class="e46lab r" style="left:0;right:0;text-align:center;top:1130px;font-size:40px;animation:${A('popb', .4, W(40) - .1, BOUNCE)}">⬆ SINCRONIZADOR</div>
  <div class="abs" style="left:0;right:0;top:1195px;text-align:center"><span class="pillx bad" style="position:relative;font-size:40px;animation:${A('popb', .45, W(35), BOUNCE)}">⚠️ Pode gastar antes da hora</span></div>
  <div class="e46lab" style="left:0;right:0;text-align:center;top:1300px;font-size:28px;color:var(--muted);text-shadow:none;animation:${A('fade', .4, W(42))}">ele ajuda a marcha a entrar</div>
</div></div>`;

// CENA 4: o certo, mão no volante e câmbio só na troca
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:170px;font-size:110px;line-height:1.06">${neonWords('O certo:', W(47), .16)}</div>
  <div class="e46p" style="left:284px;top:360px;animation:${A('stIn', .5, W(48))}"><div style="transform:scale(.8);transform-origin:0 0">${WHEEL(true)}</div></div>
  <div class="e46ok" style="top:930px;animation:${A('stIn', .45, W(49))}"><em>✅</em>Mão no volante</div>
  <div class="e46ok" style="top:1090px;animation:${A('stIn', .45, W(54))}"><em>✅</em>Câmbio só pra trocar</div>
</div></div>`;

// CENA 5: com as duas mãos no volante, reage mais rápido
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:170px;font-size:92px;line-height:1.06">${words('Duas mãos', W(64), .12)}<br>${neonWords('no volante', W(66), .14)}</div>
  <div class="e46p" style="left:220px;top:420px;animation:${A('stIn', .5, W(62))}">${WHEEL(true)}</div>
  <div class="e46zap" style="top:1100px;animation:${A('popb', .5, W(70) - .1, BOUNCE)}">⚡ REAGE MAIS RÁPIDO</div>
</div></div>`;
h = h.replace('⚡ REAGE MAIS RÁPIDO</div>', '⚡ REAGE MAIS RÁPIDO</div>'.replace('font-size', 'font-size'));

// CENA 6: manda pra quem dirige assim
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:96px;line-height:1.06">${words('Manda pra quem', W(73), .1)}<br>${neonWords('dirige assim', W(76), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(73))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(74))}">Olha isso antes de pôr a mão no câmbio 👀</div>
</div></div>`;

// CENA 7: você faz isso? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:260px;font-size:110px;line-height:1.06">${words('Você', W(78), .12)} ${neonWords('faz isso?', W(79), .14)}</div>
  <div class="abs" style="left:0;right:0;top:560px;text-align:center;white-space:nowrap"><span class="pillx bad" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(80), BOUNCE)}">😅 Faço</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(80) + .25, BOUNCE)}">🙌 Não faço</span></div>
  <div class="abs" style="left:0;right:0;top:820px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(81) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 8: fecho com a logo grande
const F = T.s8[0];
h += `<div class="scene" style="${sceneStyle(T.s8, true)}"><div class="cam" style="${camStyle(T.s8)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
