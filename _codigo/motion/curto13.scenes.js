// reel curto "Qual você faz?" 13: saiu do alagamento e o freio ficou fraco (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// carro compacto de lado saindo da água, com respingo (desenho nosso)
const CAR13 = `<svg width="560" height="230" viewBox="0 0 560 230">
  <path d="M30 150 Q30 112 70 104 L150 92 Q200 40 260 34 L370 34 Q420 36 462 92 L520 104 Q548 112 548 150 L548 168 Q548 180 536 180 L42 180 Q30 180 30 168Z" fill="#e8eef5"/>
  <path d="M168 96 Q210 52 262 48 L300 48 L300 96Z" fill="#7fb6dc"/>
  <path d="M316 48 L366 48 Q406 52 440 96 L316 96Z" fill="#7fb6dc"/>
  <rect x="300" y="48" width="16" height="50" fill="#e8eef5"/>
  <rect x="520" y="122" width="26" height="16" rx="6" fill="#ffd23f"/>
  <rect x="32" y="122" width="22" height="16" rx="6" fill="#ff5a5a"/>
  <g class="c13wh" style="transform-origin:140px 182px"><circle cx="140" cy="182" r="46" fill="#1b2633"/><circle cx="140" cy="182" r="22" fill="#8a99a8"/><rect x="136" y="160" width="8" height="44" fill="#1b2633"/></g>
  <g class="c13wh" style="transform-origin:440px 182px"><circle cx="440" cy="182" r="46" fill="#1b2633"/><circle cx="440" cy="182" r="22" fill="#8a99a8"/><rect x="436" y="160" width="8" height="44" fill="#1b2633"/></g>
</svg>`;
// disco de freio de frente pingando água
const DISC13 = `<div class="c13disc"><svg width="300" height="300" viewBox="0 0 300 300">
  <circle cx="150" cy="150" r="140" fill="#8f9ba8"/><circle cx="150" cy="150" r="128" fill="#a9b4bf"/>
  <circle cx="150" cy="150" r="56" fill="#5d6873"/><circle cx="150" cy="150" r="18" fill="#2d353e"/>
  <g fill="#2d353e"><circle cx="150" cy="114" r="8"/><circle cx="186" cy="150" r="8"/><circle cx="150" cy="186" r="8"/><circle cx="114" cy="150" r="8"/></g>
  <path d="M210 40 Q290 80 292 150 L250 150 Q246 100 196 74Z" fill="#d23b2f"/>
  </svg><i style="left:90px;animation-delay:0s"></i><i style="left:150px;animation-delay:.35s"></i><i style="left:205px;animation-delay:.7s"></i></div>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho, carro saindo do alagamento e o freio molhado
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:96px;line-height:1.06;white-space:nowrap">Saiu da água<br><span class="w neon" style="opacity:1">e o freio tá fraco</span></div>
  <div class="abs" style="left:90px;top:700px;opacity:1"><div class="c7sc c13sc"><div class="c7rain"></div>
    <div class="c13car">${CAR13}</div><div class="c13spl"></div>
    <div class="c7wave c13wv"></div><div class="c7water c13wt"></div></div></div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">🛑 Pisa e o carro quase não para</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🚗', 'Segue como sempre', 600, 2.9, false, 5.0)}
  ${opt('B', '🔥', 'Seca o freio', 810, 3.2, true, 5.0)}
  ${opt('C', '⏳', 'Espera parado secar', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: como secar
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Como secar?', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">O calor tira a água</span></div>
  <div class="abs" style="left:390px;top:560px;animation:${A('popb', .45, 6.8, BOUNCE)}">${DISC13}</div>
  <div class="c9why" style="top:900px;animation:${A('stIn', .45, 7.0)}"><em>⚙️</em><div><b>Em 1ª ou 2ª, acelera</b><span>e pisa no freio ao mesmo tempo</span></div></div>
  <div class="c9why ok" style="top:1110px;animation:${A('stIn', .45, 7.7)}"><em>🔥</em><div><b>O atrito esquenta</b><span>e a água evapora</span></div></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem pega chuva</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
