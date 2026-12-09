const VO = 0.5;
const W0 = [["Kwid", 0, 0.24], ["2022", 0.32, 1.44], ["ou", 1.52, 2.16], ["Mobi", 2.4, 2.72], ["2022?", 2.8, 3.76], ["Qual", 4.16, 4.24], ["você", 4.28, 4.48], ["levaria?", 4.52, 5.2], ["O", 5.44, 5.52], ["Kwid", 5.6, 6], ["é", 6.08, 6.16], ["mais", 6.2, 6.32], ["barato", 6.4, 6.72], ["na", 6.8, 6.88], ["Fipe.", 6.96, 7.36], ["Porta-malas", 7.68, 8.24], ["de", 8.28, 8.32], ["290", 8.4, 9.2], ["litros,", 9.36, 9.84], ["e", 9.92, 10], ["gasta", 10.08, 10.32], ["menos.", 10.4, 11.04], ["Mas", 11.28, 11.44], ["o", 11.48, 11.52], ["motor", 11.68, 11.84], ["de", 11.92, 12], ["3", 12.04, 12.16], ["cilindros", 12.24, 12.8], ["vibra", 12.88, 13.12], ["mais.", 13.2, 13.84], ["O", 14.08, 14.12], ["Mobi", 14.16, 14.48], ["sai", 14.56, 14.72], ["uns", 14.8, 14.96], ["R$ 5 mil", 15.04, 15.36], ["a", 15.44, 15.48], ["mais.", 15.52, 16.04], ["Motor", 16.16, 16.4], ["de", 16.48, 16.56], ["4", 16.6, 16.8], ["cilindros,", 16.88, 17.6], ["um", 17.64, 17.68], ["pouco", 17.84, 18], ["mais", 18.08, 18.24], ["forte.", 18.32, 18.72], ["Só", 19.12, 19.2], ["que", 19.24, 19.28], ["o", 19.32, 19.36], ["porta-malas", 19.44, 19.92], ["é", 20, 20.04], ["de", 20.08, 20.16], ["200", 20.24, 20.72], ["litros,", 20.8, 21.36], ["e", 21.4, 21.44], ["ele", 21.52, 21.6], ["bebe", 21.68, 21.92], ["mais.", 22, 22.64], ["Manda", 22.88, 23.04], ["pra", 23.12, 23.2], ["quem", 23.227, 23.28], ["tá", 23.36, 23.44], ["procurando", 23.52, 23.84], ["o", 23.88, 23.92], ["primeiro", 24, 24.24], ["carro.", 24.36, 24.64], ["Qual", 24.96, 25.04], ["você", 25.12, 25.28], ["levaria?", 25.32, 25.92], ["Comenta", 26.08, 26.4], ["aí.", 26.44, 26.88]];
const T = {total: 30.6, s1:[0,5.75], s2:[5.75,14.35], s3:[14.35,23.15], s4:[23.15,25.25], s5:[25.25,27.6], s6:[27.6,30.6],
  breaks: [0, 5, 8, 15, 19, 22, 26, 30, 34, 37, 41, 45, 49, 53, 57, 61, 65, 68]};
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

// CENA 1: gancho, Kwid 2022 ou Mobi 2022?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="hd c" style="top:270px;font-size:118px;line-height:1.04;white-space:nowrap"><span class="w" style="opacity:1">Kwid ou Mobi?</span><br><span class="w neon" style="opacity:1;font-size:84px">Qual você levaria?</span></div>
  <div class="e47vs" style="top:600px">
    <div class="e47card" style="opacity:1"><i>KWID</i><b>2022</b><small>Zen 1.0 · FIPE R$&nbsp;44.308</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card y" style="opacity:1"><i>MOBI</i><b>2022</b><small>Like 1.0 · FIPE R$&nbsp;50.032</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...BLUE, true)}</div></div>
  <div class="e47p" style="left:560px;top:960px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...YEL, true)}</div></div></div>
  <div class="e47src" style="top:1215px;animation:${A('fade', .5, W(1))}">FIPE de novembro/2026: Kwid Zen 1.0 2022 R$&nbsp;44.308 · Mobi Like 1.0 2022 R$&nbsp;50.032</div>
</div></div>`;

// CENA 2: Kwid, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, T.s2[0] + .15, BOUNCE)}">KWID 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${CAR(...BLUE, true)}</div></div>
  ${row('ok', '✅', 'Mais barato', 'R$&nbsp;44.308', 720, W(11) - .1)}
  ${row('ok', '✅', 'Porta-malas', '290 L', 860, W(15) - .1)}
  ${row('ok', '✅', 'Gasta menos', '15,3 km/l*', 1000, W(20) - .1)}
  ${row('bad', '❌', '3 cilindros: vibra mais', '', 1140, W(26) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(21))}">* na cidade, com gasolina (tabela PBE 2023)</div>
</div></div>`;

// CENA 3: Mobi, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, T.s3[0] + .15, BOUNCE)}">MOBI 2022</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${CAR(...YEL, true)}</div></div></div>
  ${row('bad', '❌', 'Custa mais', '+R$&nbsp;5,7 mil', 720, W(32) - .1)}
  ${row('ok', '✅', '4 cilindros, + forte', '74 cv*', 860, W(39) - .1)}
  ${row('bad', '❌', 'Porta-malas', '200 L', 1000, W(48) - .1)}
  ${row('bad', '❌', 'Bebe mais', '13,5 km/l**', 1140, W(55) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(40))}">* no etanol (Kwid: 71 cv) · ** na cidade, com gasolina (PBE 2023)</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando o primeiro carro
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Manda pra quem tá', W(57), .1)}<br>${neonWords('procurando o 1º carro', W(61), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(57))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(58))}">Kwid ou Mobi? Olha isso 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(65) - .2, .12)}<br>${neonWords('levaria?', W(67) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx" style="position:relative;margin-right:30px;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(67), BOUNCE)}">🚗 Kwid</span><span class="pillx wa" style="position:relative;animation:${A('popb', .45, W(67) + .25, BOUNCE)}">🚙 Mobi</span></div>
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
