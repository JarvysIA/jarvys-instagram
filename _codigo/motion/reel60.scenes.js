// reel 60 Você faz isso todo dia: esquentar o motor parado antes de sair
const VO = 0.5;
const W0 = [["Você", 0, 0.24], ["deixa", 0.32, 0.48], ["o", 0.52, 0.56], ["carro", 0.64, 0.8], ["esquentando", 0.88, 1.36], ["parado", 1.52, 2], ["antes", 2.12, 2.24], ["de", 2.28, 2.32], ["sair?", 2.4, 2.96], ["Isso", 3.2, 3.4], ["é", 3.44, 3.52], ["coisa", 3.56, 3.76], ["do", 3.84, 3.92], ["tempo", 4, 4.16], ["do", 4.2, 4.24], ["afogador.", 4.32, 5.08], ["Com", 5.28, 5.36], ["injeção,", 5.44, 6.16], ["o", 6.24, 6.28], ["óleo", 6.32, 6.56], ["chega", 6.6, 6.8], ["lá", 6.88, 6.96], ["em", 7.04, 7.2], ["cima", 7.24, 7.44], ["em", 7.52, 7.6], ["poucos", 7.64, 7.92], ["segundos.", 8.04, 8.68], ["Liga,", 8.88, 9.44], ["espera", 9.6, 9.84], ["uns", 9.92, 10], ["20,", 10.08, 10.48], ["30", 10.52, 10.72], ["segundos", 10.8, 11.28], ["e", 11.36, 11.44], ["pode", 11.52, 11.68], ["sair.", 11.76, 12.28], ["Só", 12.48, 12.56], ["não", 12.64, 12.72], ["acelera", 12.8, 13.2], ["forte", 13.28, 13.68], ["nem", 13.76, 13.92], ["estica", 14.04, 14.32], ["o", 14.36, 14.4], ["giro", 14.48, 14.64], ["até", 14.76, 14.96], ["o", 15, 15.04], ["ponteiro", 15.08, 15.44], ["da", 15.48, 15.52], ["temperatura", 15.6, 16.16], ["começar", 16.28, 16.56], ["a", 16.6, 16.64], ["subir.", 16.72, 17.2], ["Rodar", 17.36, 17.68], ["só", 17.76, 17.92], ["trajeto", 17.96, 18.4], ["curto,", 18.48, 18.96], ["com", 19, 19.04], ["o", 19.08, 19.12], ["motor", 19.28, 19.44], ["frio,", 19.52, 20], ["é", 20.04, 20.08], ["uso", 20.16, 20.4], ["severo:", 20.48, 21.36], ["revisão", 21.44, 21.84], ["mais", 21.92, 22.16], ["cedo.", 22.28, 22.8], ["Manda", 22.88, 23.04], ["pra", 23.08, 23.12], ["quem", 23.2, 23.28], ["esquenta", 23.36, 23.6], ["o", 23.68, 23.76], ["carro", 23.84, 24], ["dez", 24.08, 24.24], ["minutos.", 24.32, 24.96], ["Você", 25.12, 25.36], ["faz", 25.44, 25.6], ["isso?", 25.68, 26.08], ["Comenta", 26.24, 26.56], ["aí.", 26.6, 27.04]];
const T = {total: 31, s1:[0,3.6], s2:[3.6,6.75], s3:[6.75,9.3], s4:[9.3,12.95], s5:[12.95,17.8], s6:[17.8,23.3], s7:[23.3,25.55], s8:[25.55,28.1], s9:[28.1,31],
  breaks: [0, 5, 9, 16, 20, 27, 30, 36, 41, 46, 52, 56, 61, 66, 69, 74, 77]};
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
const still = (txt, cls='') => txt.split(' ').map(w => `<span class="w ${cls}" style="opacity:1">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
// conta-giros (desenho nosso); cls: e52rev (acelerando) ou e52idle (marcha lenta)
const TACH = (cls) => `<svg width="420" height="420" viewBox="0 0 400 400">
 <circle cx="200" cy="200" r="180" fill="#0b1626" stroke="#e8f1f8" stroke-width="14"/>
 <path d="M ${200 + 150 * Math.cos(Math.PI * (-90 + 70) / 180)} ${200 + 150 * Math.sin(Math.PI * (-90 + 70) / 180)} A150 150 0 0 1 ${200 + 150 * Math.cos(Math.PI * (-90 + 120) / 180)} ${200 + 150 * Math.sin(Math.PI * (-90 + 120) / 180)}" stroke="#f94144" stroke-width="18" fill="none"/>
 ${Array.from({length: 9}, (_, k) => `<rect x="196" y="36" width="8" height="34" rx="4" fill="#97a7b7" transform="rotate(${-120 + k * 30} 200 200)"/><text x="${200 + 100 * Math.sin(Math.PI * (-120 + k * 30) / 180)}" y="${212 + -100 * Math.cos(Math.PI * (-120 + k * 30) / 180)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#e8f1f8">${k}</text>`).join('')}
 <g class="${cls}"><path d="M200 200 L200 56" stroke="#f9c718" stroke-width="12" stroke-linecap="round"/></g>
 <circle cx="200" cy="200" r="22" fill="#f9c718"/>
 <text x="200" y="300" text-anchor="middle" font-family="Orbitron" font-weight="700" font-size="28" fill="#97a7b7">RPM x1000</text>
</svg>`;
// cilindro em corte com pistão, vela e cárter embaixo (desenho nosso)
const CYLX = (drops, run) => `<svg width="620" height="900" viewBox="0 0 620 900" style="overflow:visible">
 <rect x="150" y="60" width="320" height="40" rx="10" fill="#5d6b7b"/>
 <rect x="290" y="10" width="40" height="70" rx="8" fill="#e8f1f8"/><rect x="300" y="80" width="20" height="30" fill="#c9d3dd"/>
 <path d="M160 100 V520 M460 100 V520" stroke="#97a7b7" stroke-width="20"/>
 <g class="e52pis"><rect x="176" y="330" width="268" height="120" rx="14" fill="#7f8c9a"/><path d="M180 350 H440 M180 372 H440" stroke="#5d6b7b" stroke-width="6"/><path d="M310 450 L290 600" stroke="#7f8c9a" stroke-width="34" stroke-linecap="round"/></g>
 <path d="M60 560 H560 V820 Q560 860 520 860 H100 Q60 860 60 820Z" fill="rgba(58,199,255,.06)" stroke="#97a7b7" stroke-width="10"/>
 <rect x="70" y="720" width="480" height="130" rx="18" class="e52oil"/>
 ${drops ? Array.from({length: 6}, (_, k) => `<circle cx="${210 + (k % 3) * 100}" cy="${170 + Math.floor(k / 3) * 70}" r="20" fill="#f9c718" class="e52drop" style="animation-delay:${(drops + k * .12).toFixed(2)}s"/>`).join('') : ''}
 ${run ? [0, 1, 2, 3].map(k => `<circle cx="${k < 2 ? 180 : 440}" cy="140" r="16" fill="#f9c718" class="e52run" style="animation-delay:${(run + k * .35).toFixed(2)}s"/>`).join('') : ''}
</svg>`;
const step = (n, em, b, s, top, at, ok) => `<div class="e52st" style="top:${top}px;animation:${A('stIn', .45, at)}"><i>${n}</i><em>${em}</em><div><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div>${ok ? `<u style="animation:${A('popb', .4, at + .4, BOUNCE)}">✓</u>` : ''}</div>`;

// carro de lado com fumacinha no escapamento (desenho nosso)
const CAR60 = (w = 640) => `<svg width="${w}" height="${w * 0.42}" viewBox="0 0 620 260">
  <path d="M40 190 L40 140 Q44 118 70 112 L170 104 L235 50 Q248 40 270 40 L400 40 Q422 40 436 54 L490 104 L568 116 Q596 122 600 150 L600 190 Z" fill="#3a8fd9"/>
  <path d="M250 58 L392 58 Q408 58 418 70 L452 104 L214 104 Z" fill="#0f2740" stroke="#9fd4ff" stroke-width="4"/>
  <path d="M330 58 V104" stroke="#3a8fd9" stroke-width="8"/>
  <rect x="560" y="138" width="34" height="16" rx="6" fill="#ffe08a"/><rect x="42" y="140" width="20" height="16" rx="5" fill="#f94144"/>
  <rect x="16" y="176" width="34" height="12" rx="5" fill="#7f8c9a"/>
  <circle cx="150" cy="196" r="50" fill="#1b1f24"/><circle cx="150" cy="196" r="22" fill="#97a7b7"/>
  <circle cx="490" cy="196" r="50" fill="#1b1f24"/><circle cx="490" cy="196" r="22" fill="#97a7b7"/>
</svg>`;
const PUFF = (n, x, y) => Array.from({length: n}, (_, i) => `<div class="e60puff" style="left:${x}px;top:${y}px;animation-delay:${(-1.2 + i * .4).toFixed(2)}s"></div>`).join('');
// motor em corte com o óleo subindo do cárter até o cabeçote
const ENG60 = (at) => `<svg width="560" height="700" viewBox="0 0 560 700" style="overflow:visible">
  <rect x="110" y="40" width="340" height="90" rx="18" fill="#5d6b7b"/>
  <rect x="130" y="130" width="300" height="300" rx="10" fill="#2a3644" stroke="#97a7b7" stroke-width="10"/>
  <rect x="190" y="230" width="180" height="90" rx="12" fill="#7f8c9a"/><path d="M280 320 L270 440" stroke="#7f8c9a" stroke-width="30" stroke-linecap="round"/>
  <path d="M60 470 H500 V620 Q500 660 460 660 H100 Q60 660 60 620Z" fill="rgba(58,199,255,.06)" stroke="#97a7b7" stroke-width="10"/>
  <rect x="70" y="560" width="420" height="90" rx="16" fill="#f9c718" opacity=".85"/>
  <rect x="470" y="80" width="26" height="480" rx="10" fill="#0b1626" stroke="#97a7b7" stroke-width="6"/>
  <rect x="474" y="84" width="18" height="472" rx="8" fill="#f9c718" class="e60up" style="animation-delay:${at}s"/>
  <path d="M470 90 H450" stroke="#f9c718" stroke-width="14" stroke-linecap="round" class="e60top" style="animation-delay:${(at + 1.1).toFixed(2)}s"/>
</svg>`;
// marcador de temperatura (desenho nosso)
const TEMP60 = () => `<svg width="380" height="230" viewBox="0 0 380 230">
  <path d="M40 200 A150 150 0 0 1 340 200" stroke="#e8f1f8" stroke-width="14" fill="none"/>
  <path d="M280 90 A150 150 0 0 1 340 200" stroke="#f94144" stroke-width="18" fill="none"/>
  <text x="34" y="226" font-family="Orbitron" font-weight="700" font-size="30" fill="#7fd0ff">C</text><text x="330" y="226" font-family="Orbitron" font-weight="700" font-size="30" fill="#f94144">H</text>
  <text x="190" y="170" text-anchor="middle" font-size="44">🌡️</text>
  <g class="e60needle"><path d="M190 200 L190 76" stroke="#f9c718" stroke-width="10" stroke-linecap="round"/></g>
  <circle cx="190" cy="200" r="18" fill="#f9c718"/>
</svg>`;
let h = '';

// CENA 1: gancho, carro parado esquentando
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie todo"><span>VOCÊ FAZ ISSO TODO DIA</span></div>
  <div class="hd c" style="top:280px;font-size:96px;line-height:1.06;white-space:nowrap">Esquentando o carro<br><span class="w neon" style="opacity:1">antes de sair?</span></div>
  <div class="abs" style="left:250px;top:700px;opacity:1">${CAR60()}</div>
  ${PUFF(5, 210, 790)}
  <div class="e60clock" style="top:1030px;opacity:1">⏱️ <span>parado há 10 min...</span></div>
  <div class="stamp" style="top:1290px;left:540px;--r:-7deg;font-size:110px;white-space:nowrap;animation:${A('pop', .5, W(8) + .05, BOUNCE)}">NÃO PRECISA</div>
</div></div>`;

// CENA 2: coisa do tempo do afogador
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:190px;font-size:92px;line-height:1.06">${words('Coisa do tempo', T.s2[0] + .15, .12)}<br>${neonWords('do afogador', W(14), .14)}</div>
  <div class="e52card old" style="left:80px;top:520px;animation:${A('stIn', .5, T.s2[0] + .3)}"><em>🕰️</em><b>ANTES</b><span>afogador</span><small>esquentava parado</small></div>
  <div class="e52card new" style="left:560px;top:520px;animation:${A('stIn', .5, W(16) - .1)}"><em>⚡</em><b>HOJE</b><span>injeção eletrônica</span><small>não precisa</small></div>
</div></div>`;

// CENA 3: o óleo chega lá em cima em poucos segundos
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:170px;font-size:90px;line-height:1.06;white-space:nowrap">${words('O óleo chega', W(18), .12)}<br>${neonWords('lá em cima', W(21), .14)}</div>
  <div class="e52cyl" style="left:240px;top:420px;animation:${A('stIn', .5, T.s3[0] + .15)}">${ENG60(W(20))}</div>
  <div class="e52lab" style="left:40px;top:470px;animation:${A('fade', .4, W(22) + .2)}">cabeçote ⬆️</div>
  <div class="e52lab" style="left:40px;top:1000px;animation:${A('fade', .4, W(19))}">🛢️ óleo<br>no cárter</div>
  <div class="abs" style="left:0;right:0;top:1250px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, W(25), BOUNCE)}">⏱️ Em poucos segundos</span></div>
</div></div>`;

// CENA 4: liga, espera 20 a 30 segundos e sai
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:170px;font-size:110px">${neonWords('O certo:', T.s4[0] + .1, .12)}</div>
  ${step('1', '🔑', 'Liga o carro', '', 400, W(27) - .1, true)}
  ${step('2', '⏱️', 'Espera 20 a 30 s', 'em marcha lenta', 620, W(28) - .1, true)}
  ${step('3', '🚗', 'Pode sair', '', 840, W(34) - .1, true)}
  <div class="e60sec" style="top:1080px;animation:${A('fade', .4, W(30) - .1)}"><b class="e60cnt"></b></div>
</div></div>`;

// CENA 5: sai maneiro, sem esticar o giro até o ponteiro subir
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:170px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Sai maneiro:', T.s5[0] + .1, .14)}<br>${neonWords('sem esticar o giro', W(40), .12)}</div>
  <div class="e52g" style="left:90px;top:470px;transform:scale(.9);transform-origin:0 0;animation:${A('fade', .4, W(38) - .2)}">${TACH('e52idle')}</div>
  <div class="e60x" style="left:120px;top:880px;animation:${A('popb', .45, W(39), BOUNCE)}">❌ pé embaixo</div>
  <div class="e60t" style="left:600px;top:530px;animation:${A('fade', .4, W(46) - .2)}">${TEMP60()}</div>
  <div class="e52lab" style="left:600px;top:800px;font-size:38px;animation:${A('fade', .4, W(48))}">até o ponteiro<br>começar a subir</div>
  <div class="abs" style="left:0;right:0;top:1250px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, W(51), BOUNCE)}">🐢 Leve nos primeiros minutos</span></div>
</div></div>`;

// CENA 6: trajeto curto com motor frio é uso severo
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:170px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Só trajeto curto', W(52), .12)}<br>${neonWords('e motor frio?', W(56), .12)}</div>
  <div class="e60c" style="top:450px;animation:${A('stIn', .45, W(54))}"><em>📍</em> Trajeto curto</div>
  <div class="e60plus" style="top:610px;animation:${A('fade', .3, W(56))}">+</div>
  <div class="e60c" style="top:700px;animation:${A('stIn', .45, W(58))}"><em>❄️</em> Motor frio</div>
  <div class="e60plus" style="top:860px;animation:${A('fade', .3, W(60))}">=</div>
  <div class="e60c bad" style="top:950px;animation:${A('popb', .5, W(61), BOUNCE)}"><em>⚠️</em> Uso severo</div>
  <div class="abs" style="left:0;right:0;top:1220px;text-align:center"><span class="pillx wa" style="position:relative;font-size:44px;animation:${A('popb', .45, W(63), BOUNCE)}">🔧 Revisão mais cedo</span></div>
</div></div>`;

// CENA 7: manda pra quem esquenta o carro dez minutos
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', W(66), .1)}<br>${neonWords('esquenta 10 minutos', W(69), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(66))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(68))}">Não precisa esquentar o carro tanto tempo 😅</div>
</div></div>`;

// CENA 8: você faz isso? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('Você', W(74), .12)}<br>${neonWords('faz isso?', W(75), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(76) + .1, BOUNCE)}">🔥 Faço</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(76) + .35, BOUNCE)}">🚗 Já saio</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(77) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
