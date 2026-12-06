// reel curto "Qual você faz?" 09: a luz do freio acendeu andando (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// luz de freio desenhada (círculo com ! e os arcos dos lados), painel do curto06
const BRK = `<svg class="c9brk" width="190" height="130" viewBox="0 0 190 130"><circle cx="95" cy="65" r="44" fill="none" stroke="currentColor" stroke-width="10"/><path d="M40 22 Q14 65 40 108 M150 22 Q176 65 150 108" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><rect x="89" y="38" width="12" height="36" rx="5" fill="currentColor"/><circle cx="95" cy="88" r="7" fill="currentColor"/></svg>`;
const PANEL = `<div class="c6pn">
  <div class="c6g"><i style="transform:rotate(-30deg)"></i><span>km/h</span></div>
  <div class="c6mid">${BRK}<b>FREIO</b></div>
  <div class="c6g"><i style="transform:rotate(5deg)"></i><span>rpm</span></div>
</div>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho com a luz do freio acesa
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:96px;line-height:1.06;white-space:nowrap">A luz do freio<br><span class="w neon" style="opacity:1">acendeu andando</span></div>
  <div class="abs" style="left:90px;top:760px;opacity:1">${PANEL}</div>
  <div class="abs" style="left:0;right:0;top:1250px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">🛑 Vermelha no painel</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🚗', 'Segue viagem', 600, 2.9, false, 5.0)}
  ${opt('B', '🅿️', 'Vê o freio de mão', 810, 3.2, true, 5.0)}
  ${opt('C', '🦶', 'Pisa mais forte', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: por quê
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Por quê?', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">Pode ser só ele</span></div>
  <div class="c9why ok" style="top:640px;animation:${A('stIn', .45, 6.9)}"><em>🅿️</em><div><b>Freio de mão</b><span>às vezes ficou um pouco puxado</span></div></div>
  <div class="c9why" style="top:900px;animation:${A('stIn', .45, 7.6)}"><em>⚠️</em><div><b>Soltou e continuou?</b><span>pode ser fluido baixo</span><span>ou pastilha gasta</span></div></div>
  <div class="abs" style="left:0;right:0;top:1210px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 8.3, BOUNCE)}">🛑 Aí para e chama a oficina</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem vai viajar</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
