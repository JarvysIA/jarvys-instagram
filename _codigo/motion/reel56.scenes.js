// reel 56 "Vai pegar estrada no Ano-Novo? 3 coisas que dão multa" (série Na véspera). Voz acelerada 1,06x: tempos já divididos.
const VO = 0.5;
const W0 = [["Vai", 0.0, 0.151], ["pegar", 0.226, 0.377], ["estrada", 0.528, 0.83], ["no", 0.868, 0.906], ["Ano-Novo?", 0.943, 1.66], ["Três", 1.887, 2.113], ["coisas", 2.189, 2.491], ["que", 2.528, 2.566], ["dão", 2.642, 2.792], ["multa", 2.868, 3.245], ["e", 3.283, 3.321], ["muita", 3.472, 3.774], ["gente", 3.849, 4.075], ["esquece.", 4.151, 4.679], ["1:", 5.057, 5.66], ["em", 5.698, 5.736], ["rodovia", 5.811, 6.113], ["de", 6.189, 6.264], ["pista", 6.34, 6.566], ["simples,", 6.642, 7.245], ["farol", 7.321, 7.472], ["baixo", 7.547, 7.849], ["aceso", 8.038, 8.264], ["de", 8.302, 8.377], ["dia,", 8.453, 8.981], ["se", 9.019, 9.057], ["o", 9.094, 9.132], ["seu", 9.17, 9.283], ["carro", 9.358, 9.585], ["não", 9.66, 9.811], ["tem", 9.887, 10.038], ["luz", 10.075, 10.189], ["diurna.", 10.264, 11.019], ["2:", 11.094, 11.849], ["cinto", 11.887, 12.226], ["em", 12.34, 12.453], ["todo", 12.566, 12.679], ["mundo,", 12.755, 13.208], ["inclusive", 13.509, 13.811], ["no", 13.849, 13.887], ["banco", 13.962, 14.113], ["de", 14.189, 14.264], ["trás.", 14.34, 14.755], ["É", 14.868, 14.906], ["multa", 14.943, 15.17], ["grave,", 15.245, 15.849], ["por", 15.925, 16.0], ["passageiro.", 16.113, 16.906], ["3:", 16.981, 17.66], ["criança", 17.736, 18.038], ["no", 18.075, 18.113], ["banco", 18.189, 18.34], ["de", 18.415, 18.491], ["trás,", 18.566, 19.019], ["na", 19.057, 19.094], ["cadeirinha", 19.17, 19.623], ["certa", 19.774, 20.075], ["pra", 20.151, 20.226], ["idade.", 20.415, 20.906], ["Essa", 21.019, 21.17], ["é", 21.208, 21.283], ["gravíssima.", 21.434, 22.34], ["Salva", 22.453, 22.792], ["e", 22.83, 22.868], ["manda", 23.019, 23.245], ["pra", 23.283, 23.321], ["quem", 23.358, 23.472], ["vai", 23.509, 23.623], ["viajar.", 23.698, 24.377], ["Você", 24.491, 24.604], ["já", 24.642, 24.729], ["levou", 24.78, 24.906], ["alguma", 24.981, 25.208], ["dessas?", 25.321, 25.887], ["Comenta", 25.925, 26.189], ["aí.", 26.226, 26.642]];
const BR = [0, 5, 10, 14, 20, 25, 33, 38, 43, 48, 54, 59, 62, 69, 74];
const T = {total: 30.5, s1:[0,5.4], s2:[5.4,11.45], s3:[11.45,17.3], s4:[17.3,22.75], s5:[22.75,24.85], s6:[24.85,27.6], s7:[27.6,30.5], breaks: BR};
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
const prog = (n) => `<div class="e50prog">${[1,2,3].map(k => `<i class="${k < n ? 'ok' : (k === n ? 'cur' : '')}">${k < n ? '✓' : k}</i>`).join('')}</div>`;
// carro de lado (desenho nosso, sem marca), do reel 47
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${WH(190) + WH(586)}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
// estrada vista de cima: pista simples, uma faixa pra cada lado
const ROADTOP = `<svg width="900" height="230" viewBox="0 0 900 230">
 <rect x="0" y="10" width="900" height="210" rx="20" fill="#2a3442"/>
 <path d="M0 22 H900 M0 208 H900" stroke="#e9eef3" stroke-width="8"/>
 <path class="e56dash" d="M-60 115 H960" stroke="#f9c718" stroke-width="10" stroke-dasharray="70 50"/>
 <text x="180" y="82" font-family="Inter" font-weight="800" font-size="56" fill="#cfe0ee">➜</text>
 <text x="660" y="182" font-family="Inter" font-weight="800" font-size="56" fill="#cfe0ee" transform="rotate(180 690 165)">➜</text>
</svg>`;
// carro visto de cima, com 4 bancos e o cinto aparecendo em cada um
const SEAT = (x, y, at, back) => `<g><rect x="${x}" y="${y}" width="150" height="170" rx="30" fill="${back ? 'rgba(249,199,24,.16)' : 'rgba(58,199,255,.14)'}" stroke="${back ? '#f9c718' : '#3ac7ff'}" stroke-width="6"/>
 <circle cx="${x + 75}" cy="${y + 58}" r="34" fill="#e8c9a6"/><rect x="${x + 30}" y="${y + 92}" width="90" height="60" rx="24" fill="#97a7b7"/>
 <path class="e56belt" style="animation-delay:${at}s" d="M${x + 22} ${y + 92} L${x + 128} ${y + 160}" stroke="#41d686" stroke-width="14" stroke-linecap="round"/></g>`;
const CABIN = (a1, a2) => `<svg width="560" height="760" viewBox="0 0 560 760" style="overflow:visible">
 <rect x="20" y="20" width="520" height="720" rx="120" fill="rgba(201,211,221,.08)" stroke="#d9e2ea" stroke-width="10"/>
 <path d="M90 140 Q280 70 470 140" stroke="#7fb6dc" stroke-width="14" fill="none" stroke-linecap="round"/>
 <text x="280" y="120" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#7fb6dc">FRENTE</text>
 ${SEAT(90, 190, a1)}${SEAT(320, 190, a1 + .2)}${SEAT(90, 450, a2, true)}${SEAT(320, 450, a2 + .2, true)}
 <text x="280" y="700" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="#f9c718">BANCO DE TRÁS</text>
</svg>`;
// cadeirinha de lado, com a criança e o cinto
const CHAIR = `<svg width="440" height="520" viewBox="0 0 440 520" style="overflow:visible">
 <rect x="40" y="440" width="360" height="40" rx="18" fill="#2a3442" stroke="#97a7b7" stroke-width="6"/>
 <path d="M90 440 L90 120 Q90 50 160 50 L260 50 Q300 50 300 90 L300 250 L360 260 Q390 266 390 300 L390 440Z" fill="rgba(58,199,255,.16)" stroke="#3ac7ff" stroke-width="10" stroke-linejoin="round"/>
 <circle cx="200" cy="150" r="56" fill="#e8c9a6"/>
 <path d="M150 220 H260 Q290 220 290 250 V330 H330 Q350 330 350 350 V390 H180 Q150 390 150 360Z" fill="#f9c718"/>
 <path class="e56belt" style="animation-delay:${W(55)}s" d="M150 220 L300 380 M260 220 L180 380" stroke="#41d686" stroke-width="14" stroke-linecap="round"/>
</svg>`;
let h = '';

// CENA 1: gancho, carro na estrada e as 3 coisas que dão multa
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie vesp"><span>NA VÉSPERA</span></div>
  <div class="hd c" style="top:290px;font-size:104px;line-height:1.04;white-space:nowrap">${still('Vai pegar estrada')}<br>${still('no Ano-Novo?', 'neon')}</div>
  <div class="e42p" style="left:160px;top:640px;opacity:1"><div style="animation:${A('drive47', 1.0, 0)}">
    <div class="e50gift" style="left:300px;top:-90px">🎆</div>${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
  <div class="e50road" style="top:1000px"></div>
  ${center(1100, pill('bad', '🚨 3 coisas que dão multa', W(5) - .05, 50))}
  ${center(1220, pill('wa', '😬 e muita gente esquece', W(11) - .05, 42))}
</div></div>`;

// CENA 2: 1, farol baixo de dia em rodovia de pista simples
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  ${prog(1)}
  <div class="hd c" style="top:290px;font-size:92px;line-height:1.04;white-space:nowrap">${words('Farol baixo', T.s2[0] + .15, .14)}<br>${neonWords('aceso de dia', W(22) - .1, .14)}</div>
  <div class="e42p" style="left:90px;top:540px;animation:${A('popb', .5, W(16) - .1, BOUNCE)}">${ROADTOP}</div>
  ${center(790, pill('wa', '🛣️ Rodovia de pista simples', W(18), 44))}
  <div class="e42p" style="left:120px;top:870px;transform:scale(.8);transform-origin:left top;opacity:1"><div style="animation:${A('drive47', .9, T.s2[0] + .3)}">
    <div class="e56beam" style="animation-delay:${W(22)}s"></div>${CAR('#d9e2ea', 'rgba(201,211,221,.14)')}</div></div>
  ${center(1220, pill('ok', '💡 Sem luz diurna? Liga o farol', W(29) - .1, 42))}
</div></div>`;

// CENA 3: 2, cinto em todo mundo, inclusive atrás
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  ${prog(2)}
  <div class="hd c" style="top:290px;font-size:92px;line-height:1.04;white-space:nowrap">${words('Cinto em', T.s3[0] + .15, .14)} ${neonWords('todo mundo', W(36), .14)}</div>
  <div class="e42p" style="left:321px;top:420px;animation:${A('popb', .5, T.s3[0] + .2, BOUNCE)}"><div style="transform:scale(.78);transform-origin:left top">${CABIN(W(35), W(40))}</div></div>
  ${center(1130, pill('wa', '👀 Inclusive no banco de trás', W(38) - .1, 42))}
  ${center(1250, pill('bad', '🚨 Multa grave, por passageiro', W(44) - .1, 42))}
</div></div>`;

// CENA 4: 3, criança no banco de trás, na cadeirinha certa
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  ${prog(3)}
  <div class="hd c" style="top:290px;font-size:90px;line-height:1.04;white-space:nowrap">${words('Criança atrás,', T.s4[0] + .15, .14)}<br>${neonWords('na cadeirinha certa', W(54), .14)}</div>
  <div class="e42p" style="left:320px;top:470px;animation:${A('popb', .5, T.s4[0] + .3, BOUNCE)}"><div style="position:relative">${CHAIR}</div></div>
  ${center(1010, pill('ok', '👶 Do tamanho certo pra idade', W(57) - .1, 42))}
  <div class="stamp" style="left:540px;top:1240px;--r:-5deg;font-size:90px;white-space:nowrap;animation:${A('pop', .5, W(61) - .1, BOUNCE)}">GRAVÍSSIMA</div>
</div></div>`;

// CENA 5: salva e manda pra quem vai viajar
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Salva e manda', W(62), .1)}<br>${neonWords('pra quem vai viajar', W(65), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.2, T.s5[0] + .1)}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(66))}">Vai pegar estrada? Olha isso 🚗</div>
</div></div>`;

// CENA 6: já levou alguma dessas? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('Já levou', W(70), .12)}<br>${neonWords('alguma dessas?', W(72), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(73) + .1, BOUNCE)}">😅 Já levei</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(73) + .35, BOUNCE)}">✅ Nunca</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(74) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 7: fecho com a logo grande
const F = T.s7[0];
h += `<div class="scene" style="${sceneStyle(T.s7, true)}"><div class="cam" style="${camStyle(T.s7)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
