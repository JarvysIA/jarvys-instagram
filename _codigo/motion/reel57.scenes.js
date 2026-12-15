const VO = 0.5;
const W0 = [["Gol", 0.0, 0.222], ["2022", 0.296, 1.296], ["ou", 1.37, 1.741], ["Argo", 1.852, 2.37], ["2022?", 2.407, 3.63], ["Qual", 3.704, 3.778], ["você", 3.815, 4.0], ["levaria?", 4.037, 4.741], ["O", 5.037, 5.111], ["Gol", 5.185, 5.481], ["é", 5.556, 5.593], ["o", 5.63, 5.667], ["mais", 5.704, 5.852], ["barato", 5.926, 6.222], ["na", 6.296, 6.37], ["Fipe:", 6.444, 6.963], ["quase", 7.0, 7.259], ["8 mil", 7.407, 7.852], ["a", 7.926, 8.0], ["menos.", 8.111, 8.63], ["E", 8.815, 8.889], ["o", 8.914, 8.938], ["motor", 8.963, 9.185], ["é", 9.222, 9.259], ["mais", 9.296, 9.407], ["forte,", 9.481, 9.926], ["84", 10.037, 10.667], ["cavalos", 10.741, 11.111], ["no", 11.148, 11.185], ["etanol.", 11.259, 11.852], ["Mas", 12.074, 12.296], ["ele", 12.37, 12.519], ["bebe", 12.593, 12.741], ["um", 12.815, 12.889], ["pouco", 12.938, 13.074], ["mais,", 13.111, 13.593], ["e", 13.704, 13.729], ["o", 13.753, 13.778], ["porta-malas", 13.889, 14.296], ["é", 14.37, 14.419], ["menor.", 14.469, 15.037], ["O", 15.333, 15.407], ["Argo", 15.481, 15.778], ["custa", 15.852, 16.074], ["mais.", 16.148, 16.63], ["Em", 16.741, 16.815], ["troca,", 16.889, 17.296], ["gasta", 17.333, 17.63], ["menos", 17.741, 17.926], ["na", 17.963, 18.0], ["cidade", 18.074, 18.519], ["e", 18.593, 18.63], ["leva", 18.667, 18.852], ["mais", 18.889, 19.037], ["mala:", 19.111, 19.556], ["300", 19.63, 20.074], ["litros.", 20.148, 20.593], ["Só", 21.037, 21.148], ["que", 21.185, 21.222], ["o", 21.259, 21.333], ["motor", 21.407, 21.481], ["é", 21.556, 21.581], ["mais", 21.605, 21.778], ["fraco,", 21.852, 22.296], ["77", 22.407, 23.037], ["cavalos.", 23.111, 23.63], ["Manda", 24.074, 24.222], ["pra", 24.296, 24.37], ["quem", 24.395, 24.444], ["tá", 24.519, 24.593], ["procurando", 24.667, 24.963], ["carro.", 25.037, 25.519], ["Qual", 25.704, 25.778], ["você", 25.815, 26.0], ["levaria?", 26.037, 26.593], ["Comenta", 26.741, 27.037], ["aí.", 27.074, 27.481]];
const T = {total: 31.4, s1:[0,5.4], s2:[5.4,15.6], s3:[15.6,24.3], s4:[24.3,26.05], s5:[26.05,28.4], s6:[28.4,31.4],
  breaks: [0, 5, 8, 16, 20, 26, 30, 36, 41, 45, 47, 51, 57, 64, 66, 72, 75]};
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
let h = '';

// CENA 1: gancho, Gol 2022 ou Argo 2022?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:118px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Gol ou Argo?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card" style="opacity:1"><i>GOL</i><b>2022</b><small>1.0 · FIPE R$&nbsp;50.861</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card y" style="opacity:1"><i>ARGO</i><b>2022</b><small>Drive 1.0 · FIPE R$&nbsp;58.734</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...BLUE, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...YEL, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Gol 1.0 2022 R$&nbsp;50.861 · Argo Drive 1.0 2022 R$&nbsp;58.734</div>
</div></div>`;

// CENA 2: Gol, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">GOL 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${CAR(...BLUE, true)}</div></div>
  ${row('ok', '✅', 'Mais barato', '−R$&nbsp;7,9 mil', 720, W(13) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '84 cv*', 860, W(25) - .1)}
  ${row('bad', '❌', 'Bebe um pouco mais', '13,3 km/l**', 1000, W(32) - .1)}
  ${row('bad', '❌', 'Porta-malas menor', '285 L', 1140, W(38) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(26))}">* no etanol (Argo: 77 cv) · ** na cidade, com gasolina (Argo: 14,1)</div>
</div></div>`;

// CENA 3: Argo, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">ARGO 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${CAR(...YEL, true)}</div></div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;7,9 mil', 720, W(43) - .1)}
  ${row('ok', '✅', 'Gasta menos', '14,1 km/l**', 860, W(47) - .1)}
  ${row('ok', '✅', 'Porta-malas maior', '300 L', 1000, W(54) - .1)}
  ${row('bad', '❌', 'Motor mais fraco', '77 cv*', 1140, W(63) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(48))}">* no etanol · ** na cidade, com gasolina · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando carro
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(66), .1)}<br>${neonWords('procurando carro', W(70), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(66))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(67))}">Gol ou Argo? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(72) - .2, .12)}<br>${neonWords('levaria?', W(74) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx" style="position:relative;margin-right:30px;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(74), BOUNCE)}">🚗 Gol</span><span class="pillx wa" style="position:relative;animation:${A('popb', .45, W(74) + .25, BOUNCE)}">🚙 Argo</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(75) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
