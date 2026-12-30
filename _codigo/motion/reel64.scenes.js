const VO = 0.5;
const W0 = [["Onix", 0.0, 0.291], ["Plus", 0.364, 0.764], ["ou", 0.873, 1.236], ["HB20S,", 1.382, 2.618], ["2022?", 2.655, 3.673], ["Qual", 3.855, 4.0], ["você", 4.036, 4.218], ["levaria?", 4.255, 4.727], ["O", 5.236, 5.309], ["Onix", 5.382, 5.6], ["Plus", 5.673, 5.964], ["é", 6.036, 6.073], ["o", 6.109, 6.145], ["mais", 6.182, 6.327], ["barato", 6.4, 6.691], ["na", 6.764, 6.836], ["Fipe:", 6.909, 7.491], ["uns", 7.6, 7.709], ["R$ 1.100", 7.855, 8.509], ["a", 8.545, 8.582], ["menos.", 8.655, 9.236], ["Gasta", 9.455, 9.673], ["um", 9.709, 9.745], ["pouco", 9.818, 9.964], ["menos", 10.036, 10.255], ["na", 10.291, 10.327], ["cidade.", 10.4, 11.018], ["E", 11.2, 11.236], ["o", 11.273, 11.394], ["motor", 11.515, 11.636], ["é", 11.782, 11.818], ["um", 11.855, 12.0], ["pouco", 12.048, 12.218], ["mais", 12.255, 12.436], ["forte:", 12.582, 13.091], ["82", 13.2, 13.673], ["cavalos", 13.745, 14.073], ["no", 14.109, 14.182], ["etanol,", 14.218, 14.691], ["contra", 14.8, 14.909], ["oitenta.", 15.018, 15.418], ["O", 15.855, 15.891], ["HB20S", 15.927, 16.8], ["custa", 16.873, 17.091], ["mais.", 17.164, 17.673], ["Em", 17.818, 17.891], ["troca,", 17.964, 18.4], ["o", 18.436, 18.473], ["porta-malas", 18.582, 18.982], ["é", 19.055, 19.103], ["um", 19.152, 19.2], ["pouco", 19.236, 19.418], ["maior:", 19.491, 20.073], ["475", 20.109, 21.382], ["litros,", 21.455, 21.891], ["contra", 22.109, 22.327], ["469.", 22.4, 24.218], ["Os", 24.291, 24.364], ["dois", 24.436, 24.655], ["são", 24.8, 24.945], ["três", 25.018, 25.127], ["cilindros.", 25.164, 25.745], ["Manda", 26.109, 26.255], ["pra", 26.327, 26.4], ["quem", 26.436, 26.545], ["tá", 26.582, 26.618], ["procurando", 26.691, 26.982], ["um", 27.018, 27.055], ["sedã.", 27.127, 27.491], ["Qual", 27.855, 28.0], ["você", 28.036, 28.218], ["levaria?", 28.255, 28.655], ["Comenta", 28.945, 29.236], ["aí.", 29.273, 29.673]];
const T = {total: 33.6, s1:[0,5.55], s2:[5.55,16.2], s3:[16.2,26.45], s4:[26.45,28.2], s5:[28.2,30.6], s6:[30.6,33.6],
  breaks: [0, 5, 8, 14, 17, 21, 27, 31, 35, 41, 45, 49, 53, 57, 62, 65, 69]};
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
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:92px;line-height:1.06;white-space:nowrap"><span class="w" style="opacity:1">Onix Plus ou HB20S?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card y" style="opacity:1"><i>ONIX PLUS</i><b>2022</b><small>LT 1.0 · R$&nbsp;61.637</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>HB20S</i><b>2022</b><small>Vision 1.0 · R$&nbsp;62.775</small></div>
  </div>
  <div class="e47p" style="left:-20px;top:960px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.6);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:400px 0"><div style="animation:${A('drive47', 1.2, 0)}">${SED(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Onix Plus LT 1.0 2022 R$&nbsp;61.637 · HB20S Vision 1.0 2022 R$&nbsp;62.775</div>
</div></div>`;

// CENA 2: Onix Plus, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">ONIX PLUS 2022</div>
  <div class="e47p" style="left:140px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${SED(...YEL, true)}</div></div>
  ${row('ok', '✅', 'Mais barato', '−R$&nbsp;1,1 mil', 720, W(14) - .1)}
  ${row('ok', '✅', 'Gasta menos', '14,3 km/l**', 860, W(21) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '82 cv*', 1000, W(29) - .1)}
  ${row('bad', '❌', 'Porta-malas menor', '469 L', 1140, W(39) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(22))}">* no etanol (HB20S: 80 cv) · ** na cidade, com gasolina (HB20S: 13,7)</div>
</div></div>`;

// CENA 3: HB20S, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">HB20S 2022</div>
  <div class="e47p" style="left:140px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:400px 0"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${SED(...BLUE, true)}</div></div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;1,1 mil', 720, W(43) - .1)}
  ${row('ok', '✅', 'Porta-malas maior', '475 L', 860, W(48) - .1)}
  ${row('bad', '❌', 'Bebe um pouco mais', '13,7 km/l**', 1000, W(55) - .1)}
  ${row('eq', '⚖️', '3 cilindros nos dois', '', 1140, W(58) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(44))}">* no etanol: Onix Plus 82 · HB20S 80 cv · ** na cidade, com gasolina · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando um sedã
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(62), .1)}<br>${neonWords('procurando um sedã', W(66), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(62))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(63))}">Onix Plus ou HB20S? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(69) - .2, .12)}<br>${neonWords('levaria?', W(71) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(71), BOUNCE)}">🟡 Onix Plus</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(71) + .25, BOUNCE)}">🔵 HB20S</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(72) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
