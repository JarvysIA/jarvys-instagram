const VO = 0.5;
const W0 = [["Dono", 0.0, 0.28], ["de", 0.32, 0.36], ["Corolla,", 0.4, 1.12], ["olha", 1.2, 1.36], ["isso.", 1.44, 1.96], ["O", 2.16, 2.24], ["câmbio", 2.4, 2.64], ["do", 2.68, 2.72], ["seu", 2.8, 2.96], ["Corolla", 3.04, 3.36], ["é", 3.44, 3.52], ["CVT,", 3.6, 4.52], ["e", 4.72, 4.773], ["ele", 4.827, 4.88], ["tem", 4.96, 5.04], ["um", 5.12, 5.2], ["fluido", 5.24, 5.52], ["próprio.", 5.6, 6.24], ["Não", 6.4, 6.56], ["é", 6.6, 6.64], ["qualquer", 6.72, 7.04], ["óleo.", 7.08, 7.6], ["O", 7.84, 7.88], ["manual", 7.92, 8.32], ["pede", 8.4, 8.6], ["pra", 8.64, 8.72], ["inspecionar", 8.8, 9.2], ["esse", 9.28, 9.44], ["fluido", 9.52, 9.84], ["a", 9.88, 9.92], ["cada", 9.96, 10.16], ["40.000", 10.24, 10.88], ["km.", 10.96, 11.8], ["E", 12.0, 12.08], ["se", 12.12, 12.16], ["você", 12.24, 12.4], ["só", 12.48, 12.56], ["faz", 12.64, 12.8], ["trajeto", 12.84, 13.28], ["curto,", 13.4, 13.76], ["de", 13.8, 13.84], ["menos", 13.92, 14.16], ["de", 14.2, 14.24], ["15", 14.4, 14.64], ["km,", 14.72, 15.52], ["isso", 15.6, 15.76], ["é", 15.8, 15.84], ["uso", 15.96, 16.08], ["severo:", 16.16, 17.12], ["a", 17.16, 17.2], ["troca", 17.36, 17.76], ["é", 17.8, 17.84], ["aos", 17.92, 18.0], ["80", 18.08, 18.48], ["mil,", 18.64, 19.04], ["ou", 19.12, 19.2], ["4", 19.36, 19.68], ["anos.", 19.76, 20.32], ["Confere", 20.56, 20.88], ["no", 20.96, 21.04], ["manual", 21.2, 21.36], ["do", 21.4, 21.44], ["seu", 21.52, 21.68], ["ano.", 21.76, 22.32], ["Manda", 22.4, 22.56], ["pra", 22.6, 22.64], ["quem", 22.68, 22.8], ["tem", 22.88, 22.96], ["Corolla.", 23.04, 23.76], ["O", 23.8, 23.84], ["seu", 23.92, 24.08], ["já", 24.107, 24.16], ["trocou?", 24.24, 24.96], ["Comenta", 25.0, 25.28], ["aí.", 25.32, 25.76]];
const T = {total: 30, s1:[0,2.55], s2:[2.55,8.2], s3:[8.2,12.3], s4:[12.3,17.55], s5:[17.55,20.9], s6:[20.9,22.75], s7:[22.75,24.2], s8:[24.2,27.0], s9:[27.0,30],
  breaks: [0, 5, 9, 12, 18, 22, 26, 29, 33, 38, 40, 45, 49, 53, 58, 64, 69, 73]};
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
// sedã de lado (desenho nosso, sem marca), rodas girando
const WH54 = (cx) => `<g class="e54wh" style="transform-origin:${cx}px 254px"><circle cx="${cx}" cy="254" r="60" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 38} 254 H${cx + 38} M${cx} 216 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="254" r="15" fill="#97a7b7"/></g>`;
const SEDAN = `<svg width="800" height="330" viewBox="0 0 800 330" style="overflow:visible">
 <path d="M40 236 L46 168 Q50 146 76 144 L200 138 L290 72 Q306 60 330 60 L500 60 Q526 60 546 76 L626 140 L736 156 Q764 162 766 196 L768 238 Q768 252 752 252 L56 252 Q38 252 40 236Z" fill="rgba(201,211,221,.16)" stroke="#d9e2ea" stroke-width="10" stroke-linejoin="round"/>
 <path d="M306 84 L236 138 H420 V84Z M446 84 V138 H596 L536 90 Q530 84 520 84Z" fill="rgba(58,199,255,.18)" stroke="#d9e2ea" stroke-width="6" stroke-linejoin="round"/>
 <rect x="44" y="214" width="720" height="14" rx="7" fill="rgba(201,211,221,.25)"/>
 ${WH54(176)}${WH54(624)}
 <rect x="734" y="176" width="30" height="20" rx="6" fill="#f9c718"/><rect x="40" y="170" width="20" height="22" rx="5" fill="#f94144"/>
</svg>`;
// câmbio CVT: duas polias e a correia, com o fluido embaixo (desenho nosso)
const spokes = (cx, cy, r) => `<g style="transform-origin:${cx}px ${cy}px;transform-box:view-box;animation:rot54 ${r > 90 ? 1.6 : 1.0}s linear infinite">${[0, 60, 120].map(a => `<path d="M${cx - r + 18} ${cy} H${cx + r - 18}" stroke="#5d6b7b" stroke-width="10" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g>`;
const CVT = `<svg width="820" height="600" viewBox="0 0 820 600" style="overflow:visible">
 <rect x="20" y="20" width="780" height="560" rx="48" fill="rgba(58,199,255,.05)" stroke="#97a7b7" stroke-width="10"/>
 <circle cx="250" cy="250" r="140" fill="#2a3442" stroke="#c9d3dd" stroke-width="12"/>${spokes(250, 250, 140)}<circle cx="250" cy="250" r="26" fill="#c9d3dd"/>
 <circle cx="590" cy="250" r="86" fill="#2a3442" stroke="#c9d3dd" stroke-width="12"/>${spokes(590, 250, 86)}<circle cx="590" cy="250" r="22" fill="#c9d3dd"/>
 <path d="M250 104 L590 158 A92 92 0 0 1 590 342 L250 396 A146 146 0 0 1 250 104Z" fill="none" stroke="#3ac7ff" stroke-width="16" stroke-dasharray="26 14" class="e54belt"/>
 <path d="M30 470 Q200 452 410 470 T790 470 V560 Q790 570 770 570 H50 Q30 570 30 550Z" fill="#c8302f" opacity=".85" class="e54flu"/>
</svg>`;
let h = '';

// CENA 1: gancho, dono de Corolla
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie polo"><span>SEU MODELO</span></div>
  <div class="hd c" style="top:290px;font-size:96px;line-height:1.06"><span class="w" style="opacity:1">Dono de</span></div>
  <div class="e47name" style="top:420px;opacity:1;font-size:190px;color:var(--neon);text-shadow:0 0 50px rgba(58,199,255,.55)">COROLLA</div>
  <div class="hd c" style="top:640px;font-size:96px"><span class="w" style="opacity:1">olha isso 👀</span></div>
  <div style="position:absolute;left:140px;top:860px;transform:scale(1);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${SEDAN}</div></div>
</div></div>`;

// CENA 2: o câmbio é CVT, tem fluido próprio, não é qualquer óleo
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:180px;font-size:92px;line-height:1.06">${words('O câmbio dele é', W(5), .1)}<br><span class="w neon" style="font-size:150px;animation:${A('popb', .5, W(11) - .05, BOUNCE)}">CVT</span></div>
  <div class="e54cvt" style="top:520px;animation:${A('stIn', .5, T.s2[0] + .2)}">${CVT}</div>
  <div class="e48lbl" style="left:150px;top:540px;animation:${A('fade', .4, W(6))}">polias</div>
  <div class="e48lbl" style="left:560px;top:540px;animation:${A('fade', .4, W(9))}">correia</div>
  <div class="e48lbl y" style="left:330px;top:1000px;animation:${A('popb', .45, W(16), BOUNCE)}">🛢️ fluido próprio</div>
  <div class="abs" style="left:0;right:0;top:1180px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, W(18), BOUNCE)}">❌ Não é qualquer óleo</span></div>
</div></div>`;

// CENA 3: o manual pede inspeção a cada 40.000 km
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:180px;font-size:88px;line-height:1.06;white-space:nowrap">${words('O manual pede', W(22), .12)}<br>${neonWords('pra inspecionar', W(25), .14)}</div>
  <div class="e54book" style="top:470px;animation:${A('popb', .5, W(23), BOUNCE)}">📘<span>MANUAL</span></div>
  <div class="e54odo" style="top:860px;animation:${A('stIn', .5, W(29))}"><small>a cada</small><b>40.000 km</b></div>
  <div class="abs" style="left:0;right:0;top:1130px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, W(32), BOUNCE)}">🔍 Inspeção do fluido</span></div>
</div></div>`;

// CENA 4: só trajeto curto, menos de 15 km, é uso severo
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:180px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Só trajeto', W(36), .12)}<br>${neonWords('curto?', W(39), .1)}</div>
  <div class="e54map" style="top:460px;animation:${A('stIn', .5, T.s4[0] + .2)}">
    <svg width="840" height="420" viewBox="0 0 840 420"><path d="M130 300 C 300 120, 520 380, 710 150" stroke="#3ac7ff" stroke-width="14" fill="none" stroke-dasharray="30 18" class="e54route"/></svg>
    <em style="left:60px;top:250px">🏠</em><em style="left:650px;top:60px">🏢</em>
    <div class="e54km" style="animation:${A('popb', .45, W(41), BOUNCE)}">menos de <b>15 km</b></div>
  </div>
  <div class="e54chips" style="top:950px;animation:${A('fade', .4, W(40))}"><span>ida</span><span>volta</span><span>mercado</span><span>escola</span></div>
  <div class="stamp" style="top:1210px;left:540px;--r:-6deg;font-size:100px;white-space:nowrap;animation:${A('pop', .5, W(47) - .05, BOUNCE)}">USO SEVERO</div>
</div></div>`;

// CENA 5: troca aos 80 mil ou 4 anos
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:200px;font-size:92px;line-height:1.06">${words('A troca', W(49), .12)}<br>${neonWords('do fluido', W(50) + .2, .14)}</div>
  <div class="e47vs e54v" style="top:500px">
    <div class="e47card" style="animation:${A('stIn', .45, W(52))}"><i>AOS</i><b>80 mil</b><small>km</small></div>
    <div class="e47ou" style="animation:${A('fade', .3, W(55))}">OU</div>
    <div class="e47card y" style="animation:${A('stIn', .45, W(56) - .1)}"><i>AOS</i><b>4</b><small>anos</small></div>
  </div>
  <div class="e47src" style="top:1000px;animation:${A('fade', .5, W(57))}">no uso severo, pelo manual citado pela revista O Mecânico</div>
</div></div>`;

// CENA 6: confere no manual do seu ano
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Confere no manual', W(58), .12)}<br>${neonWords('do seu ano', W(61), .12)}</div>
  <div class="e54book" style="top:540px;animation:${A('popb', .5, W(60), BOUNCE)}">📘<span>COROLLA</span></div>
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, W(63), BOUNCE)}">📅 Ano por ano, o prazo pode mudar</span></div>
</div></div>`;

// CENA 7: manda pra quem tem Corolla
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', W(64), .1)}<br>${neonWords('tem Corolla', W(67), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(64))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(66))}">Já trocou o fluido do câmbio? 🚗</div>
</div></div>`;

// CENA 8: o seu já trocou? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('O seu', W(69), .12)}<br>${neonWords('já trocou?', W(71), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx ok" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(72) + .1, BOUNCE)}">✅ Já troquei</span><span class="pillx wa" style="position:relative;animation:${A('popb', .45, W(72) + .35, BOUNCE)}">🤔 Nunca</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(73) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
