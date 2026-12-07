// reel curto "Qual você faz?" 10: achou um prego no pneu (12 s, sem narração)
const T = {total: 12, s1:[0,2.6], s2:[2.6,6.4], s3:[6.4,10.0], s4:[10.0,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// pneu de lado com gomos e um prego cravado na banda (desenho nosso)
const TYRE10 = (spin) => `<svg width="540" height="540" viewBox="0 0 540 540">
  <g class="${spin ? 'c10spin' : ''}">
    <circle cx="270" cy="270" r="250" fill="#1d2228" stroke="#3a434d" stroke-width="8"/>
    ${Array.from({length: 36}, (_, k) => { const a = k * Math.PI / 18; return `<rect x="262" y="14" width="16" height="34" rx="4" fill="#2f363e" transform="rotate(${k * 10} 270 270)"/>`; }).join('')}
    <circle cx="270" cy="270" r="190" fill="#2a3138"/>
    <circle cx="270" cy="270" r="140" fill="#c9d3dd" stroke="#8b9aab" stroke-width="10"/>
    ${[0,1,2,3,4].map(k => { const a = k * 2 * Math.PI / 5 - Math.PI / 2; return `<path d="M270 270 L${270 + 128 * Math.cos(a - .22)} ${270 + 128 * Math.sin(a - .22)} A128 128 0 0 1 ${270 + 128 * Math.cos(a + .22)} ${270 + 128 * Math.sin(a + .22)}Z" fill="#8b9aab"/>`; }).join('')}
    <circle cx="270" cy="270" r="48" fill="#5d6b7b"/>
    ${[0,1,2,3].map(k => { const a = k * Math.PI / 2 + .4; return `<circle cx="${270 + 26 * Math.cos(a)}" cy="${270 + 26 * Math.sin(a)}" r="7" fill="#1d2228"/>`; }).join('')}
    <g class="c10nail" transform="rotate(-38 270 270)">
      <circle cx="270" cy="2" r="70" fill="none" stroke="#f9c718" stroke-width="8" stroke-dasharray="18 12"/>
      <rect x="260" y="-14" width="20" height="62" fill="#b8c2cc"/>
      <ellipse cx="270" cy="-20" rx="46" ry="15" fill="#e8eef5" stroke="#8b9aab" stroke-width="4"/>
    </g>
  </g>
</svg>`;
const opt = (k, ic, txt, top, at, ok, judge) => `<div class="c6op c10opt" style="top:${top}px;animation:${A('stIn', .45, at)}">
  <div class="c6k">${k}</div><div class="c6t">${ic} ${txt}</div>
  <div class="c6mark ${ok ? 'ok' : 'bad'}" style="animation:${A('popb', .4, judge, BOUNCE)}">${ok ? '✅' : '❌'}</div>
  <div class="c6dim ${ok ? 'ok' : 'bad'}" style="animation:${A('fade', .3, judge)}"></div>
</div>`;
let h = '';

// CENA 1: gancho com o prego no pneu
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>QUAL VOCÊ FAZ?</span></div>
  <div class="hd c" style="top:380px;font-size:100px;line-height:1.06;white-space:nowrap">Achou um prego<br><span class="w neon" style="opacity:1">no pneu</span></div>
  <div class="c10tyre" style="top:640px">${TYRE10(false)}</div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx wa" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">📍 Cravado na banda</span></div>
</div></div>`;

// CENA 2: opções A, B, C e a resposta
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:100px;line-height:1.06">${words('Qual você', 2.7, .1)} <span class="w neon" style="animation:${A('word', .5, 2.9)}">faz?</span></div>
  ${opt('A', '🔧', 'Arranca o prego', 600, 2.9, false, 5.0)}
  ${opt('B', '🛞', 'Leva no borracheiro', 810, 3.2, true, 5.0)}
  ${opt('C', '🚗', 'Roda até murchar', 1020, 3.5, false, 5.0)}
  <div class="abs" style="left:0;right:0;top:1260px;text-align:center"><span class="pillx ok" style="position:relative;font-size:46px;animation:${A('popb', .45, 5.3, BOUNCE)}">Resposta: B ✅</span></div>
</div></div>`;

// CENA 3: por quê
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Por quê?', 6.5, .1)}<br><span class="w neon" style="animation:${A('word', .5, 6.7)}">Não arranca!</span></div>
  <div class="c9why ok" style="top:640px;animation:${A('stIn', .45, 6.9)}"><em>📍</em><div><b>Prego no lugar</b><span>ele tá vedando o furo</span></div></div>
  <div class="c9why" style="top:880px;animation:${A('stIn', .45, 7.6)}"><em>💨</em><div><b>Arrancou?</b><span>o pneu esvazia na hora</span></div></div>
  <div class="abs" style="left:0;right:0;top:1150px;text-align:center"><span class="pillx ok" style="position:relative;font-size:42px;animation:${A('popb', .45, 8.3, BOUNCE)}">🛞 O borracheiro tira e faz o reparo</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Você acertou?', 10.05, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.25)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.2, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.45, BOUNCE)}">📲 Manda pra quem roda muito</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.6)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 10.75)}">App 100% grátis</div>
</div></div>`;
