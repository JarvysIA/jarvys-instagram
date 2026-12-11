// reel curto "Qual você faz?" 12: bateu o sono na estrada (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// estrada à noite vista do banco do motorista (desenho nosso)
const ROAD12 = `<div class="c12sc">
  <div class="c12sky"><i style="left:120px;top:40px"></i><i style="left:330px;top:90px"></i><i style="left:610px;top:30px"></i><i style="left:780px;top:110px"></i></div>
  <div class="c12moon"></div>
  <svg class="c12road" width="880" height="330" viewBox="0 0 880 330">
    <polygon points="380,0 500,0 880,330 0,330" fill="#2a3442"/>
    <polygon points="380,0 388,0 40,330 0,330" fill="#e9eef3" opacity=".75"/>
    <polygon points="492,0 500,0 880,330 840,330" fill="#e9eef3" opacity=".75"/>
    <g class="c12dash"><polygon points="436,0 444,0 452,70 428,70" fill="#f9c718"/><polygon points="424,130 456,130 466,230 414,230" fill="#f9c718"/></g>
  </svg>
  <div class="c12lid t"></div><div class="c12lid b"></div>
</div>`;
const EYES12 = '';
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho, estrada à noite e os olhos pesando
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:100px;line-height:1.06;white-space:nowrap">Bateu o sono<br><span class="w neon" style="opacity:1">na estrada</span></div>
  <div style="position:absolute;left:100px;top:640px">${ROAD12}</div>
  ${EYES12}
  <div class="c12z" style="left:700px;top:820px">Z</div><div class="c12z" style="left:770px;top:760px;animation-delay:.4s;font-size:60px">z</div><div class="c12z" style="left:830px;top:710px;animation-delay:.8s;font-size:46px">z</div>
  <div class="abs" style="left:0;right:0;top:1270px;text-align:center"><span class="pillx wa" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">😴 Os olhos começam a pesar</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🪟', 'Abre a janela e vai', 600, 2.9, false, 5.0)}
  ${opt('B', '☕', 'Toma café e segue', 810, 3.2, false, 5.0)}
  ${opt('C', '🛑', 'Para e cochila', 1020, 3.5, true, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: C ✅</span></div>
</div></div>`;

// CENA 3: por quê
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Por quê?', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">Sono não se vence</span></div>
  <div class="c9why" style="top:640px;animation:${A('stIn', .45, 6.9)}"><em>☕</em><div><b>Café e vento</b><span>só enganam por pouco tempo</span></div></div>
  <div class="c9why ok" style="top:880px;animation:${A('stIn', .45, 7.6)}"><em>🛑</em><div><b>Para em lugar seguro</b><span>e cochila 20 a 30 minutos</span></div></div>
  <div class="abs" style="left:0;right:0;top:1150px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 8.3, BOUNCE)}">⏱️ Pausa a cada 2 horas de estrada</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem vai viajar</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
