const VO = 0.5;
const W0 = [];
const T = {total: 12, s1:[0,3.2], s2:[3.2,9.0], s3:[9.0,10.9], s4:[10.9,12], breaks: []};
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
// carro compacto de lado (desenho nosso, sem marca), com rodas girando
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/>
  <path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill, spin) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${spin ? WH(190) + WH(586) : `<circle cx="190" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="190" cy="252" r="22" fill="#97a7b7"/><circle cx="586" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="586" cy="252" r="22" fill="#97a7b7"/>`}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
const BLUE = ['#3ac7ff', 'rgba(58,199,255,.14)'], YEL = ['#f9c718', 'rgba(249,199,24,.14)'];
const row = (cls, ic, txt, sub, top, at) => `<div class="e47row ${cls}" style="top:${top}px;animation:${A('stIn', .45, at)}"><em>${ic}</em>${txt}${sub ? `<span>${sub}</span>` : ''}</div>`;
// (picape do reel 58 fica, sem uso)
// picape de lado (desenho nosso, sem marca), com rodas girando
const PICK58 = (c, fill, spin) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M66 252 L66 140 L338 140 L366 72 Q376 58 400 58 L522 58 Q546 58 562 80 L626 146 L682 158 Q714 166 716 200 L718 238 Q718 252 702 252 Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M384 84 L362 132 H458 V84Z M484 84 V132 H596 L548 90 Q540 84 530 84Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M80 150 H330" stroke="${c}" stroke-opacity=".5" stroke-width="6"/>
 ${spin ? WH(170) + WH(584) : `<circle cx="170" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="170" cy="252" r="22" fill="#97a7b7"/><circle cx="584" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="584" cy="252" r="22" fill="#97a7b7"/>`}
 <rect x="684" y="178" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
// sedã de lado (desenho nosso, sem marca), com rodas girando
const SED = (c, fill, spin) => `<svg width="800" height="330" viewBox="0 0 800 330" style="overflow:visible">
 <path d="M40 236 L46 168 Q50 146 76 144 L200 138 L290 72 Q306 60 330 60 L500 60 Q526 60 546 76 L626 140 L736 156 Q764 162 766 196 L768 238 Q768 252 752 252 L56 252 Q38 252 40 236Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M306 84 L236 138 H420 V84Z M446 84 V138 H596 L536 90 Q530 84 520 84Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${spin ? WH(176) + WH(624) : `<circle cx="176" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="624" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/>`}
 <rect x="734" y="176" width="30" height="20" rx="6" fill="#f9c718"/><rect x="40" y="170" width="20" height="22" rx="5" fill="#f94144"/>
</svg>`;
let h = '';

// CENA 1: gancho, Onix Plus ou HB20S?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev" style="top:250px"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:360px;font-size:92px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Onix Plus ou HB20S?</span><br><span class="w neon" style="opacity:1;font-size:84px">Os dois 2022</span></div>
  <div class="e47vs" style="top:690px">
    <div class="e47card y" style="opacity:1"><i>ONIX PLUS</i><b>2022</b><small>LT 1.0 · R$&nbsp;61.637</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>HB20S</i><b>2022</b><small>Vision 1.0 · R$&nbsp;62.775</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:1040px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:1040px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:400px 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1300px;animation:${A('fade', .5, .6)}">FIPE de dezembro/2026: Onix Plus LT 1.0 2022 R$&nbsp;61.637 · HB20S Vision 1.0 2022 R$&nbsp;62.775</div>
</div></div>`;

// CENA 2: quase iguais... mas R$ 1,1 mil de diferença
const S = T.s2[0];
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:370px;font-size:96px;line-height:1.05;white-space:nowrap">${words('Quase iguais...', S + .1, .15)}</div>
  ${row('eq', '⚖️', 'Motor', '3 cilindros nos dois', 560, S + .4)}
  ${row('eq', '⚖️', 'Força', '82 cv x 80 cv*', 720, S + .75)}
  ${row('eq', '⚖️', 'Consumo', '14,3 x 13,7 km/l**', 880, S + 1.1)}
  <div class="hd c" style="top:1130px;font-size:80px;line-height:1.05;white-space:nowrap">${neonWords('...mas na FIPE:', S + 1.8, .15)}</div>
  <div class="e47big" style="top:1230px;opacity:0;animation:${A('popb', .55, S + 2.2, BOUNCE)}">R$&nbsp;1,1 mil</div>
  <div class="e47src" style="top:1430px;animation:${A('fade', .4, S + 1.2)}">Onix Plus x HB20S · * no etanol · ** na cidade, com gasolina · porta-malas: Onix Plus 469 L, HB20S 475 L · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 3: qual você levaria? comenta aí
const Q = T.s3[0];
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:420px;font-size:110px;line-height:1.06">${words('Qual você', Q + .05, .1)}<br>${neonWords('levaria?', Q + .25, .12)}</div>
  <div class="abs" style="left:0;right:0;top:780px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, Q + .4, BOUNCE)}">🟡 Onix Plus</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, Q + .55, BOUNCE)}">🔵 HB20S</span></div>
  <div class="abs" style="left:0;right:0;top:1030px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, Q + .75, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 4: fecho curto com a logo grande
const F = T.s4[0];
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .5, F + .05, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:760px;text-align:center;font-size:70px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .4, F + .4)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:870px;text-align:center;font-size:50px;font-weight:700;color:#7ff0b3;animation:${A('fade', .4, F + .6)}">App 100% grátis</div>
</div></div>`;
