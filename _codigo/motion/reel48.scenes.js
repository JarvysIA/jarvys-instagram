const VO = 0.5;
const W0 = [["Dono", 0.0, 0.259], ["de", 0.296, 0.37], ["Polo,", 0.444, 0.889], ["olha", 0.963, 1.111], ["isso.", 1.185, 1.481], ["O", 1.852, 1.926], ["motor", 2.074, 2.222], ["1.0", 2.259, 2.815], ["do", 2.889, 2.963], ["Polo,", 3.037, 3.481], ["aspirado", 3.593, 4.0], ["ou", 4.037, 4.074], ["turbo,", 4.222, 4.667], ["tem", 4.778, 4.889], ["três", 4.963, 5.111], ["cilindros", 5.185, 5.778], ["e", 5.852, 5.926], ["usa", 6.037, 6.148], ["correia", 6.222, 6.444], ["dentada.", 6.556, 7.222], ["Só", 7.481, 7.593], ["que", 7.63, 7.679], ["ela", 7.729, 7.778], ["dura", 7.815, 8.0], ["mais", 8.074, 8.296], ["que", 8.333, 8.37], ["a", 8.395, 8.419], ["comum:", 8.444, 9.185], ["a", 9.222, 9.259], ["troca", 9.333, 9.704], ["é", 9.778, 9.852], ["a", 9.877, 9.901], ["cada", 9.926, 10.148], ["120.000 km,", 10.296, 11.778], ["ou", 11.852, 11.926], ["quatro", 12.074, 12.296], ["anos", 12.37, 12.519], ["e", 12.593, 12.63], ["meio.", 12.667, 12.963], ["Mas", 13.481, 13.556], ["se", 13.593, 13.63], ["o", 13.667, 13.704], ["carro", 13.778, 13.926], ["roda", 14.0, 14.222], ["pesado,", 14.333, 14.889], ["tipo", 15.037, 15.185], ["aplicativo", 15.259, 16.0], ["ou", 16.074, 16.148], ["muita", 16.222, 16.444], ["poeira,", 16.519, 17.111], ["o", 17.148, 17.185], ["prazo", 17.259, 17.556], ["cai", 17.63, 17.704], ["pela", 17.741, 17.852], ["metade.", 17.926, 18.519], ["E", 18.963, 19.037], ["no", 19.074, 19.111], ["turbo,", 19.259, 19.704], ["o", 19.741, 19.778], ["bloco", 19.852, 20.0], ["é", 20.074, 20.111], ["de", 20.148, 20.185], ["alumínio", 20.222, 20.667], ["e", 20.741, 20.889], ["não", 20.963, 21.111], ["aceita", 21.222, 21.481], ["retífica.", 21.593, 22.074], ["Óleo", 22.444, 22.667], ["certo,", 22.741, 23.333], ["sempre.", 23.407, 24.037], ["Manda", 24.296, 24.444], ["pra", 24.519, 24.593], ["quem", 24.63, 24.741], ["tem", 24.815, 24.889], ["Polo.", 24.963, 25.444], ["E", 25.63, 25.667], ["o", 25.704, 25.741], ["seu,", 25.778, 26.222], ["já", 26.259, 26.333], ["trocou", 26.37, 26.593], ["a", 26.63, 26.667], ["correia?", 26.741, 27.333], ["Comenta", 27.407, 27.63], ["aí.", 27.704, 28.074]];
const T = {total: 31.8, s1:[0,2.25], s2:[2.25,7.85], s3:[7.85,13.85], s4:[13.85,19.3], s5:[19.3,24.6], s6:[24.6,26.2], s7:[26.2,28.8], s8:[28.8,31.8],
  breaks: [0, 5, 10, 15, 20, 23, 28, 33, 35, 39, 45, 50, 55, 59, 64, 67, 70, 75, 82]};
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
// desenhos nossos (genéricos, sem marca)
const HATCH = `<svg width="700" height="330" viewBox="0 0 700 330" style="overflow:visible">
 <path d="M60 236 L74 170 Q84 146 116 140 L210 128 L282 70 Q300 56 330 56 L470 56 Q502 56 520 80 L580 150 L620 162 Q650 170 652 204 L654 240 Q654 254 638 254 L72 254 Q56 254 60 236Z" fill="rgba(58,199,255,.10)" stroke="#3ac7ff" stroke-width="10" stroke-linejoin="round"/>
 <path d="M300 82 L250 132 H400 V82Z M428 82 V132 H556 L506 88 Q500 82 490 82Z" fill="rgba(58,199,255,.18)" stroke="#3ac7ff" stroke-width="6" stroke-linejoin="round"/>
 <rect x="52" y="216" width="600" height="18" rx="9" fill="rgba(58,199,255,.25)"/>
 <circle cx="180" cy="256" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="180" cy="256" r="22" fill="#97a7b7"/>
 <circle cx="530" cy="256" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="530" cy="256" r="22" fill="#97a7b7"/>
 <rect x="620" y="182" width="28" height="20" rx="6" fill="#f9c718"/>
</svg>`;
const CPATH = 'M480 190 A80 80 0 0 1 640 190 L616 620 A56 56 0 0 1 504 620 Z';
const GEAR = (cx, cy, r, dur, teeth = true) => `<g style="transform-origin:${cx}px ${cy}px;transform-box:view-box;animation:rot42 ${dur}s linear infinite">
 ${teeth ? Array.from({length: 12}, (_, k) => `<rect x="${cx - 9}" y="${cy - r - 16}" width="18" height="26" rx="4" fill="#e8f1f8" transform="rotate(${k * 30} ${cx} ${cy})"/>`).join('') : ''}
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b1626" stroke="#e8f1f8" stroke-width="10"/><path d="M${cx} ${cy - r + 14} V${cy + r - 14} M${cx - r + 14} ${cy} H${cx + r - 14}" stroke="#97a7b7" stroke-width="8"/></g>`;
const CHAINP = (d) => `<path d="${d}" fill="none" stroke="#c9d3dd" stroke-width="26" stroke-dasharray="26 8" style="animation:chain42 1.2s linear infinite"/>
 <path d="${d}" fill="none" stroke="#0b1626" stroke-width="9" stroke-dasharray="26 8" style="animation:chain42 1.2s linear infinite"/>`;
// correia de borracha: faixa preta lisa por fora e dentinhos por dentro
const BELTP = (d) => `<path d="${d}" fill="none" stroke="#2b3138" stroke-width="30"/>
 <path d="${d}" fill="none" stroke="#f9c718" stroke-width="4" stroke-dasharray="14 34" style="animation:belt43 1s linear infinite"/>`;
const CYL = (n, x0, gap) => Array.from({length: n}, (_, i) => `<rect x="${x0 + i * gap}" y="110" width="${gap - 30}" height="250" rx="12" fill="rgba(58,199,255,.06)" stroke="#97a7b7" stroke-width="8"/><rect x="${x0 + 8 + i * gap}" y="${190 + (i % 2) * 60}" width="${gap - 46}" height="56" rx="8" fill="#97a7b7" opacity=".7"/>`).join('');
const ENGB = `<svg width="820" height="860" viewBox="0 0 820 860" style="overflow:visible">
 <rect x="60" y="560" width="700" height="260" rx="30" fill="rgba(242,181,59,.22)"/>
 <rect x="60" y="40" width="700" height="780" rx="40" fill="none" stroke="#3ac7ff" stroke-width="10"/>
 ${CYL(4, 96, 92)}
 ${BELTP(CPATH)}
 ${GEAR(560, 190, 70, 2, false)}${GEAR(560, 620, 46, 1, false)}
</svg>`;
const ENGC = `<svg width="820" height="860" viewBox="0 0 820 860" style="overflow:visible">
 <rect x="60" y="560" width="700" height="260" rx="30" fill="rgba(242,181,59,.22)"/>
 <rect x="60" y="40" width="700" height="780" rx="40" fill="none" stroke="#3ac7ff" stroke-width="10"/>
 ${CYL(3, 110, 110)}
 ${CHAINP(CPATH)}
 ${GEAR(560, 190, 70, 2)}${GEAR(560, 620, 46, 1)}
</svg>`;
const num = (n, x, y, at) => `<div class="e42num" style="left:${x}px;top:${y}px;animation:${A('popb', .4, at, BOUNCE)}">${n}</div>`;
const ENG3 = `<svg width="820" height="860" viewBox="0 0 820 860" style="overflow:visible">
 <rect x="60" y="560" width="700" height="260" rx="30" fill="rgba(242,181,59,.22)"/>
 <rect x="60" y="40" width="700" height="780" rx="40" fill="none" stroke="#3ac7ff" stroke-width="10"/>
 ${CYL(3, 110, 110)}
 ${BELTP(CPATH)}
 ${GEAR(560, 190, 70, 2, false)}${GEAR(560, 620, 46, 1, false)}
</svg>`;
const pill = (cls, txt, at, fs = 40, mr = 0) => `<span class="pillx ${cls}" style="position:relative;font-size:${fs}px;${mr ? `margin-right:${mr}px;` : ''}animation:${A('popb', .45, at, BOUNCE)}">${txt}</span>`;
const bar = (top, to, color, at, dur) => `<div class="e42bar" style="top:${top}px;animation:${A('fade', .3, at - .2)}"><i style="background:${color};--to:${to};animation:${A('fill42', dur, at)}"></i></div>`;
const lab = (top, txt, at, color = 'var(--fg)', extra = '') => `<div class="e42blab" style="top:${top}px;color:${color};${extra}animation:${A('fade', .4, at)}">${txt}</div>`;
const CAR48 = `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M58 232 L74 172 Q84 150 116 144 L226 132 L300 72 Q318 58 346 58 L506 58 Q536 58 556 80 L626 146 L682 158 Q714 166 716 200 L718 238 Q718 252 702 252 L72 252 Q54 252 58 232Z" fill="rgba(58,199,255,.12)" stroke="#3ac7ff" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 84 L268 132 H420 V84Z M448 84 V132 H596 L546 90 Q540 84 530 84Z" fill="rgba(58,199,255,.2)" stroke="#3ac7ff" stroke-width="6" stroke-linejoin="round"/>
 <rect x="50" y="214" width="670" height="16" rx="8" fill="rgba(58,199,255,.25)"/>
 <g class="e47wh"><circle cx="188" cy="254" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M148 254 H228 M188 214 V294" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="188" cy="254" r="16" fill="#97a7b7"/></g>
 <g class="e47wh"><circle cx="584" cy="254" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M544 254 H624 M584 214 V294" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="584" cy="254" r="16" fill="#97a7b7"/></g>
 <rect x="684" y="178" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
// bloco de alumínio com 3 cilindros (camisas de aço) e o turbo do lado, rotor girando
const IMP = (cx, cy) => `<g style="transform-origin:${cx}px ${cy}px;transform-box:view-box;animation:rot48 .35s linear infinite">${Array.from({length: 8}, (_, k) => `<path d="M${cx} ${cy} q14 -30 4 -58" stroke="#e8f1f8" stroke-width="9" fill="none" stroke-linecap="round" transform="rotate(${k * 45} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="12" fill="#e8f1f8"/></g>`;
const BLOCK = `<svg width="860" height="640" viewBox="0 0 860 640" style="overflow:visible">
 <defs><linearGradient id="al48" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9e2ea"/><stop offset="1" stop-color="#8d9cab"/></linearGradient></defs>
 <rect x="40" y="60" width="560" height="520" rx="34" fill="url(#al48)" opacity=".92"/>
 <rect x="40" y="60" width="560" height="520" rx="34" fill="none" stroke="#3ac7ff" stroke-width="8"/>
 ${[0,1,2].map(i => `<rect x="${86 + i * 172}" y="110" width="124" height="300" rx="14" fill="#1b2633" stroke="#4b5a6a" stroke-width="12"/><rect x="${100 + i * 172}" y="${180 + (i % 2) * 90}" width="96" height="64" rx="10" fill="#97a7b7"/>`).join('')}
 <rect x="80" y="450" width="480" height="90" rx="18" fill="rgba(11,22,38,.25)"/>
 <path d="M640 250 A120 120 0 1 1 760 370 L760 470 L700 470 L700 410 A60 60 0 1 0 640 350 Z" fill="rgba(249,199,24,.18)" stroke="#f9c718" stroke-width="10" stroke-linejoin="round"/>
 <path d="M600 300 H650" stroke="#f9c718" stroke-width="22"/>
 ${IMP(700, 310)}
</svg>`;
let h = '';

// CENA 1: gancho, DONO DE POLO
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie polo"><span>SEU POLO</span></div>
  <div class="hd c" style="top:290px;font-size:110px">${still('Dono de')}</div>
  <div class="e42big" style="top:420px">POLO</div>
  <div class="hd c" style="top:720px;font-size:96px">${still('olha isso 👀')}</div>
  <div class="e42p" style="left:160px;top:910px;opacity:1"><div style="animation:${A('drive47', 1.0, 0)}">${CAR48}</div></div>
  <div class="stamp" style="top:1310px;--r:-6deg;font-size:80px;white-space:nowrap;border-color:var(--warn);color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);box-shadow:0 0 60px rgba(249,199,24,.35);animation:${A('pop', .5, W(3) - .1, BOUNCE)}">A CORREIA</div>
</div></div>`;

// CENA 2: 1.0 aspirado ou turbo, 3 cilindros, correia dentada
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:150px;font-size:96px;line-height:1.06">${words('Motor 1.0', W(6), .16)}</div>
  <div class="e48duo" style="top:300px">
    <div class="e48t" style="animation:${A('popb', .45, W(6), BOUNCE)}"><b>MPI</b><small>aspirado</small></div>
    <div class="e48t tb" style="animation:${A('popb', .45, W(8), BOUNCE)}"><b>TSI</b><small>turbo</small></div>
  </div>
  <div class="e42p" style="left:130px;top:520px;animation:${A('stIn', .5, W(10))}"><div style="transform:scale(.8);transform-origin:410px 0">${ENG3}</div></div>
  ${[0,1,2].map(k => num(k + 1, 272 + k * 88, 984, W(14) + k * .16)).join('')}
  <div class="abs" style="left:0;right:0;top:1300px;text-align:center;white-space:nowrap">${pill('wa', '⚙️ Correia dentada', W(18) - .1, 46)}</div>
</div></div>`;

// CENA 3: dura mais: 120.000 km ou 4 anos e meio
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:190px;font-size:100px;line-height:1.06">${words('Dura mais', W(23), .16)}<br>${neonWords('que a comum', W(25), .14)}</div>
  <div class="abs" style="left:0;right:0;top:500px;text-align:center;font-size:44px;font-weight:700;color:var(--muted);animation:${A('fade', .4, W(29))}">Troca a cada</div>
  <div class="e42card" style="left:110px;top:600px;animation:${A('popb', .45, W(33) - .1, BOUNCE)}"><em>🛣️</em><b style="font-size:52px">120.000 km</b></div>
  <div class="e42ou" style="top:715px;animation:${A('fade', .3, W(34))}">OU</div>
  <div class="e42card" style="left:610px;top:600px;animation:${A('popb', .45, W(35) - .1, BOUNCE)}"><em>📅</em><b style="font-size:52px">4,5 anos</b></div>
  <div class="abs" style="left:0;right:0;top:1000px;text-align:center;white-space:nowrap">${pill('ok', '✅ O que vier primeiro', W(36), 44)}</div>
  <div class="e47src" style="top:1150px;opacity:0;animation:${A('fade', .4, W(36))}">Prazo da fabricante para os motores 1.0 EA211, em uso normal (revista O Mecânico)</div>
</div></div>`;

// CENA 4: rodou pesado, cai pela metade
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:170px;font-size:100px;line-height:1.06">${words('Roda pesado?', W(43), .16)}<br><span class="w red" style="animation:${A('word', .55, W(53))}">Cai</span> <span class="w red" style="animation:${A('word', .55, W(53) + .12)}">pela</span> <span class="w red" style="animation:${A('word', .55, W(54))}">metade</span></div>
  <div class="abs" style="left:0;right:0;top:470px;text-align:center;white-space:nowrap">${pill('wa', '🚕 Aplicativo', W(46) - .1, 40, 20)}${pill('wa', '💨 Muita poeira', W(48) - .1, 40)}</div>
  ${lab(660, 'Uso normal: 120.000 km ou 4,5 anos', W(43) + .2)}
  ${bar(730, 1, '#3ac7ff', W(44), 1)}
  ${lab(880, 'Uso pesado: 60.000 km ou 2,5 anos', W(51), 'var(--bad)')}
  ${bar(950, .5, '#f94144', W(53), .8)}
  <div class="e43q" style="top:1100px;color:var(--bad);text-shadow:0 0 40px rgba(249,65,68,.5);animation:${A('popb', .45, W(54), BOUNCE)}">÷ 2</div>
</div></div>`;

// CENA 5: no turbo, bloco de alumínio, não aceita retífica; óleo certo
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:150px;font-size:92px;line-height:1.06">${words('No turbo:', W(56), .16)}<br>${neonWords('bloco de alumínio', W(59), .14)}</div>
  <div class="e42p" style="left:110px;top:400px;animation:${A('stIn', .5, T.s5[0] + .05)}">${BLOCK}</div>
  <div class="e48lbl" style="left:150px;top:470px;animation:${A('popb', .4, W(62), BOUNCE)}">ALUMÍNIO</div>
  <div class="e48lbl y" style="left:700px;top:430px;animation:${A('popb', .4, W(57), BOUNCE)}">TURBO</div>
  <div class="stamp" style="top:1000px;--r:-5deg;font-size:62px;white-space:nowrap;animation:${A('pop', .5, W(64) - .1, BOUNCE)}">NÃO ACEITA RETÍFICA</div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center;white-space:nowrap">${pill('ok', '🛢️ Óleo certo, sempre', W(67) - .1, 48)}</div>
</div></div>`;

// CENA 6: manda pra quem tem Polo
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:100px;line-height:1.06">${words('Manda pra quem', W(70), .1)}<br>${neonWords('tem Polo', W(73), .12)}</div>
  <div class="e42send" style="top:600px;animation:${A('fly42', 1.4, W(70))}">📤</div>
  <div class="e42chat" style="top:940px;animation:${A('stIn', .5, W(71))}">Seu Polo já trocou a correia? Olha isso 👀</div>
</div></div>`;

// CENA 7: o seu já trocou? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:240px;font-size:100px;line-height:1.06">${words('O seu já', W(76), .12)}<br>${neonWords('trocou a correia?', W(79), .12)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap">${pill('ok', '✅ Já troquei', W(81), 44, 30)}${pill('wa', '⏳ Ainda não', W(81) + .25, 44)}</div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(82) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
