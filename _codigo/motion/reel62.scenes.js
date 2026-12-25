const VO = 0.5;
const W0 = [["Onix", 0, 0.56], ["ou", 0.64, 0.72], ["Argo,", 0.8, 1.36], ["2022?", 1.4, 2.32], ["Qual", 2.64, 2.72], ["você", 2.8, 2.96], ["levaria?", 3.04, 3.72], ["O", 4, 4.08], ["Argo", 4.16, 4.56], ["é", 4.6, 4.64], ["o", 4.68, 4.72], ["mais", 4.8, 4.96], ["barato", 5.04, 5.36], ["na", 5.44, 5.52], ["Fipe:", 5.56, 6.16], ["uns", 6.28, 6.4], ["2,5 mil", 6.48, 7.2], ["a", 7.28, 7.36], ["menos.", 7.48, 7.92], ["E", 8.08, 8.107], ["o", 8.133, 8.16], ["porta-malas", 8.28, 8.72], ["é", 8.76, 8.8], ["maior:", 8.88, 9.44], ["300", 9.48, 9.92], ["litros,", 10, 10.48], ["contra", 10.6, 10.72], ["275.", 10.8, 12.48], ["No", 12.52, 12.56], ["consumo,", 12.8, 13.36], ["quase", 13.4, 13.6], ["empate.", 13.72, 14.48], ["O", 14.52, 14.56], ["Onix", 14.64, 14.96], ["custa", 15.08, 15.24], ["mais.", 15.28, 15.84], ["Em", 16, 16.08], ["troca,", 16.16, 16.64], ["o", 16.667, 16.693], ["motor", 16.72, 16.96], ["é", 17, 17.04], ["um", 17.12, 17.2], ["pouco", 17.24, 17.4], ["mais", 17.44, 17.6], ["forte:", 17.68, 18.24], ["82", 18.36, 18.88], ["cavalos", 18.96, 19.36], ["no", 19.4, 19.44], ["etanol,", 19.48, 19.92], ["contra", 20.08, 20.24], ["77", 20.32, 21.08], ["do", 21.12, 21.28], ["Argo.", 21.4, 21.92], ["Os", 22, 22.08], ["dois", 22.12, 22.24], ["são", 22.36, 22.48], ["três", 22.52, 22.64], ["cilindros.", 22.72, 23.6], ["Manda", 23.653, 23.76], ["pra", 23.84, 23.92], ["quem", 23.96, 24.04], ["tá", 24.08, 24.16], ["procurando", 24.24, 24.56], ["um", 24.6, 24.64], ["hatch.", 24.68, 25.36], ["Qual", 25.4, 25.44], ["você", 25.52, 25.68], ["levaria?", 25.76, 26.48], ["Comenta", 26.56, 26.88], ["aí.", 26.92, 27.36]];
const T = {total: 31.2, s1:[0,4.35], s2:[4.35,14.85], s3:[14.85,24.1], s4:[24.1,25.85], s5:[25.85,28.2], s6:[28.2,31.2],
  breaks: [0, 4, 7, 15, 19, 24, 28, 32, 36, 41, 45, 49, 53, 58, 62, 65, 68]};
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

// CENA 1: gancho, Onix ou Argo?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:104px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Onix ou Argo?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card y" style="opacity:1"><i>ONIX</i><b>2022</b><small>LT 1.0 · R$&nbsp;61.275</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>ARGO</i><b>2022</b><small>Drive 1.0 · R$&nbsp;58.734</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Onix LT 1.0 2022 R$&nbsp;61.275 · Argo Drive 1.0 2022 R$&nbsp;58.734</div>
</div></div>`;

// CENA 2: Argo, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">ARGO 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${CAR(...BLUE, true)}</div></div></div>
  ${row('ok', '✅', 'Mais barato', '−R$&nbsp;2,5 mil', 720, W(11) - .1)}
  ${row('ok', '✅', 'Porta-malas maior', '300 L', 860, W(21) - .1)}
  ${row('eq', '⚖️', 'Consumo quase igual', '14,1 km/l**', 1000, W(28) - .1)}
  ${row('bad', '❌', 'Motor mais fraco', '77 cv*', 1140, W(30) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(22))}">* no etanol (Onix: 82 cv) · ** na cidade, com gasolina (Onix: 13,9)</div>
</div></div>`;

// CENA 3: Onix, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">ONIX 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${CAR(...YEL, true)}</div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;2,5 mil', 720, W(34) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '82 cv*', 860, W(39) - .1)}
  ${row('bad', '❌', 'Porta-malas menor', '275 L', 1000, W(49) - .1)}
  ${row('eq', '⚖️', '3 cilindros nos dois', '', 1140, W(54) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(40))}">* no etanol · consumo na cidade, com gasolina: Onix 13,9 · Argo 14,1 km/l · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando um hatch
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(58), .1)}<br>${neonWords('procurando um hatch', W(62), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(58))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(59))}">Onix ou Argo? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(65) - .2, .12)}<br>${neonWords('levaria?', W(67) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(67), BOUNCE)}">🟡 Onix</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(67) + .25, BOUNCE)}">🔵 Argo</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(68) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
