// reel 50 "Vai viajar no Natal? 5 coisas antes de sair" (série Na véspera). Voz acelerada 1,06x: tempos já divididos.
const VO = 0.5;
const W0 = [["Vai", 0.0, 0.151], ["viajar", 0.226, 0.528], ["no", 0.566, 0.604], ["Natal?", 0.642, 1.245], ["Confere", 1.434, 1.811], ["5", 1.887, 2.113], ["coisas", 2.264, 2.642], ["antes", 2.717, 2.943], ["de", 2.981, 3.019], ["sair.", 3.094, 3.472], ["1:", 3.849, 4.377], ["calibra", 4.491, 4.792], ["os", 4.83, 4.906], ["pneus", 4.943, 5.208], ["frios,", 5.358, 5.887], ["com", 5.925, 5.962], ["a", 6.0, 6.038], ["pressão", 6.189, 6.34], ["de", 6.415, 6.491], ["carro", 6.566, 6.717], ["carregado", 6.792, 7.321], ["do", 7.358, 7.396], ["manual.", 7.472, 8.0], ["E", 8.151, 8.189], ["o", 8.226, 8.264], ["estepe", 8.302, 8.679], ["também.", 8.755, 9.057], ["2:", 9.434, 10.113], ["olha", 10.189, 10.34], ["o", 10.377, 10.415], ["nível", 10.491, 10.717], ["do", 10.792, 10.868], ["óleo", 10.943, 11.094], ["na", 11.17, 11.245], ["vareta.", 11.283, 11.774], ["3:", 12.151, 12.83], ["com", 12.906, 12.981], ["o", 13.007, 13.031], ["motor", 13.057, 13.283], ["frio,", 13.434, 13.887], ["o", 13.925, 13.962], ["líquido", 14.038, 14.34], ["do", 14.415, 14.453], ["arrefecimento.", 14.491, 15.547], ["4:", 15.585, 16.151], ["palhetas", 16.264, 16.83], ["e", 16.868, 16.906], ["todas", 17.132, 17.358], ["as", 17.434, 17.509], ["luzes", 17.585, 17.811], ["do", 17.887, 17.962], ["carro.", 18.075, 18.642], ["5:", 18.679, 19.245], ["triângulo,", 19.358, 19.925], ["macaco", 20.075, 20.528], ["e", 20.604, 20.679], ["chave", 20.755, 20.981], ["de", 21.057, 21.132], ["roda", 21.208, 21.358], ["no", 21.434, 21.509], ["porta-malas.", 21.585, 22.491], ["Salva", 22.642, 23.019], ["e", 23.094, 23.17], ["manda", 23.245, 23.472], ["pra", 23.509, 23.547], ["quem", 23.623, 23.698], ["vai", 23.774, 23.849], ["viajar.", 23.925, 24.604], ["E", 24.642, 24.679], ["você,", 24.755, 25.283], ["vai", 25.321, 25.434], ["pra", 25.509, 25.585], ["onde?", 25.736, 26.189], ["Comenta", 26.226, 26.491], ["aí.", 26.528, 26.943]];
const T = {total: 30.9, s1:[0,4.2], s2:[4.2,9.8], s3:[9.8,12.5], s4:[12.5,15.95], s5:[15.95,19.05], s6:[19.05,23.0], s7:[23.0,25.0], s8:[25.0,27.9], s9:[27.9,30.9],
  breaks: [0, 4, 7, 10, 15, 20, 23, 27, 31, 35, 40, 44, 47, 52, 54, 59, 61, 64, 68, 73]};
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
const prog = (n) => `<div class="e50prog">${[1,2,3,4,5].map(k => `<i class="${k < n ? 'ok' : (k === n ? 'cur' : '')}">${k < n ? '✓' : k}</i>`).join('')}</div>`;
// carro de lado (desenho nosso, sem marca), do reel 47
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${WH(190) + WH(586)}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
// pneu visto de lado, girando
const TYRE = `<svg width="440" height="440" viewBox="0 0 440 440"><g class="e50spin">
 <circle cx="220" cy="220" r="205" fill="#101c2c" stroke="#e8f1f8" stroke-width="12"/>
 ${[...Array(28).keys()].map(k => { const a = k * (360 / 28) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(220 + 182 * c).toFixed(1)} ${(220 + 182 * s).toFixed(1)} L${(220 + 204 * c).toFixed(1)} ${(220 + 204 * s).toFixed(1)}" stroke="#97a7b7" stroke-width="9"/>`; }).join('')}
 <circle cx="220" cy="220" r="128" fill="rgba(58,199,255,.1)" stroke="#3ac7ff" stroke-width="9"/>
 ${[0,1,2,3,4].map(k => { const a = (k * 72 - 90) * Math.PI / 180; return `<circle cx="${(220 + 74 * Math.cos(a)).toFixed(1)}" cy="${(220 + 74 * Math.sin(a)).toFixed(1)}" r="12" fill="none" stroke="#fff" stroke-width="6"/>`; }).join('')}
 <circle cx="220" cy="220" r="34" fill="none" stroke="#fff" stroke-width="8"/>
 <rect x="330" y="160" width="24" height="40" rx="6" fill="#41d686"/>
</g></svg>`;
// vareta do óleo deitada: argola à esquerda, ponta à direita com MÍN e MÁX
const STICK = (at) => `<svg width="900" height="230" viewBox="0 0 900 230" style="overflow:visible">
 <circle cx="80" cy="115" r="62" fill="none" stroke="#f9c718" stroke-width="20"/>
 <rect x="138" y="100" width="720" height="30" rx="15" fill="#c9d6e2"/>
 <rect class="e50oil" style="animation-delay:${at}s" x="715" y="96" width="143" height="38" rx="16" fill="#d9a520" opacity=".95"/>
 <path d="M660 70 V160 M790 70 V160" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
 <text x="660" y="52" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="#ff9c9c">MÁX</text>
 <text x="790" y="52" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="#ff9c9c">MÍN</text>
</svg>`;
// reservatório do arrefecimento com MÍN e MÁX
const RES = (at) => `<svg width="420" height="470" viewBox="0 0 420 470" style="overflow:visible">
 <rect x="150" y="10" width="120" height="58" rx="14" fill="#f9c718"/>
 <rect x="60" y="62" width="300" height="380" rx="46" fill="rgba(255,255,255,.07)" stroke="#e8f1f8" stroke-width="10"/>
 <g class="e50lv" style="animation-delay:${at}s"><rect x="70" y="200" width="280" height="232" rx="38" fill="#ff5fa2" opacity=".75"/></g>
 <path d="M300 170 H372 M300 300 H372" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
 <text x="382" y="182" font-family="Inter" font-weight="800" font-size="36" fill="#fff">MÁX</text>
 <text x="382" y="312" font-family="Inter" font-weight="800" font-size="36" fill="#fff">MÍN</text>
</svg>`;
// para-brisa com a palheta indo e voltando
const GLASS = `<svg width="900" height="380" viewBox="0 0 900 380" style="overflow:visible">
 <path d="M150 40 H750 L860 330 H40Z" fill="rgba(58,199,255,.12)" stroke="#3ac7ff" stroke-width="10" stroke-linejoin="round"/>
 ${[[260,120],[520,90],[640,200],[330,240],[720,280],[200,300],[470,190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="rgba(255,255,255,.55)"/>`).join('')}
 <g class="e50wipe"><path d="M450 330 L450 60" stroke="#0b1626" stroke-width="18" stroke-linecap="round"/><path d="M450 330 L450 60" stroke="#e8f1f8" stroke-width="7" stroke-linecap="round"/></g>
 <circle cx="450" cy="330" r="18" fill="#e8f1f8"/>
</svg>`;
const LIGHT = (left, top, c, label, cls, at) => `<div class="e50lt ${cls}" style="left:${left}px;top:${top}px;--c:${c};animation:${A('popb', .45, at, BOUNCE)}"><b></b><span>${label}</span></div>`;
const TRI = `<svg width="170" height="160" viewBox="0 0 170 160"><path d="M85 12 L158 146 H12Z" fill="rgba(249,65,68,.15)" stroke="#f94144" stroke-width="14" stroke-linejoin="round"/><path d="M85 58 L118 120 H52Z" fill="none" stroke="#ffb3b3" stroke-width="6" stroke-linejoin="round"/></svg>`;
const JACK = `<svg width="190" height="160" viewBox="0 0 190 160"><rect x="20" y="138" width="150" height="16" rx="6" fill="#97a7b7"/><path d="M95 136 L45 80 L95 24 L145 80Z" fill="none" stroke="#f9c718" stroke-width="12" stroke-linejoin="round"/><path d="M45 80 H170" stroke="#e8f1f8" stroke-width="8" stroke-linecap="round"/><rect x="70" y="6" width="50" height="18" rx="5" fill="#97a7b7"/></svg>`;
const KEY = `<svg width="170" height="170" viewBox="0 0 170 170"><path d="M85 15 V155 M15 85 H155" stroke="#e8f1f8" stroke-width="16" stroke-linecap="round"/><circle cx="85" cy="15" r="13" fill="#3ac7ff"/><circle cx="85" cy="155" r="13" fill="#3ac7ff"/><circle cx="15" cy="85" r="13" fill="#3ac7ff"/><circle cx="155" cy="85" r="13" fill="#3ac7ff"/></svg>`;
let h = '';

// CENA 1: gancho, carro com presente no teto
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie vesp"><span>NA VÉSPERA</span></div>
  <div class="hd c" style="top:290px;font-size:122px;line-height:1.04;white-space:nowrap">${still('Vai viajar')}<br>${still('no Natal?', 'neon')}</div>
  <div class="e42p" style="left:160px;top:700px;opacity:1"><div style="animation:${A('drive47', 1.0, 0)}">
    <div class="e50gift" style="left:300px;top:-78px">🎁</div>${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  <div class="e50road" style="top:1070px"></div>
  ${center(1180, pill('ok', '✅ Confere 5 coisas antes de sair', W(4) - .05, 46))}
</div></div>`;

// CENA 2: 1, pneus frios, pressão de carro carregado e o estepe
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  ${prog(1)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04">${words('Calibra os', T.s2[0] + .15, .14)} ${neonWords('pneus frios', T.s2[0] + .45, .16)}</div>
  <div class="e42p" style="left:320px;top:500px;animation:${A('popb', .5, W(10), BOUNCE)}">${TYRE}</div>
  ${center(980, pill('wa', '📦 Pressão de carro carregado', W(19) - .2, 44))}
  ${center(1090, pill('ok', '📖 Tá no manual', W(22) - .2, 44))}
  <div class="stamp" style="top:1290px;--r:-5deg;font-size:96px;white-space:nowrap;border-color:var(--warn);color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);box-shadow:0 0 60px rgba(249,199,24,.35);animation:${A('pop', .5, W(25) - .1, BOUNCE)}">+ O ESTEPE</div>
</div></div>`;

// CENA 3: 2, óleo na vareta
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  ${prog(2)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04">${words('Nível do', T.s3[0] + .15, .12)}<br>${neonWords('óleo na vareta', T.s3[0] + .4, .12)}</div>
  <div class="e42p" style="left:90px;top:620px;animation:${A('stIn', .5, T.s3[0] + .1)}">${STICK(W(30))}</div>
  ${center(980, pill('ok', '✅ Entre o MÍN e o MÁX', W(32), 48))}
</div></div>`;

// CENA 4: 3, arrefecimento com o motor frio
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  ${prog(3)}
  <div class="hd c" style="top:290px;font-size:92px;line-height:1.04">${words('Líquido do', T.s4[0] + .2, .14)}<br>${neonWords('arrefecimento', T.s4[0] + .5, .1)}</div>
  <div class="e42p" style="left:300px;top:530px;animation:${A('popb', .5, T.s4[0] + .2, BOUNCE)}">${RES(W(41))}</div>
  ${center(1050, pill('ok', '❄️ Com o motor frio', W(38), 46))}
  ${center(1160, pill('bad', '🚫 Tampa nunca com o motor quente', W(43) + .3, 40))}
</div></div>`;

// CENA 5: 4, palhetas e luzes
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  ${prog(4)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04">${words('Palhetas', T.s5[0] + .15, .14)} ${neonWords('e luzes', W(46), .16)}</div>
  <div class="e42p" style="left:90px;top:480px;animation:${A('stIn', .5, T.s5[0] + .1)}">${GLASS}</div>
  ${LIGHT(130, 920, '#fff6c8', 'Farol', 'fix', W(49) - .1)}
  ${LIGHT(425, 920, '#ffb020', 'Seta', 'on', W(49) + .15)}
  ${LIGHT(720, 920, '#ff3b3b', 'Freio', 'fix', W(49) + .4)}
</div></div>`;

// CENA 6: 5, triângulo, macaco e chave de roda
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  ${prog(5)}
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.04">${words('No', T.s6[0] + .15, .14)} ${neonWords('porta-malas', T.s6[0] + .35, .14)}</div>
  <div class="e50kit" style="left:40px;top:560px;animation:${A('popb', .45, W(53) - .1, BOUNCE)}">${TRI}<b>Triângulo</b></div>
  <div class="e50kit" style="left:385px;top:560px;animation:${A('popb', .45, W(54) - .1, BOUNCE)}">${JACK}<b>Macaco</b></div>
  <div class="e50kit" style="left:730px;top:560px;animation:${A('popb', .45, W(56) - .1, BOUNCE)}">${KEY}<b style="font-size:36px">Chave de roda</b></div>
  ${center(1010, pill('ok', '✅ E o estepe calibrado', W(60) + .3, 44))}
</div></div>`;

// CENA 7: salva e manda pra quem vai viajar
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:240px;font-size:100px;line-height:1.06">${words('Salva e manda', W(61), .1)}<br>${neonWords('pra quem vai viajar', W(64), .1)}</div>
  <div class="e41send" style="top:620px;animation:${A('fly41', 1.4, W(62))}">📤</div>
  ${center(980, pill('wa', '📌 Salva', W(61), 46, 30) + pill('ok', '📲 Manda', W(63), 46))}
</div></div>`;

// CENA 8: e você, vai pra onde? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:240px;font-size:100px;line-height:1.06">${words('E você,', W(68), .12)}<br>${neonWords('vai pra onde?', W(70), .12)}</div>
  ${center(600, pill('wa', '🏖️ Praia', W(72) - .2, 44, 26) + pill('ok', '🏡 Família', W(72), 44))}
  ${center(730, pill('', '🏠 Fico em casa', W(72) + .2, 44).replace('pillx ', 'pillx ok '))}
  <div class="abs" style="left:0;right:0;top:920px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(73) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
