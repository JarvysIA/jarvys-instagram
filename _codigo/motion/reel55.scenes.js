const VO = 0.5;
const W0 = [["Dono", 0, 0.28], ["de", 0.32, 0.4], ["Creta,", 0.44, 1.04], ["olha", 1.12, 1.28], ["isso.", 1.36, 1.92], ["No", 2.16, 2.24], ["Creta", 2.32, 2.56], ["da", 2.64, 2.72], ["primeira", 2.84, 3.04], ["geração,", 3.12, 3.84], ["o", 3.88, 3.92], ["ponto", 4, 4.24], ["mais", 4.32, 4.56], ["crítico,", 4.64, 5.12], ["segundo", 5.2, 5.44], ["o", 5.467, 5.493], ["AutoPapo,", 5.52, 6.24], ["é", 6.28, 6.32], ["o", 6.36, 6.4], ["arrefecimento:", 6.48, 7.76], ["ele", 7.84, 7.92], ["pode", 8, 8.16], ["ter", 8.24, 8.32], ["corrosão", 8.4, 8.96], ["antes", 9.12, 9.28], ["da", 9.36, 9.44], ["hora.", 9.52, 10], ["Então,", 10.24, 10.64], ["em", 10.88, 11.12], ["toda", 11.173, 11.28], ["revisão,", 11.36, 12.08], ["pede", 12.16, 12.32], ["pra", 12.4, 12.48], ["olharem", 12.52, 12.8], ["o", 12.84, 12.88], ["sistema.", 13.04, 13.6], ["Confere", 13.84, 14.16], ["o", 14.24, 14.28], ["nível", 14.32, 14.56], ["do", 14.6, 14.64], ["reservatório", 14.72, 15.36], ["com", 15.4, 15.44], ["o", 15.48, 15.52], ["motor", 15.68, 15.84], ["frio,", 16, 16.56], ["e", 16.6, 16.64], ["completa", 16.72, 17.2], ["só", 17.28, 17.44], ["com", 17.52, 17.6], ["o", 17.64, 17.68], ["líquido", 17.76, 18], ["indicado", 18.16, 18.48], ["no", 18.52, 18.56], ["manual.", 18.64, 19.36], ["Nunca", 19.4, 19.76], ["só", 19.92, 20], ["com", 20.08, 20.24], ["água.", 20.36, 20.96], ["E", 21.08, 21.2], ["nunca", 21.24, 21.6], ["abre", 21.68, 21.84], ["a", 21.92, 22], ["tampa", 22.08, 22.24], ["com", 22.32, 22.4], ["o", 22.427, 22.453], ["motor", 22.48, 22.72], ["quente.", 22.8, 23.68], ["Manda", 23.733, 23.84], ["pra", 23.92, 24], ["quem", 24.04, 24.16], ["tem", 24.24, 24.32], ["Creta.", 24.36, 25.04], ["O", 25.08, 25.12], ["seu", 25.2, 25.36], ["já", 25.4, 25.48], ["deu", 25.52, 25.6], ["problema?", 25.68, 26.4], ["Comenta", 26.44, 26.72], ["aí.", 26.76, 27.12]];
const T = {total: 31, s1:[0,2.6], s2:[2.6,8.3], s3:[8.3,10.6], s4:[10.6,14.2], s5:[14.2,19.8], s6:[19.8,21.5], s7:[21.5,24.1], s8:[24.1,25.5], s9:[25.5,28.1], s10:[28.1,31],
  breaks: [0, 5, 10, 14, 19, 23, 27, 31, 36, 41, 45, 50, 54, 58, 63, 67, 72, 77]};
T.words = W0.map(([w,a,b]) => [w, +(a+VO).toFixed(3), +(b+VO).toFixed(3)]);
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .55, s[0]), last ? '' : A('sceneOut', .45, s[1] - .45, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .55, at + i * step)}">${w}</span>`).join('');
const neonWords = (txt, at, step) => words(txt, at, step, 'neon');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
// SUV de lado (desenho nosso, sem marca), rodas girando
const WH55 = (cx) => `<g class="e54wh" style="transform-origin:${cx}px 262px"><circle cx="${cx}" cy="262" r="66" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 42} 262 H${cx + 42} M${cx} 220 V304" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="262" r="16" fill="#97a7b7"/></g>`;
const SUV = `<svg width="800" height="340" viewBox="0 0 800 340" style="overflow:visible">
 <path d="M40 244 L44 150 Q48 128 74 124 L190 112 L262 44 Q276 32 300 32 L600 32 Q624 32 640 50 L700 120 L740 132 Q766 140 766 172 L768 246 Q768 260 752 260 L56 260 Q38 260 40 244Z" fill="rgba(201,211,221,.16)" stroke="#d9e2ea" stroke-width="10" stroke-linejoin="round"/>
 <path d="M278 58 L214 112 H420 V58Z M446 58 V112 H672 L618 64 Q612 58 600 58Z" fill="rgba(58,199,255,.18)" stroke="#d9e2ea" stroke-width="6" stroke-linejoin="round"/>
 <path d="M270 22 H620" stroke="#d9e2ea" stroke-width="8" stroke-linecap="round"/>
 <rect x="44" y="214" width="720" height="16" rx="8" fill="rgba(201,211,221,.25)"/>
 ${WH55(180)}${WH55(624)}
 <rect x="736" y="150" width="30" height="22" rx="6" fill="#f9c718"/><rect x="40" y="150" width="20" height="26" rx="5" fill="#f94144"/>
</svg>`;
// radiador com aletas, mangueiras e liquido correndo; manchas de corrosao aparecendo
const RAD = (rustAt) => `<svg width="820" height="520" viewBox="0 0 820 520" style="overflow:visible">
 <rect x="110" y="40" width="600" height="70" rx="22" fill="#2a3442" stroke="#c9d3dd" stroke-width="10"/>
 <rect x="110" y="410" width="600" height="70" rx="22" fill="#2a3442" stroke="#c9d3dd" stroke-width="10"/>
 <rect x="130" y="110" width="560" height="300" fill="rgba(58,199,255,.06)" stroke="#97a7b7" stroke-width="8"/>
 ${Array.from({length: 13}, (_, i) => `<path d="M${160 + i * 41} 116 V404" stroke="#5d6b7b" stroke-width="8"/>`).join('')}
 <path d="M710 75 H790 V260" fill="none" stroke="#ff5fa2" stroke-width="26" stroke-linecap="round" opacity=".85"/>
 <path d="M110 445 H30 V300" fill="none" stroke="#ff5fa2" stroke-width="26" stroke-linecap="round" opacity=".85"/>
 <path d="M790 260 V90 H160 V440 H30" fill="none" stroke="#ffd1e6" stroke-width="8" stroke-dasharray="18 22" class="e55flow"/>
 ${rustAt == null ? '' : [[250,180,38],[470,250,52],[600,160,30],[340,330,44],[560,360,34],[200,380,26],[420,70,22],[640,445,24]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a0522d" opacity="0" class="e55rust" style="animation-delay:${(rustAt + i * .14).toFixed(2)}s"/>`).join('')}
</svg>`;
// reservatorio com MIN e MAX (do reel 50) e tampa amarela
const RES = (at) => `<svg width="420" height="470" viewBox="0 0 420 470" style="overflow:visible">
 <rect x="150" y="10" width="120" height="58" rx="14" fill="#f9c718"/>
 <rect x="60" y="62" width="300" height="380" rx="46" fill="rgba(255,255,255,.07)" stroke="#e8f1f8" stroke-width="10"/>
 <g class="e50lv" style="animation-delay:${at}s"><rect x="70" y="200" width="280" height="232" rx="38" fill="#ff5fa2" opacity=".75"/></g>
 <path d="M300 170 H372 M300 300 H372" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
 <text x="382" y="182" font-family="Inter" font-weight="800" font-size="36" fill="#fff">MÁX</text>
 <text x="382" y="312" font-family="Inter" font-weight="800" font-size="36" fill="#fff">MÍN</text>
</svg>`;
let h = '';

// CENA 1: gancho, dono de Creta
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie polo"><span>SEU MODELO</span></div>
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.06"><span class="w" style="opacity:1">Dono de</span></div>
  <div class="e47name" style="top:420px;opacity:1;font-size:210px;color:var(--neon);text-shadow:0 0 50px rgba(58,199,255,.55)">CRETA</div>
  <div class="hd c" style="top:650px;font-size:96px"><span class="w" style="opacity:1">olha isso 👀</span></div>
  <div style="position:absolute;left:140px;top:860px"><div style="animation:${A('drive47', 1.2, 0)}">${SUV}</div></div>
</div></div>`;

// CENA 2: 1a geracao, ponto mais critico segundo o AutoPapo: arrefecimento
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="abs" style="left:0;right:0;top:170px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, W(8) - .1, BOUNCE)}">🚙 Creta 1ª geração</span></div>
  <div class="hd c" style="top:330px;font-size:92px;line-height:1.06;white-space:nowrap">${words('O ponto', W(11), .12)}<br>${neonWords('mais crítico', W(12), .14)}</div>
  <div class="abs" style="left:0;right:0;top:555px;text-align:center"><span class="e48lbl" style="position:relative;animation:${A('fade', .4, W(14))}">segundo o AutoPapo</span></div>
  <div class="e55rad" style="top:660px;animation:${A('stIn', .5, W(17) - .3)}">${RAD(null)}</div>
  <div class="e55big" style="top:1180px;animation:${A('popb', .5, W(19), BOUNCE)}">ARREFECIMENTO</div>
</div></div>`;

// CENA 3: pode ter corrosao antes da hora
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:180px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Pode ter', T.s3[0] + .15, .12)}<br>${neonWords('corrosão', W(23), .1)}</div>
  <div class="e55rad" style="top:470px;opacity:1">${RAD(W(23) + .1)}</div>
  <div class="abs" style="left:0;right:0;top:1040px;text-align:center"><span class="pillx bad" style="position:relative;font-size:46px;animation:${A('popb', .45, W(24), BOUNCE)}">⚠️ Antes da hora</span></div>
  <div class="e47src" style="top:1180px;animation:${A('fade', .5, W(24) + .2)}">AutoPapo, Carro usado: 10 fatos sobre o Hyundai Creta 2018</div>
</div></div>`;

// CENA 4: em toda revisao, pede pra olharem o sistema
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:180px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Em toda', W(28), .12)}<br>${neonWords('revisão', W(30), .1)}</div>
  <div class="e54book" style="top:470px;animation:${A('popb', .5, W(31) - .2, BOUNCE)}">🔧<span>PEDE PRA OLHAR</span></div>
  <div class="e54chips" style="top:880px;animation:${A('fade', .4, W(33))}"><span>radiador</span><span>mangueiras</span><span>reservatório</span></div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, W(35), BOUNCE)}">✅ O sistema todo</span></div>
</div></div>`;

// CENA 5: confere o nivel com o motor frio; completa so com o liquido do manual
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:180px;font-size:88px;line-height:1.06;white-space:nowrap">${words('Confere o nível', W(36), .12)}<br>${neonWords('com o motor frio', W(41), .12)}</div>
  <div class="e42p" style="left:200px;top:470px;animation:${A('popb', .5, W(38), BOUNCE)}">${RES(W(40))}</div>
  <div class="e55frio" style="left:700px;top:560px;animation:${A('popb', .45, W(44) - .1, BOUNCE)}">❄️<span>motor<br>frio</span></div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center"><span class="pillx ok" style="position:relative;font-size:42px;animation:${A('popb', .45, W(46), BOUNCE)}">✅ Só o líquido do manual</span></div>
</div></div>`;

// CENA 6: nunca so com agua
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:100px;line-height:1.06;white-space:nowrap">${words('Nunca', W(54), .1)}<br>${neonWords('só com água', W(55), .14)}</div>
  <div class="e54book" style="top:560px;animation:${A('popb', .5, W(55), BOUNCE)}">💧</div>
  <div class="e51x" style="left:630px;top:600px;width:150px;height:150px;font-size:90px;animation:${A('popb', .45, W(57), BOUNCE)}">✕</div>
</div></div>`;

// CENA 7: nunca abre a tampa com o motor quente
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:180px;font-size:88px;line-height:1.06;white-space:nowrap">${words('Nunca abre a tampa', W(59), .1)}<br>${neonWords('com o motor quente', W(63), .1)}</div>
  <div class="e42p" style="left:330px;top:620px;animation:${A('popb', .5, W(60), BOUNCE)}">${RES(0)}</div>
  <div class="e55steam" style="left:420px;top:520px;animation-delay:${W(62)}s">💨</div>
  <div class="e55steam" style="left:530px;top:540px;animation-delay:${(W(62) + .35).toFixed(2)}s">💨</div>
  <div class="abs" style="left:0;right:0;top:1130px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, W(64), BOUNCE)}">🔥 Espera esfriar</span></div>
</div></div>`;

// CENA 8: manda pra quem tem Creta
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', T.s8[0] + .1, .1)}<br>${neonWords('tem Creta', W(70), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.2, T.s8[0] + .1)}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(69))}">Já olhou o arrefecimento? 🚗</div>
</div></div>`;

// CENA 9: o seu ja deu problema? comenta ai
h += `<div class="scene" style="${sceneStyle(T.s9)}"><div class="cam" style="${camStyle(T.s9)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('O seu já', W(72), .12)}<br>${neonWords('deu problema?', W(75), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx ok" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(76) + .1, BOUNCE)}">✅ Nunca deu</span><span class="pillx wa" style="position:relative;animation:${A('popb', .45, W(76) + .35, BOUNCE)}">😬 Já deu</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(77) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 10: fecho com a logo grande
const F = T.s10[0];
h += `<div class="scene" style="${sceneStyle(T.s10, true)}"><div class="cam" style="${camStyle(T.s10)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
