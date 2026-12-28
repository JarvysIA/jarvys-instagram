// reel 63 "Vai pra praia nas férias? 3 cuidados com o carro" (série Na véspera). Voz acelerada 1,08x (atempo), tempos divididos por 1,08.
const VO = 0.5;
const W0 = [["Vai", 0.0, 0.148], ["pra", 0.222, 0.296], ["praia", 0.37, 0.519], ["nas", 0.593, 0.741], ["férias?", 0.778, 1.259], ["Três", 1.556, 1.704], ["cuidados", 1.778, 2.222], ["com", 2.296, 2.37], ["o", 2.395, 2.419], ["seu", 2.444, 2.593], ["carro.", 2.667, 3.037], ["1:", 3.481, 4.0], ["maresia.", 4.185, 4.667], ["O", 5.037, 5.111], ["sal", 5.185, 5.407], ["acelera", 5.556, 6.0], ["a", 6.025, 6.049], ["ferrugem", 6.074, 6.519], ["no", 6.556, 6.593], ["chassi", 6.63, 7.037], ["e", 7.111, 7.185], ["nos", 7.222, 7.259], ["parafusos.", 7.333, 8.185], ["Quando", 8.37, 8.519], ["voltar,", 8.593, 9.185], ["lava", 9.222, 9.407], ["o", 9.444, 9.481], ["carro", 9.556, 9.704], ["inteiro,", 9.852, 10.37], ["por", 10.444, 10.519], ["baixo", 10.593, 10.815], ["também.", 10.889, 11.444], ["2:", 11.704, 12.37], ["areia.", 12.519, 12.889], ["Ela", 13.185, 13.407], ["age", 13.519, 13.63], ["como", 13.741, 13.852], ["lixa", 13.926, 14.222], ["nas", 14.296, 14.37], ["peças", 14.444, 14.741], ["que", 14.778, 14.815], ["se", 14.889, 14.963], ["mexem.", 15.0, 15.407], ["Aspira", 15.704, 16.0], ["por", 16.074, 16.222], ["dentro", 16.37, 16.593], ["e", 16.667, 16.741], ["lava", 16.778, 16.963], ["bem", 17.111, 17.333], ["freio", 17.481, 17.852], ["e", 17.926, 17.963], ["suspensão.", 18.0, 18.593], ["3:", 18.963, 19.704], ["sol.", 19.778, 20.259], ["Para", 20.444, 20.593], ["na", 20.667, 20.741], ["sombra", 20.889, 21.259], ["e", 21.296, 21.333], ["não", 21.481, 21.63], ["deixa", 21.704, 21.926], ["isqueiro", 22.111, 22.444], ["nem", 22.519, 22.667], ["celular", 22.778, 23.111], ["dentro", 23.185, 23.333], ["do", 23.407, 23.481], ["carro.", 23.556, 24.074], ["Manda", 24.148, 24.296], ["pra", 24.333, 24.37], ["quem", 24.444, 24.519], ["vai", 24.556, 24.667], ["pra", 24.704, 24.741], ["praia.", 24.815, 25.481], ["E", 25.519, 25.556], ["comenta", 25.63, 25.926], ["aí:", 25.963, 26.37], ["qual", 26.444, 26.519], ["praia", 26.593, 26.741], ["você", 26.815, 27.037], ["vai?", 27.111, 27.481]];
const BR = [0, 5, 11, 13, 17, 23, 26, 29, 32, 34, 38, 43, 47, 52, 54, 58, 62, 66, 72, 75];
const T = {total: 31.3, s1:[0,3.85], s2:[3.85,8.75], s3:[8.75,12.1], s4:[12.1,15.9], s5:[15.9,19.4], s6:[19.4,24.5], s7:[24.5,25.95], s8:[25.95,28.4], s9:[28.4,31.3], breaks: BR};
T.words = W0.map(([w,a,b]) => [w, +(a+VO).toFixed(3), +(b+VO).toFixed(3)]);
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .55, s[0]), last ? '' : A('sceneOut', .45, s[1] - .45, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .55, at + i * step)}">${w}</span>`).join('');
const neonWords = (txt, at, step) => words(txt, at, step, 'neon');
const still = (txt, cls='') => txt.split(' ').map(w => `<span class="w ${cls}" style="opacity:1">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
const pill = (cls, txt, at, fs = 40, mr = 0) => `<span class="pillx ${cls}" style="position:relative;font-size:${fs}px;${mr ? `margin-right:${mr}px;` : ''}animation:${A('popb', .45, at, BOUNCE)}">${txt}</span>`;
const center = (top, inner) => `<div class="abs" style="left:0;right:0;top:${top}px;text-align:center;white-space:nowrap">${inner}</div>`;
// barra de progresso 1 a 3 (n = item atual)
const prog = (n) => `<div class="e50prog">${[1,2,3].map(k => `<i class="${k < n ? 'ok' : (k === n ? 'cur' : '')}">${k < n ? '✓' : k}</i>`).join('')}</div>`;
// carro de lado (desenho nosso, sem marca), do reel 47
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${WH(190) + WH(586)}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;


// sol com raios
const SUN = `<svg width="300" height="300" viewBox="0 0 300 300" style="overflow:visible"><g class="e63rays">${Array.from({length: 12}, (_, k) => `<rect x="144" y="6" width="12" height="54" rx="6" fill="#f9c718" transform="rotate(${k * 30} 150 150)"/>`).join('')}</g><circle cx="150" cy="150" r="78" fill="#f9c718"/><circle cx="150" cy="150" r="78" fill="none" stroke="#ffe58a" stroke-width="8"/></svg>`;
// ondas do mar
const SEA = `<svg width="1080" height="200" viewBox="0 0 1080 200" style="overflow:visible"><g class="e63wave"><path d="M-200 60 Q-110 20 -20 60 T160 60 T340 60 T520 60 T700 60 T880 60 T1060 60 T1240 60 V200 H-200Z" fill="rgba(58,199,255,.28)"/></g><g class="e63wave b"><path d="M-200 110 Q-110 70 -20 110 T160 110 T340 110 T520 110 T700 110 T880 110 T1060 110 T1240 110 V200 H-200Z" fill="rgba(58,199,255,.45)"/></g><rect x="0" y="150" width="1080" height="80" fill="#e9c98a" opacity=".85"/></svg>`;
// chassi visto de baixo, com ferrugem aparecendo
const RUST = (x, y, r, at) => `<circle class="e63rust" style="animation-delay:${at}s" cx="${x}" cy="${y}" r="${r}" fill="#c0612b"/>`;
const BOLT = (x, y) => `<g><circle cx="${x}" cy="${y}" r="20" fill="#97a7b7" stroke="#d9e2ea" stroke-width="5"/><path d="M${x - 10} ${y} H${x + 10}" stroke="#36506a" stroke-width="5"/></g>`;
const CHASSIS = (at) => `<svg width="860" height="560" viewBox="0 0 860 560" style="overflow:visible">
 <rect x="150" y="20" width="70" height="520" rx="16" fill="#2a3442" stroke="#97a7b7" stroke-width="8"/>
 <rect x="640" y="20" width="70" height="520" rx="16" fill="#2a3442" stroke="#97a7b7" stroke-width="8"/>
 ${[90, 270, 450].map(y => `<rect x="220" y="${y}" width="420" height="44" rx="10" fill="#2a3442" stroke="#97a7b7" stroke-width="6"/>`).join('')}
 ${[[60,80],[60,480],[800,80],[800,480]].map(([x,y]) => `<rect x="${x - 50}" y="${y - 70}" width="100" height="140" rx="24" fill="#0b1626" stroke="#5d7186" stroke-width="6"/>`).join('')}
 ${BOLT(185, 112) + BOLT(675, 112) + BOLT(185, 292) + BOLT(675, 292) + BOLT(185, 472) + BOLT(675, 472)}
 ${RUST(200, 150, 26, at) + RUST(660, 230, 30, at + .3) + RUST(420, 292, 24, at + .6) + RUST(190, 400, 34, at + .9) + RUST(670, 450, 26, at + 1.2) + RUST(330, 470, 22, at + 1.5) + RUST(520, 110, 20, at + 1.8)}
 ${RUST(675, 112, 14, at + 2.1) + RUST(185, 292, 14, at + 2.3) + RUST(675, 472, 14, at + 2.5)}
</svg>`;
// grãos de sal caindo
const SALT = (n, at) => Array.from({length: n}, (_, k) => `<i class="e63salt" style="left:${80 + (k * 137) % 900}px;animation-delay:${(at + (k % 7) * .28).toFixed(2)}s"></i>`).join('');
// jatos de água por baixo
const JETS = (at) => `<svg width="760" height="260" viewBox="0 0 760 260" style="overflow:visible">${[120, 280, 440, 600].map((x, k) => `<g class="e63jet" style="animation-delay:${(at + k * .15).toFixed(2)}s"><path d="M${x} 250 L${x - 40} 20 M${x} 250 L${x} 10 M${x} 250 L${x + 40} 20" stroke="#7fd4ff" stroke-width="10" stroke-linecap="round" opacity=".9"/></g>`).join('')}<rect x="60" y="236" width="640" height="24" rx="12" fill="#36506a"/></svg>`;
// dobradiça/engrenagem com areia
const GEARS = (r, teeth) => `<g>${Array.from({length: teeth}, (_, k) => `<rect x="${-r * .16}" y="${-r - r * .22}" width="${r * .32}" height="${r * .4}" rx="6" fill="#97a7b7" transform="rotate(${k * 360 / teeth})"/>`).join('')}<circle r="${r}" fill="#97a7b7"/><circle r="${r * .42}" fill="#0b1626"/></g>`;
const SANDGEAR = `<svg width="760" height="520" viewBox="0 0 760 520" style="overflow:visible">
 <g transform="translate(260 260)"><g class="e63gear">${GEARS(150, 12)}</g></g>
 <g transform="translate(540 330)"><g class="e63gear r">${GEARS(100, 9)}</g></g>
</svg>`;
const SAND = (n, at) => Array.from({length: n}, (_, k) => `<i class="e63sand" style="left:${170 + (k * 97) % 720}px;animation-delay:${(at + (k % 9) * .22).toFixed(2)}s"></i>`).join('');
// disco de freio simples
const DISC63 = `<svg width="380" height="380" viewBox="0 0 380 380"><circle cx="190" cy="190" r="170" fill="#5d7186" stroke="#d9e2ea" stroke-width="10"/><circle cx="190" cy="190" r="110" fill="none" stroke="#3a4656" stroke-width="6"/>${[0,72,144,216,288].map(a => `<circle cx="${190 + 60 * Math.cos(a * Math.PI / 180)}" cy="${190 + 60 * Math.sin(a * Math.PI / 180)}" r="14" fill="#0b1626"/>`).join('')}<circle cx="190" cy="190" r="34" fill="#0b1626"/><path d="M300 60 Q370 120 360 230 L310 220 Q318 140 268 96Z" fill="#f94144" stroke="#ffb3b3" stroke-width="6"/></svg>`;
// guarda-sol para a sombra
const UMB = `<svg width="420" height="460" viewBox="0 0 420 460" style="overflow:visible"><path d="M20 190 Q210 -40 400 190 Z" fill="#f94144"/><path d="M20 190 Q110 120 140 190 Q210 110 280 190 Q310 120 400 190" fill="#ffd1d1"/><rect x="202" y="180" width="16" height="270" rx="8" fill="#d9e2ea"/></svg>`;
let h = '';

// CENA 1: gancho, carro na praia
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie vesp"><span>NA VÉSPERA</span></div>
  <div class="hd c" style="top:290px;font-size:100px;line-height:1.04;white-space:nowrap">${still('Vai pra praia')}<br>${still('nas férias?', 'neon')}</div>
  <div class="abs" style="left:760px;top:520px;opacity:1">${SUN}</div>
  <div class="abs" style="left:0;top:900px;opacity:1">${SEA}</div>
  <div class="e42p" style="left:160px;top:700px;opacity:1"><div style="transform:scale(.82);transform-origin:left top">${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  ${center(1190, pill('wa', '✅ 3 cuidados com o carro', W(6) - .05, 50))}
</div></div>`;

// CENA 2: 1, maresia enferruja chassi e parafusos
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  ${prog(1)}
  <div class="hd c" style="top:290px;font-size:110px;line-height:1.04;white-space:nowrap">${neonWords('Maresia', T.s2[0] + .15, .14)}</div>
  ${center(460, pill('bad', '🧂 O sal acelera a ferrugem', W(14) - .1, 46))}
  <div class="abs" style="left:0;top:560px;width:1080px;height:600px;overflow:hidden">${SALT(22, T.s2[0] + .3)}</div>
  <div class="e42p" style="left:110px;top:600px;animation:${A('popb', .5, T.s2[0] + .25, BOUNCE)}">${CHASSIS(W(17))}</div>
  ${center(1220, pill('wa', '🔩 Chassi e parafusos', W(19) - .1, 46))}
</div></div>`;

// CENA 3: quando voltar, lava o carro inteiro, por baixo também
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  ${prog(1)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04;white-space:nowrap">${words('Lava por baixo', T.s3[0] + .15, .14)}<br>${neonWords('também', T.s3[0] + .55, .14)}</div>
  ${center(530, pill('ok', '🚿 Assim que voltar', W(23), 46))}
  <div class="e42p" style="left:160px;top:640px;animation:${A('popb', .5, T.s3[0] + .2, BOUNCE)}"><div style="transform:scale(.82);transform-origin:left top">${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  <div class="abs" style="left:160px;top:880px">${JETS(W(29) - .2)}</div>
</div></div>`;

// CENA 4: 2, areia age como lixa
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  ${prog(2)}
  <div class="hd c" style="top:290px;font-size:110px;line-height:1.04;white-space:nowrap">${neonWords('Areia', T.s4[0] + .15, .14)}</div>
  ${center(460, pill('bad', '🪨 Age como lixa', W(37) - .1, 48))}
  <div class="e42p" style="left:160px;top:580px;animation:${A('popb', .5, T.s4[0] + .25, BOUNCE)}">${SANDGEAR}</div>
  <div class="abs" style="left:0;top:560px;width:1080px;height:560px;overflow:hidden">${SAND(30, T.s4[0] + .3)}</div>
  ${center(1180, pill('wa', '⚙️ Nas peças que se mexem', W(39) - .1, 46))}
</div></div>`;

// CENA 5: aspira por dentro e lava bem freio e suspensão
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  ${prog(2)}
  <div class="hd c" style="top:290px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Aspira por dentro', T.s5[0] + .15, .12)}<br>${neonWords('freio e suspensão', T.s5[0] + .5, .12)}</div>
  <div class="e42p" style="left:350px;top:560px;animation:${A('popb', .5, T.s5[0] + .3, BOUNCE)}">${DISC63}</div>
  ${center(1000, pill('ok', '🧹 Aspira bancos e tapetes', W(43), 44))}
  ${center(1120, pill('ok', '🛑 Freio', W(49) - .05, 44, 20) + pill('ok', '🔧 Suspensão', W(51) - .05, 44))}
</div></div>`;

// CENA 6: 3, sol: sombra e nada de isqueiro e celular no carro
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  ${prog(3)}
  <div class="hd c" style="top:290px;font-size:110px;line-height:1.04;white-space:nowrap">${neonWords('Sol', T.s6[0] + .15, .14)}</div>
  <div class="abs" style="left:740px;top:430px;animation:${A('popb', .5, T.s6[0] + .2, BOUNCE)}">${SUN}</div>
  <div class="e42p" style="left:90px;top:520px;animation:${A('popb', .5, W(55) - .2, BOUNCE)}">${UMB}</div>
  <div class="e42p" style="left:300px;top:740px;animation:${A('popb', .5, T.s6[0] + .3, BOUNCE)}"><div style="transform:scale(.72);transform-origin:left top">${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  ${center(1030, pill('ok', '🌳 Para na sombra', W(56) - .1, 46))}
  ${center(1160, pill('bad', '🔥 Isqueiro e celular: fora', W(60) - .1, 44))}
</div></div>`;

// CENA 7: manda pra quem vai pra praia
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', T.s7[0] + .1, .1)}<br>${neonWords('vai pra praia', W(69), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.1, T.s7[0] + .1)}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, T.s7[0] + .4)}">Vai pra praia? Olha isso 🏖️</div>
</div></div>`;

// CENA 8: qual praia você vai? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:260px;font-size:84px;line-height:1.08;white-space:nowrap">${words('E comenta:', T.s8[0] + .1, .12)}<br>${neonWords('qual praia você vai?', T.s8[0] + .45, .12)}</div>
  <div class="e50gift" style="left:430px;top:620px">🏖️</div>
  <div class="abs" style="left:0;right:0;top:900px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(76), BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 9: fecho com a logo grande
const F = T.s9[0];
h += `<div class="scene" style="${sceneStyle(T.s9, true)}"><div class="cam" style="${camStyle(T.s9)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
