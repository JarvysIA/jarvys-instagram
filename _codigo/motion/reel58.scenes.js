const VO = 0.5;
const W0 = [["Strada", 0, 0.48], ["ou", 0.56, 0.76], ["Saveiro,", 0.8, 1.6], ["2022?", 1.64, 2.56], ["Qual", 2.88, 2.96], ["você", 3, 3.2], ["levaria?", 3.24, 3.76], ["A", 4.16, 4.24], ["Saveiro", 4.44, 4.88], ["é", 4.92, 4.96], ["a", 5, 5.04], ["mais", 5.2, 5.36], ["barata", 5.44, 5.76], ["na", 5.84, 5.92], ["Fipe:", 6, 6.64], ["quase", 6.68, 6.96], ["7 mil", 7.12, 7.68], ["a", 7.72, 7.76], ["menos.", 7.84, 8.44], ["E", 8.64, 8.72], ["o", 8.747, 8.773], ["motor", 8.8, 9.04], ["é", 9.08, 9.12], ["mais", 9.16, 9.28], ["forte,", 9.36, 10], ["104", 10.12, 10.64], ["cavalos", 10.72, 11.12], ["no", 11.16, 11.2], ["etanol.", 11.28, 11.92], ["Mas", 12.16, 12.32], ["bebe", 12.4, 12.56], ["mais,", 12.64, 13.16], ["e", 13.28, 13.32], ["a", 13.36, 13.4], ["caçamba", 13.44, 13.84], ["é", 13.88, 13.92], ["menor.", 14, 14.52], ["A", 14.72, 14.8], ["Strada", 14.88, 15.28], ["custa", 15.36, 15.6], ["mais.", 15.68, 16.24], ["Em", 16.4, 16.56], ["troca,", 16.68, 17.12], ["gasta", 17.16, 17.44], ["menos", 17.52, 17.76], ["na", 17.84, 17.92], ["cidade", 18.16, 18.4], ["e", 18.56, 18.6], ["a", 18.64, 18.68], ["caçamba", 18.72, 19.12], ["é", 19.24, 19.36], ["bem", 19.413, 19.52], ["maior.", 19.6, 20], ["Só", 20.4, 20.48], ["que", 20.52, 20.56], ["o", 20.6, 20.64], ["motor", 20.76, 20.88], ["é", 20.92, 20.96], ["mais", 21, 21.12], ["fraco,", 21.2, 21.68], ["88", 21.8, 22.32], ["cavalos.", 22.4, 23.2], ["Manda", 23.44, 23.6], ["pra", 23.68, 23.76], ["quem", 23.8, 23.92], ["tá", 23.96, 24], ["procurando", 24.08, 24.4], ["picape.", 24.48, 25.2], ["Qual", 25.44, 25.52], ["você", 25.6, 25.76], ["levaria?", 25.84, 26.4], ["Comenta", 26.56, 26.88], ["aí.", 26.92, 27.36]];
const T = {total: 31.2, s1:[0,4.6], s2:[4.6,15.1], s3:[15.1,23.8], s4:[23.8,25.8], s5:[25.8,28.2], s6:[28.2,31.2],
  breaks: [0, 4, 7, 15, 19, 25, 29, 32, 37, 41, 45, 49, 53, 60, 62, 68, 71]};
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
// picape de lado (desenho nosso, sem marca), com rodas girando
const PICK58 = (c, fill, spin) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M66 252 L66 140 L338 140 L366 72 Q376 58 400 58 L522 58 Q546 58 562 80 L626 146 L682 158 Q714 166 716 200 L718 238 Q718 252 702 252 Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M384 84 L362 132 H458 V84Z M484 84 V132 H596 L548 90 Q540 84 530 84Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M80 150 H330" stroke="${c}" stroke-opacity=".5" stroke-width="6"/>
 ${spin ? WH(170) + WH(584) : `<circle cx="170" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="170" cy="252" r="22" fill="#97a7b7"/><circle cx="584" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><circle cx="584" cy="252" r="22" fill="#97a7b7"/>`}
 <rect x="684" y="178" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
let h = '';

// CENA 1: gancho, Strada ou Saveiro?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:104px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Strada ou Saveiro?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card y" style="opacity:1"><i>STRADA</i><b>2022</b><small>Endurance 1.4 · R$&nbsp;68.030</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card" style="opacity:1"><i>SAVEIRO</i><b>2022</b><small>Robust 1.6 · R$&nbsp;61.369</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${PICK58(...YEL, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${PICK58(...BLUE, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de dezembro/2026: Strada Endurance 1.4 cabine Plus 2022 R$&nbsp;68.030 · Saveiro Robust 1.6 cabine simples 2022 R$&nbsp;61.369</div>
</div></div>`;

// CENA 2: Saveiro, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">SAVEIRO 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${PICK58(...BLUE, true)}</div></div></div>
  ${row('ok', '✅', 'Mais barata', '−R$&nbsp;6,7 mil', 720, W(11) - .1)}
  ${row('ok', '✅', 'Motor mais forte', '104 cv*', 860, W(21) - .1)}
  ${row('bad', '❌', 'Bebe mais', '10,8 km/l**', 1000, W(30) - .1)}
  ${row('bad', '❌', 'Caçamba menor', '924 L', 1140, W(34) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(22))}">* no etanol (Strada: 88 cv) · ** na cidade, com gasolina (Strada: 11,9)</div>
</div></div>`;

// CENA 3: Strada, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">STRADA 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${PICK58(...YEL, true)}</div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;6,7 mil', 720, W(39) - .1)}
  ${row('ok', '✅', 'Gasta menos', '11,9 km/l**', 860, W(43) - .1)}
  ${row('ok', '✅', 'Caçamba bem maior', '1.354 L', 1000, W(49) - .1)}
  ${row('bad', '❌', 'Motor mais fraco', '88 cv*', 1140, W(56) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(44))}">* no etanol · ** na cidade, com gasolina · carga: Strada 720 kg, Saveiro 712 kg · ficha técnica: Ficha Completa</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando picape
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(62), .1)}<br>${neonWords('procurando picape', W(66), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(62))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(63))}">Strada ou Saveiro? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(68) - .2, .12)}<br>${neonWords('levaria?', W(70) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(70), BOUNCE)}">🟡 Strada</span><span class="pillx" style="position:relative;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(70) + .25, BOUNCE)}">🔵 Saveiro</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(71) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
