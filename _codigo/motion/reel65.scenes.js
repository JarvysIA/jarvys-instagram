const VO = 0.5;
const W0 = [["Cronos", 0.0, 0.593], ["ou", 0.667, 0.741], ["Logan,", 0.815, 1.407], ["2022?", 1.444, 2.593], ["Qual", 2.667, 2.741], ["você", 2.778, 2.963], ["levaria?", 3.0, 3.667], ["O", 3.926, 3.963], ["Logan", 4.0, 4.444], ["é", 4.481, 4.519], ["o", 4.556, 4.593], ["mais", 4.667, 4.815], ["barato", 4.889, 5.185], ["na", 5.259, 5.333], ["Fipe:", 5.407, 5.926], ["uns", 6.037, 6.148], ["R$ 12.700", 6.222, 7.407], ["a", 7.481, 7.556], ["menos.", 7.63, 8.185], ["E", 8.37, 8.444], ["gasta", 8.481, 8.741], ["quase", 8.889, 9.111], ["igual", 9.185, 9.333], ["na", 9.407, 9.481], ["cidade.", 9.704, 10.148], ["O", 10.37, 10.444], ["Cronos", 10.519, 10.889], ["custa", 11.0, 11.148], ["mais.", 11.185, 11.704], ["Em", 11.852, 11.926], ["troca,", 12.0, 12.444], ["o", 12.481, 12.519], ["motor", 12.63, 12.741], ["é", 12.815, 12.84], ["mais", 12.864, 13.037], ["forte:", 13.111, 13.778], ["109", 13.889, 14.296], ["cavalos", 14.37, 14.741], ["no", 14.778, 14.815], ["etanol,", 14.889, 15.333], ["contra", 15.444, 15.556], ["82.", 15.667, 16.815], ["É", 16.889, 16.963], ["quatro", 17.0, 17.185], ["cilindros;", 17.259, 18.0], ["o", 18.037, 18.074], ["Logan,", 18.185, 18.444], ["três.", 18.519, 19.259], ["O", 19.296, 19.333], ["porta-malas", 19.407, 20.0], ["quase", 20.037, 20.222], ["empata:", 20.296, 20.963], ["525", 21.0, 21.852], ["litros,", 21.926, 22.37], ["contra", 22.481, 22.593], ["510.", 22.667, 24.0], ["Manda", 24.037, 24.222], ["pra", 24.259, 24.296], ["quem", 24.37, 24.444], ["tá", 24.519, 24.593], ["procurando", 24.667, 24.889], ["um", 24.963, 25.037], ["sedã.", 25.148, 25.778], ["Qual", 25.852, 25.926], ["você", 26.0, 26.148], ["levaria?", 26.185, 26.889], ["Comenta", 26.963, 27.185], ["aí.", 27.222, 27.63]];
const T = {total: 31.6, s1:[0,4.35], s2:[4.35,10.8], s3:[10.8,24.4], s4:[24.4,26.3], s5:[26.3,28.6], s6:[28.6,31.6],
  breaks: [0, 4, 7, 15, 19, 25, 29, 36, 42, 48, 52, 56, 63, 66]};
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

// CENA 1: gancho, Cronos ou Logan?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:96px;line-height:1.06;white-space:nowrap"><span class="w" style="opacity:1">Cronos ou Logan?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card y" style="opacity:1"><i>CRONOS</i><b>2022</b><small>Drive 1.3 · R$&nbsp;66.073</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>LOGAN</i><b>2022</b><small>Zen 1.0 · R$&nbsp;53.373</small></div>
  </div>
  <div class="e47p" style="left:-20px;top:960px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:400px 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Cronos Drive 1.3 2022 R$&nbsp;66.073 · Logan Zen 1.0 2022 R$&nbsp;53.373</div>
</div></div>`;

// CENA 2: Logan, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">LOGAN 2022</div>
  <div class="e47p" style="left:140px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:400px 0"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${SED(...BLUE, true)}</div></div></div>
  ${row('ok', '✅', 'Mais barato', '−R$&nbsp;12,7 mil', 720, W(16) - .1)}
  ${row('eq', '⚖️', 'Gasta quase igual', '13,2 km/l**', 860, W(21) - .1)}
  ${row('bad', '❌', 'Motor mais fraco', '82 cv* · 3 cil.', 1000, W(24) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(21))}">* no etanol (Cronos: 109 cv) · ** na cidade, com gasolina (Cronos: 13,0)</div>
</div></div>`;

// CENA 3: Cronos, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">CRONOS 2022</div>
  <div class="e47p" style="left:140px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${SED(...YEL, true)}</div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;12,7 mil', 720, W(27) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '109 cv*', 860, W(36) - .1)}
  ${row('ok', '✅', '4 cilindros', 'Logan: 3', 1000, W(43) - .1)}
  ${row('eq', '⚖️', 'Porta-malas empata', '525 x 510 L', 1140, W(51) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(36))}">* no etanol: Cronos 109 · Logan 82 cv · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando um sedã
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(56), .1)}<br>${neonWords('procurando um sedã', W(60), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(56))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(57))}">Cronos ou Logan? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(63) - .2, .12)}<br>${neonWords('levaria?', W(65) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(65), BOUNCE)}">🟡 Cronos</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(65) + .25, BOUNCE)}">🔵 Logan</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(66) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 6: fecho com a logo grande
const F = T.s6[0];
h += `<div class="scene" style="${sceneStyle(T.s6, true)}"><div class="cam" style="${camStyle(T.s6)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
