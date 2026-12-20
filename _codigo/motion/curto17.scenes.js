// reel curto "Qual você faz?" 17: saiu fumaça do capô (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// carro de lado, frente para a direita, capô na direita
const CAR17 = (w = 620) => `<svg width="${w}" height="${w * 0.42}" viewBox="0 0 620 260">
  <path d="M40 190 L40 140 Q44 118 70 112 L170 104 L235 50 Q248 40 270 40 L400 40 Q422 40 436 54 L490 104 L568 116 Q596 122 600 150 L600 190 Z" fill="#3a8fd9"/>
  <path d="M250 58 L392 58 Q408 58 418 70 L452 104 L214 104 Z" fill="#0f2740" stroke="#9fd4ff" stroke-width="4"/>
  <path d="M330 58 V104" stroke="#3a8fd9" stroke-width="8"/>
  <rect x="560" y="138" width="34" height="16" rx="6" fill="#ffe08a"/>
  <rect x="42" y="140" width="20" height="16" rx="5" fill="#f94144"/>
  <path d="M490 108 L585 120" stroke="#2a6fae" stroke-width="5"/>
  <circle cx="150" cy="196" r="50" fill="#1b1f24"/><circle cx="150" cy="196" r="22" fill="#97a7b7"/>
  <circle cx="490" cy="196" r="50" fill="#1b1f24"/><circle cx="490" cy="196" r="22" fill="#97a7b7"/>
</svg>`;
const SMOKE = (n, x0, y0, t0) => Array.from({length: n}, (_, i) => `<div class="c17puff" style="left:${x0 + (i % 3) * 38 - 38}px;top:${y0}px;animation-delay:${(t0 + i * .2).toFixed(2)}s"></div>`).join('');
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho, carro andando com fumaça saindo do capô
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:104px;line-height:1.06;white-space:nowrap">Saiu fumaça<br><span class="w neon" style="opacity:1">do capô</span></div>
  <div class="c17road"><div class="c17dash"></div></div>
  <div class="abs c17car" style="left:150px;top:820px;opacity:1">${CAR17()}</div>
  ${SMOKE(12, 600, 760, -1.2)}
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.1, BOUNCE)}">💨 E você tá na pista</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🛑', 'Para na pista', 600, 2.9, false, 5.0)}
  ${opt('B', '🚗', 'Encosta e desliga', 810, 3.2, true, 5.0)}
  ${opt('C', '⛽', 'Segue até o posto', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: o que fazer, passo a passo
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Encosta e sai', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.8)}">do carro</span></div>
  <div class="c9why ok" style="top:600px;animation:${A('stIn', .45, 6.9)}"><em>🚗</em><div><b>Encosta longe de tudo</b><span>de carros e de pessoas</span></div></div>
  <div class="c9why ok" style="top:790px;animation:${A('stIn', .45, 7.5)}"><em>🔑</em><div><b>Desliga e tira a chave</b><span>e sai todo mundo rápido</span></div></div>
  <div class="c9why ok" style="top:980px;animation:${A('stIn', .45, 8.1)}"><em>🚒</em><div><b>Se afasta do carro</b><span>viu fogo? liga 193</span></div></div>
  <div class="abs" style="left:0;right:0;top:1200px;text-align:center"><span class="pillx wa" style="position:relative;font-size:40px;animation:${A('popb', .45, 8.8, BOUNCE)}">🌡️ Ferveu? Não abre o reservatório</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem pega estrada</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
