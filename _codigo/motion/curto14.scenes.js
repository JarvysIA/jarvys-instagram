// reel curto "Qual você faz?" 14: o pneu estourou na estrada (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// carro compacto de lado com o pneu de trás estourando (desenho nosso)
const CAR14 = `<svg width="560" height="230" viewBox="0 0 560 230" style="overflow:visible">
  <path d="M30 150 Q30 112 70 104 L150 92 Q200 40 260 34 L370 34 Q420 36 462 92 L520 104 Q548 112 548 150 L548 168 Q548 180 536 180 L42 180 Q30 180 30 168Z" fill="#e8eef5"/>
  <path d="M168 96 Q210 52 262 48 L300 48 L300 96Z" fill="#7fb6dc"/>
  <path d="M316 48 L366 48 Q406 52 440 96 L316 96Z" fill="#7fb6dc"/>
  <rect x="300" y="48" width="16" height="50" fill="#e8eef5"/>
  <rect x="520" y="122" width="26" height="16" rx="6" fill="#ffd23f"/>
  <rect x="32" y="122" width="22" height="16" rx="6" fill="#ff5a5a"/>
  <g class="c14flat" style="transform-origin:140px 228px"><g class="c14wh" style="transform-origin:140px 182px"><circle cx="140" cy="182" r="46" fill="#1b2633"/><circle cx="140" cy="182" r="22" fill="#8a99a8"/><rect x="136" y="160" width="8" height="44" fill="#1b2633"/></g></g>
  <g class="c14wh" style="transform-origin:440px 182px"><circle cx="440" cy="182" r="46" fill="#1b2633"/><circle cx="440" cy="182" r="22" fill="#8a99a8"/><rect x="436" y="160" width="8" height="44" fill="#1b2633"/></g>
</svg>`;
// volante de frente (do curto 11)
const WHEEL14 = `<svg width="470" height="470" viewBox="0 0 560 560">
  <circle cx="280" cy="280" r="235" fill="none" stroke="#97a7b7" stroke-width="66"/><circle cx="280" cy="280" r="235" fill="none" stroke="#4a5562" stroke-width="54"/>
  <circle cx="280" cy="280" r="235" fill="none" stroke="#3a434d" stroke-width="8" stroke-dasharray="10 22"/>
  <path d="M60 300 Q280 250 500 300" stroke="#4a5562" stroke-width="60" fill="none"/>
  <path d="M280 300 V505" stroke="#4a5562" stroke-width="64"/>
  <circle cx="280" cy="300" r="92" fill="#1d2228" stroke="#5d6b7b" stroke-width="8"/>
  <circle cx="280" cy="300" r="40" fill="#3ac7ff" opacity=".25"/>
</svg>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho, pneu estoura e o carro balança
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:100px;line-height:1.06;white-space:nowrap">O pneu estourou<br><span class="w neon" style="opacity:1">na estrada</span></div>
  <div class="abs" style="left:90px;top:700px;opacity:1"><div class="c14sc"><div class="c14sun"></div><div class="c14dash"></div>
    <div class="c14car">${CAR14}</div><div class="c14bits"></div><div class="c14bum">BUM!</div></div></div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.2, BOUNCE)}">⚠️ O carro puxa pro lado</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🛑', 'Pisa fundo no freio', 600, 2.9, false, 5.0)}
  ${opt('B', '✊', 'Segura o volante', 810, 3.2, true, 5.0)}
  ${opt('C', '↪️', 'Vira pro acostamento', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: como fazer
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Sem susto:', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">tudo devagar</span></div>
  <div class="abs c14wheel" style="left:0;right:0;top:520px;animation:${A('popb', .45, 6.8, BOUNCE)}"><div style="transform-origin:50% 50%"><div style="transform:scale(.55);transform-origin:50% 0;height:265px">${WHEEL14}</div></div></div>
  <div class="c9why ok" style="top:830px;animation:${A('stIn', .45, 7.0)}"><em>✊</em><div><b>Volante firme</b><span>com as duas mãos</span></div></div>
  <div class="c9why ok" style="top:1020px;animation:${A('stIn', .45, 7.6)}"><em>🦶</em><div><b>Tira o pé aos poucos</b><span>freio bem suave</span></div></div>
  <div class="c9why ok" style="top:1210px;animation:${A('stIn', .45, 8.2)}"><em>🛣️</em><div><b>Devagar pro acostamento</b><span>quando der</span></div></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem vai viajar</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
