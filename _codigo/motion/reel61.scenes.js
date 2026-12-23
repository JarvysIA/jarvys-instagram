const VO = 0.5;
const W0 = [["Polo", 0, 0.4], ["ou", 0.56, 0.72], ["HB20,", 0.8, 1.92], ["2022?", 1.96, 2.88], ["Qual", 3.28, 3.36], ["você", 3.44, 3.6], ["levaria?", 3.68, 4.16], ["O", 4.56, 4.64], ["HB20", 4.72, 5.36], ["é", 5.6, 5.627], ["o", 5.653, 5.68], ["mais", 5.76, 5.92], ["barato", 6, 6.32], ["na", 6.4, 6.48], ["Fipe:", 6.56, 7.12], ["uns", 7.24, 7.36], ["7 mil", 7.44, 7.84], ["a", 7.92, 8], ["menos.", 8.12, 8.48], ["E", 8.8, 8.88], ["gasta", 8.96, 9.2], ["um", 9.24, 9.28], ["tiquinho", 9.36, 9.84], ["menos", 9.92, 10.16], ["na", 10.2, 10.24], ["cidade.", 10.32, 10.8], ["O", 11.2, 11.28], ["porta-malas", 11.4, 11.84], ["é", 11.92, 11.96], ["igual:", 12, 12.48], ["300", 12.56, 12.96], ["litros", 13.04, 13.36], ["nos", 13.44, 13.52], ["dois.", 13.6, 14.16], ["O", 14.4, 14.48], ["Polo", 14.64, 14.96], ["custa", 15.08, 15.24], ["mais.", 15.28, 15.84], ["Em", 16, 16.08], ["troca,", 16.16, 16.64], ["o", 16.667, 16.693], ["motor", 16.72, 16.96], ["é", 17, 17.04], ["um", 17.12, 17.2], ["pouco", 17.24, 17.4], ["mais", 17.44, 17.6], ["forte:", 17.68, 18.32], ["84", 18.4, 19.04], ["cavalos", 19.12, 19.52], ["no", 19.56, 19.6], ["etanol,", 19.68, 20.16], ["contra", 20.28, 20.4], ["80", 20.48, 20.88], ["do", 20.96, 21.04], ["HB20.", 21.12, 22.24], ["Os", 22.32, 22.4], ["dois", 22.48, 22.64], ["são", 22.72, 22.88], ["três", 22.96, 23.08], ["cilindros.", 23.12, 23.92], ["Manda", 24.16, 24.32], ["pra", 24.4, 24.48], ["quem", 24.52, 24.64], ["tá", 24.68, 24.72], ["procurando", 24.8, 25.12], ["um", 25.2, 25.28], ["hatch.", 25.387, 25.68], ["Qual", 26.08, 26.16], ["você", 26.2, 26.4], ["levaria?", 26.44, 27.04], ["Comenta", 27.2, 27.52], ["aí.", 27.56, 28]];
const T = {total: 31.8, s1:[0,4.9], s2:[4.9,14.75], s3:[14.75,24.5], s4:[24.5,26.45], s5:[26.45,28.8], s6:[28.8,31.8],
  breaks: [0, 4, 7, 15, 19, 26, 30, 34, 38, 43, 47, 51, 55, 60, 63, 67, 70]};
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
let h = '';

// CENA 1: gancho, Polo ou HB20?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:104px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Polo ou HB20?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card y" style="opacity:1"><i>POLO</i><b>2022</b><small>1.0 MPI · R$&nbsp;69.061</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>HB20</i><b>2022</b><small>Vision 1.0 · R$&nbsp;61.729</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Polo 1.0 MPI 2022 R$&nbsp;69.061 · HB20 Vision 1.0 2022 R$&nbsp;61.729</div>
</div></div>`;

// CENA 2: HB20, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">HB20 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${CAR(...BLUE, true)}</div></div></div>
  ${row('ok', '✅', 'Mais barato', '−R$&nbsp;7,3 mil', 720, W(11) - .1)}
  ${row('ok', '✅', 'Gasta menos', '13,1 km/l**', 860, W(20) - .1)}
  ${row('eq', '⚖️', 'Porta-malas igual', '300 L', 1000, W(27) - .1)}
  ${row('bad', '❌', 'Motor mais fraco', '80 cv*', 1140, W(31) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(21))}">* no etanol (Polo: 84 cv) · ** na cidade, com gasolina (Polo: 12,9)</div>
</div></div>`;

// CENA 3: Polo, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">POLO 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${CAR(...YEL, true)}</div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;7,3 mil', 720, W(36) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '84 cv*', 860, W(41) - .1)}
  ${row('bad', '❌', 'Gasta um pouco mais', '12,9 km/l**', 1000, W(50) - .1)}
  ${row('eq', '⚖️', '3 cilindros nos dois', '', 1140, W(56) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(42))}">* no etanol · ** na cidade, com gasolina · porta-malas: 300 L nos dois · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando um hatch
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(60), .1)}<br>${neonWords('procurando um hatch', W(64), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(60))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(61))}">Polo ou HB20? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(67) - .2, .12)}<br>${neonWords('levaria?', W(69) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(69), BOUNCE)}">🟡 Polo</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(69) + .25, BOUNCE)}">🔵 HB20</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(70) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
