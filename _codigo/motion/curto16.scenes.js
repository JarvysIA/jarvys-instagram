// reel curto "Qual você faz?" 16: a chave não gira e o volante travou (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const WHEEL16 = `<svg width="470" height="470" viewBox="0 0 560 560">
  <circle cx="280" cy="280" r="235" fill="none" stroke="#97a7b7" stroke-width="66"/><circle cx="280" cy="280" r="235" fill="none" stroke="#4a5562" stroke-width="54"/>
  <circle cx="280" cy="280" r="235" fill="none" stroke="#3a434d" stroke-width="8" stroke-dasharray="10 22"/>
  <path d="M60 300 Q280 250 500 300" stroke="#4a5562" stroke-width="60" fill="none"/>
  <path d="M280 300 V505" stroke="#4a5562" stroke-width="64"/>
  <circle cx="280" cy="300" r="92" fill="#1d2228" stroke="#5d6b7b" stroke-width="8"/>
  <circle cx="280" cy="300" r="40" fill="#3ac7ff" opacity=".25"/>
</svg>`;
// chave no miolo da ignição
const KEY16 = `<svg width="300" height="200" viewBox="0 0 300 200" style="overflow:visible">
  <circle cx="70" cy="100" r="62" fill="#1d2228" stroke="#97a7b7" stroke-width="10"/><circle cx="70" cy="100" r="30" fill="#2a3442"/>
  <g class="c16key"><rect x="60" y="92" width="150" height="18" rx="4" fill="#d9e2ec"/><path d="M120 110 v14 h12 v-14 M150 110 v10 h12 v-10" fill="#d9e2ec"/>
  <rect x="200" y="58" width="96" height="86" rx="30" fill="#f9c718"/><circle cx="262" cy="101" r="12" fill="#0b1626"/></g>
</svg>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho, volante travado e a chave que não gira
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:96px;line-height:1.06;white-space:nowrap">A chave não gira<br><span class="w neon" style="opacity:1">e o volante travou</span></div>
  <div class="abs" style="left:110px;top:640px;opacity:1"><div class="c16wh"><div style="transform:scale(.9);transform-origin:0 0">${WHEEL16}</div></div></div>
  <div class="abs" style="left:600px;top:820px;opacity:1">${KEY16}</div>
  <div class="c16lock">🔒</div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.1, BOUNCE)}">🔑 Não vai de jeito nenhum</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '💪', 'Força a chave', 600, 2.9, false, 5.0)}
  ${opt('B', '🔄', 'Mexe o volante', 810, 3.2, true, 5.0)}
  ${opt('C', '🚛', 'Chama o guincho', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: é a trava da direção; como destravar
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('É a trava', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">da direção</span></div>
  <div class="abs" style="left:0;right:0;top:540px;text-align:center;animation:${A('popb', .45, 6.8, BOUNCE)}"><div class="c16wig" style="display:inline-block"><div style="transform:scale(.5);transform-origin:50% 0;height:240px;width:470px">${WHEEL16}</div></div></div>
  <div class="c9why ok" style="top:830px;animation:${A('stIn', .45, 7.0)}"><em>🔄</em><div><b>Mexe o volante de leve</b><span>enquanto gira a chave</span></div></div>
  <div class="c9why" style="top:1020px;animation:${A('stIn', .45, 7.6)}"><em>❌</em><div><b>Não força a chave</b><span>ela pode quebrar no miolo</span></div></div>
  <div class="c9why ok" style="top:1210px;animation:${A('stIn', .45, 8.2)}"><em>🔧</em><div><b>Trava toda hora?</b><span>leva pra oficina olhar</span></div></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem tem carro</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
