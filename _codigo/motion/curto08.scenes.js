// reel curto "Qual você faz?" 08: a bateria arriou no estacionamento (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// carro compacto de lado, apagado no estacionamento (desenho nosso)
const CAR8 = `<svg width="560" height="230" viewBox="0 0 560 230">
  <path d="M30 150 Q30 112 70 104 L150 92 Q200 40 260 34 L370 34 Q420 36 462 92 L520 104 Q548 112 548 150 L548 168 Q548 180 536 180 L42 180 Q30 180 30 168Z" fill="#c74b4b"/>
  <path d="M168 96 Q210 52 262 48 L300 48 L300 96Z" fill="#3b5670"/>
  <path d="M316 48 L366 48 Q406 52 440 96 L316 96Z" fill="#3b5670"/>
  <rect x="300" y="48" width="16" height="50" fill="#c74b4b"/>
  <rect x="520" y="122" width="26" height="16" rx="6" fill="#5b5440"/>
  <rect x="32" y="122" width="22" height="16" rx="6" fill="#5a2b2b"/>
  <circle cx="140" cy="182" r="46" fill="#1b2633"/><circle cx="140" cy="182" r="22" fill="#8a99a8"/>
  <circle cx="440" cy="182" r="46" fill="#1b2633"/><circle cx="440" cy="182" r="22" fill="#8a99a8"/>
</svg>`;
const BAT = `<svg width="130" height="80" viewBox="0 0 130 80"><rect x="4" y="12" width="110" height="62" rx="10" fill="none" stroke="#ff5a5a" stroke-width="8"/><rect x="114" y="30" width="12" height="26" rx="3" fill="#ff5a5a"/><rect x="14" y="22" width="18" height="42" rx="4" fill="#ff5a5a"/></svg>`;
const SCENE = `<div class="c8sc"><div class="c8lamp"></div><div class="c8floor"></div>
  <div class="c8car">${CAR8}</div>
  <div class="c8bat">${BAT}</div>
  <div class="c8tec">TEC TEC TEC</div>
</div>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho com o carro que não pega
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:96px;line-height:1.06;white-space:nowrap">A bateria arriou<br><span class="w neon" style="opacity:1">no estacionamento</span></div>
  <div class="abs" style="left:90px;top:740px;opacity:1">${SCENE}</div>
  <div class="abs" style="left:0;right:0;top:1250px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">🔑 Gira a chave e nada</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🔁', 'Insiste na chave', 600, 2.9, false, 5.0)}
  ${opt('B', '🔌', 'Faz a chupeta', 810, 3.2, true, 5.0)}
  ${opt('C', '💪', 'Empurra no tranco', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: por quê
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Por quê?', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">Chupeta é o certo</span></div>
  <div class="c8why" style="top:640px;animation:${A('stIn', .45, 6.9)}"><em>💪</em><div><b>Tranco</b><span>pode mandar combustível</span><span>cru pro catalisador</span></div></div>
  <div class="c8why" style="top:920px;animation:${A('stIn', .45, 7.5)}"><em>🔁</em><div><b>Insistir na chave</b><span>só descarrega mais</span></div></div>
  <div class="abs" style="left:0;right:0;top:1150px;text-align:center"><span class="pillx ok" style="position:relative;font-size:42px;animation:${A('popb', .45, 8.2, BOUNCE)}">🔌 Chupeta do jeito do manual</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem tem carro</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
