// reel 59 "Vai deixar o carro parado nas férias? Faz isso antes" (série Na véspera). Voz sem acelerar.
const VO = 0.5;
const W0 = [["Vai", 0, 0.16], ["viajar", 0.24, 0.64], ["e", 0.68, 0.72], ["deixar", 0.76, 1.04], ["o", 1.08, 1.12], ["carro", 1.2, 1.36], ["parado", 1.48, 1.76], ["nas", 1.88, 2], ["férias?", 2.04, 2.68], ["Faz", 2.88, 3.12], ["isso", 3.2, 3.36], ["antes.", 3.44, 4.12], ["1:", 4.32, 4.88], ["enche", 4.96, 5.12], ["o", 5.2, 5.28], ["tanque,", 5.4, 5.84], ["pra", 5.88, 5.92], ["juntar", 6, 6.32], ["menos", 6.4, 6.56], ["umidade.", 6.64, 7.52], ["2:", 7.6, 8.32], ["mais", 8.36, 8.48], ["de", 8.56, 8.64], ["20", 8.72, 8.88], ["dias", 8.96, 9.12], ["parado?", 9.2, 9.92], ["Desliga", 10, 10.4], ["o", 10.44, 10.48], ["cabo", 10.52, 10.72], ["negativo", 10.8, 11.28], ["da", 11.32, 11.36], ["bateria.", 11.44, 12.24], ["3:", 12.32, 12.96], ["em", 13, 13.04], ["garagem", 13.12, 13.52], ["plana,", 13.56, 14.08], ["deixa", 14.12, 14.32], ["engatado", 14.4, 14.88], ["e", 14.96, 15.04], ["sem", 15.16, 15.28], ["freio", 15.36, 15.52], ["de", 15.56, 15.6], ["mão,", 15.68, 16], ["pra", 16.08, 16.16], ["lona", 16.2, 16.48], ["não", 16.52, 16.72], ["colar.", 16.8, 17.36], ["4:", 17.4, 18], ["calibra", 18.12, 18.4], ["o", 18.44, 18.48], ["pneu", 18.56, 18.8], ["na", 18.88, 18.96], ["pressão", 19.16, 19.36], ["máxima", 19.44, 19.76], ["do", 19.8, 19.84], ["manual.", 20.04, 20.56], ["Na", 20.64, 20.72], ["volta,", 20.8, 21.28], ["recalibra.", 21.4, 22.24], ["Manda", 22.32, 22.48], ["pra", 22.52, 22.56], ["quem", 22.6, 22.72], ["vai", 22.773, 22.88], ["viajar.", 22.96, 23.68], ["E", 23.72, 23.76], ["o", 23.8, 23.84], ["seu,", 23.92, 24.4], ["vai", 24.427, 24.48], ["ficar", 24.56, 24.72], ["parado?", 24.8, 25.44], ["Comenta", 25.52, 25.84], ["aí.", 25.88, 26.32]];
const BR = [0, 9, 12, 20, 26, 32, 36, 43, 47, 52, 56, 59, 64, 70];
const T = {total: 29.8, s1:[0,4.75], s2:[4.75,8.0], s3:[8.0,12.7], s4:[12.7,17.8], s5:[17.8,22.7], s6:[22.7,24.15], s7:[24.15,26.9], s8:[26.9,29.8], breaks: BR};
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
// barra de progresso 1 a 5 (n = item atual)
const prog = (n) => `<div class="e50prog">${[1,2,3,4].map(k => `<i class="${k < n ? 'ok' : (k === n ? 'cur' : '')}">${k < n ? '✓' : k}</i>`).join('')}</div>`;
// carro de lado (desenho nosso, sem marca), do reel 47
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${WH(190) + WH(586)}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;

// garagem com o carro dentro
const GARAGE = `<svg width="900" height="520" viewBox="0 0 900 520" style="overflow:visible">
 <path d="M40 200 L450 30 L860 200 V500 H40Z" fill="rgba(201,211,221,.06)" stroke="#7fb6dc" stroke-width="10" stroke-linejoin="round"/>
 <rect x="120" y="220" width="660" height="280" rx="10" fill="rgba(11,22,38,.9)" stroke="#36506a" stroke-width="6"/>
 <path class="e59door" d="M120 220 H780 V500 H120Z" fill="url(#gd59)"/>
 <defs><pattern id="gd59" width="660" height="40" patternUnits="userSpaceOnUse"><rect width="660" height="40" fill="#2a3d52"/><rect y="34" width="660" height="6" fill="#1a2838"/></pattern></defs>
</svg>`;
// tanque de combustível enchendo
const TANK = (at) => `<svg width="560" height="420" viewBox="0 0 560 420" style="overflow:visible">
 <rect x="30" y="60" width="440" height="320" rx="60" fill="rgba(11,22,38,.8)" stroke="#d9e2ea" stroke-width="12"/>
 <clipPath id="tk59"><rect x="36" y="66" width="428" height="308" rx="54"/></clipPath>
 <g clip-path="url(#tk59)"><rect class="e59fill" style="animation-delay:${at}s" x="36" y="66" width="428" height="308" fill="#f9c718" opacity=".85"/></g>
 <rect x="470" y="120" width="60" height="50" rx="12" fill="#97a7b7"/>
 <text x="250" y="250" text-anchor="middle" font-family="Inter" font-weight="800" font-size="72" fill="#0b1626" class="e59full" style="animation-delay:${at + 1.2}s">CHEIO</text>
</svg>`;
// bateria com o cabo negativo saindo
const BATT = (at) => `<svg width="620" height="460" viewBox="0 0 620 460" style="overflow:visible">
 <rect x="40" y="140" width="540" height="300" rx="30" fill="#1f2d3d" stroke="#d9e2ea" stroke-width="12"/>
 <rect x="110" y="100" width="90" height="50" rx="10" fill="#e8f1f8"/><rect x="420" y="100" width="90" height="50" rx="10" fill="#e8f1f8"/>
 <text x="465" y="300" text-anchor="middle" font-family="Inter" font-weight="800" font-size="120" fill="#ff6b6b">+</text>
 <text x="155" y="300" text-anchor="middle" font-family="Inter" font-weight="800" font-size="120" fill="#7fb6dc">−</text>
 <path d="M465 100 V20 H620" stroke="#f94144" stroke-width="22" fill="none" stroke-linecap="round"/>
 <g class="e59cable" style="animation-delay:${at}s"><path d="M155 100 V20 H0" stroke="#3a3f47" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="120" y="78" width="70" height="36" rx="8" fill="#97a7b7"/></g>
</svg>`;
// alavanca do freio de mão com X
const LEVER = (at) => `<svg width="560" height="460" viewBox="0 0 560 460" style="overflow:visible">
 <rect x="60" y="360" width="440" height="60" rx="20" fill="#2a3442" stroke="#97a7b7" stroke-width="6"/>
 <g style="transform-origin:120px 380px" class="e59lev"><rect x="100" y="150" width="60" height="240" rx="28" fill="#d9e2ea" transform="rotate(32 130 380)"/>
 <rect x="94" y="130" width="72" height="90" rx="30" fill="#3a3f47" transform="rotate(32 130 380)"/></g>
 <g class="e59x" style="animation-delay:${at}s"><path d="M300 120 L500 320 M500 120 L300 320" stroke="#f94144" stroke-width="34" stroke-linecap="round"/></g>
</svg>`;
// pneu com manômetro
const TYRE59 = (at) => `<svg width="760" height="460" viewBox="0 0 760 460" style="overflow:visible">
 <g class="e59spin"><circle cx="220" cy="230" r="200" fill="#1b2430" stroke="#0b1626" stroke-width="10"/>
 ${Array.from({length: 16}, (_, k) => `<rect x="214" y="34" width="12" height="44" rx="4" fill="#3a4656" transform="rotate(${k * 22.5} 220 230)"/>`).join('')}
 <circle cx="220" cy="230" r="110" fill="#97a7b7"/><circle cx="220" cy="230" r="30" fill="#5d7186"/></g>
 <circle cx="580" cy="200" r="150" fill="#0b1626" stroke="#d9e2ea" stroke-width="12"/>
 <path d="M470 270 A120 120 0 1 1 690 270" stroke="#2a3d52" stroke-width="18" fill="none"/>
 <path d="M650 110 A120 120 0 0 1 690 270" stroke="#41d686" stroke-width="18" fill="none"/>
 <g class="e59ndl" style="animation-delay:${at}s;transform-origin:580px 200px"><path d="M580 200 L580 90" stroke="#f9c718" stroke-width="12" stroke-linecap="round"/></g>
 <circle cx="580" cy="200" r="18" fill="#f9c718"/>
 <text x="580" y="320" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#cfe0ee">PSI</text>
</svg>`;
let h = '';

// CENA 1: gancho, carro parado na garagem nas férias
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie vesp"><span>NA VÉSPERA</span></div>
  <div class="hd c" style="top:290px;font-size:100px;line-height:1.04;white-space:nowrap">${still('Carro parado')}<br>${still('nas férias?', 'neon')}</div>
  <div class="e42p" style="left:90px;top:560px;opacity:1">${GARAGE}</div>
  <div class="e42p" style="left:230px;top:820px;opacity:1"><div style="transform:scale(.82);transform-origin:left top">${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  <div class="e50gift" style="left:800px;top:520px">🏖️</div>
  ${center(1150, pill('wa', '✅ Faz isso antes de viajar', W(9) - .05, 48))}
</div></div>`;

// CENA 2: 1, enche o tanque
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  ${prog(1)}
  <div class="hd c" style="top:290px;font-size:100px;line-height:1.04;white-space:nowrap">${words('Enche', T.s2[0] + .15, .14)} ${neonWords('o tanque', W(14), .14)}</div>
  <div class="e42p" style="left:260px;top:470px;animation:${A('popb', .5, T.s2[0] + .2, BOUNCE)}">${TANK(W(13))}</div>
  ${center(1000, pill('ok', '💧 Junta menos umidade', W(17) - .1, 48))}
</div></div>`;

// CENA 3: 2, desliga o cabo negativo da bateria
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  ${prog(2)}
  <div class="hd c" style="top:290px;font-size:92px;line-height:1.04;white-space:nowrap">${words('Desliga o', T.s3[0] + .15, .14)}<br>${neonWords('cabo negativo', T.s3[0] + .5, .14)}</div>
  ${center(510, pill('wa', '📅 Mais de 20 dias parado?', W(21) - .1, 44))}
  <div class="e42p" style="left:230px;top:740px;animation:${A('popb', .5, T.s3[0] + .3, BOUNCE)}">${BATT(W(29))}</div>
  ${center(1250, pill('ok', '📘 Confere antes no manual', W(29) + .2, 42))}
</div></div>`;

// CENA 4: 3, garagem plana, engatado e sem freio de mão
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  ${prog(3)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04;white-space:nowrap">${words('Sem freio', T.s4[0] + .15, .14)}<br>${neonWords('de mão', T.s4[0] + .5, .14)}</div>
  ${center(530, pill('wa', '🏠 Em garagem plana', W(34) - .1, 44))}
  <div class="e42p" style="left:260px;top:650px;animation:${A('popb', .5, T.s4[0] + .3, BOUNCE)}">${LEVER(W(39))}</div>
  ${center(1110, pill('ok', '⚙️ Deixa engatado', W(37) - .1, 44))}
  ${center(1240, pill('bad', '🛑 Pra lona não colar', W(44) - .1, 44))}
</div></div>`;

// CENA 5: 4, pneu na pressão máxima do manual; na volta, recalibra
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  ${prog(4)}
  <div class="hd c" style="top:290px;font-size:84px;line-height:1.06;white-space:nowrap">${words('Pneu na pressão', T.s5[0] + .15, .12)}<br>${neonWords('máxima do manual', W(53) - .1, .12)}</div>
  <div class="e42p" style="left:160px;top:560px;animation:${A('popb', .5, T.s5[0] + .3, BOUNCE)}">${TYRE59(W(52))}</div>
  ${center(1110, pill('wa', '↩️ Na volta, recalibra', W(56) - .1, 48))}
</div></div>`;

// CENA 6: manda pra quem vai viajar
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', T.s6[0] + .1, .1)}<br>${neonWords('vai viajar', W(62), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.1, T.s6[0] + .1)}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, T.s6[0] + .4)}">Vai viajar? Faz isso antes 🚗</div>
</div></div>`;

// CENA 7: e o seu, vai ficar parado? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('E o seu,', T.s7[0] + .1, .12)}<br>${neonWords('vai ficar parado?', W(67), .12)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(69) + .1, BOUNCE)}">🏖️ Vai ficar</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(69) + .35, BOUNCE)}">🚗 Vou de carro</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(70) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
