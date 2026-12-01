const VO = 0.5;
const W0 = [["R$ 60 mil.",0,1.36],["Onix",1.6,2.12],["2021",2.24,3.24],["ou",3.44,3.52],["HB20",3.64,4.32],["2021?",4.4,5.76],["O",5.8,5.84],["Onix",5.92,6.24],["1.0",6.28,6.88],["tem",7.04,7.28],["seis",7.36,7.52],["marchas",7.6,8.08],["e",8.16,8.24],["faz",8.32,8.48],["mais",8.56,8.8],["quilômetros",8.88,9.28],["por",9.36,9.44],["litro.",9.52,10.08],["Mas",10.32,10.4],["o",10.48,10.52],["porta-malas",10.56,11.04],["é",11.12,11.16],["menor,",11.2,11.84],["e",11.88,11.92],["o",11.96,12],["motor",12.2,12.4],["usa",12.52,12.64],["correia",12.72,12.96],["dentada.",13.08,13.8],["O",14.08,14.16],["HB20",14.24,14.88],["tem",15.04,15.12],["porta-malas",15.2,15.76],["maior",15.84,16.16],["e",16.32,16.4],["corrente",16.48,16.88],["no",16.92,16.96],["motor.",17.04,17.84],["Mas",17.92,18],["o",18.08,18.16],["câmbio",18.2,18.48],["é",18.52,18.56],["de",18.64,18.72],["cinco",18.8,19.04],["marchas,",19.12,19.76],["e",19.8,19.84],["ele",19.92,20],["bebe",20.08,20.24],["um",20.32,20.4],["pouco",20.453,20.64],["mais.",20.72,21.32],["Manda",21.6,21.76],["pra",21.84,21.92],["quem",21.947,22],["tá",22.08,22.16],["procurando",22.24,22.56],["carro.",22.64,23.36],["Qual",23.44,23.52],["você",23.6,23.76],["levaria?",23.8,24.56],["Comenta",24.64,24.88],["aí.",24.96,25.36]];
const T = {total: 29.5, s1:[0,6.55], s2:[6.55,14.45], s3:[14.45,22.0], s4:[22.0,23.85], s5:[23.85,26.4], s6:[26.4,29.5],
  breaks: [0, 1, 6, 9, 12, 18, 23, 29, 31, 34, 38, 45, 51, 57, 60]};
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

// CENA 1: gancho, R$ 60 mil: Onix 2021 ou HB20 2021?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie lev"><span>LEVARIA?</span></div>
  <div class="e47big" style="top:300px">R$ 60 mil</div>
  <div class="hd c" style="top:500px;font-size:84px;line-height:1.08"><span class="w" style="opacity:1">Qual você</span> <span class="w neon" style="opacity:1">levaria?</span></div>
  <div class="e47vs" style="top:690px">
    <div class="e47card" style="opacity:1"><i>ONIX</i><b>2021</b><small>1.0 LT manual</small></div>
    <div class="e47ou" style="opacity:1">OU</div>
    <div class="e47card y" style="opacity:1"><i>HB20</i><b>2021</b><small>1.0 Vision manual</small></div>
  </div>
  <div class="e47p" style="left:-10px;top:1010px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...BLUE, true)}</div></div>
  <div class="e47p" style="left:560px;top:1010px;opacity:1;transform:scale(.62);transform-origin:0 0"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.2, 0)}">${CAR(...YEL, true)}</div></div></div>
  <div class="e47src" style="top:1250px;animation:${A('fade', .5, W(1))}">FIPE de novembro/2026: Onix 1.0 LT 2021 R$ 58.010 · HB20 1.0 Vision 2021 R$ 60.882</div>
</div></div>`;

// CENA 2: Onix, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="e47name" style="top:170px;color:var(--neon);text-shadow:0 0 40px rgba(58,199,255,.55);animation:${A('popb', .45, W(7) - .25, BOUNCE)}">ONIX 2021</div>
  <div class="e47p" style="left:160px;top:330px;transform:scale(1);opacity:1"><div style="animation:${A('drive47', 1.1, T.s2[0] + .1)}">${CAR(...BLUE, true)}</div></div>
  ${row('ok', '✅', '6 marchas', '', 720, W(10) - .1)}
  ${row('ok', '✅', 'Mais km por litro', '13,9 km/l*', 860, W(14) - .1)}
  ${row('bad', '❌', 'Porta-malas menor', '275 L', 1000, W(20) - .1)}
  ${row('bad', '❌', 'Correia dentada', '', 1140, W(27) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(15))}">* na cidade, com gasolina (Inmetro)</div>
</div></div>`;

// CENA 3: HB20, prós e contras
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="e47name" style="top:170px;color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);animation:${A('popb', .45, W(30) - .25, BOUNCE)}">HB20 2021</div>
  <div class="e47p" style="left:160px;top:330px;opacity:1"><div style="transform:scaleX(-1);transform-origin:380px 0"><div style="animation:${A('drive47', 1.1, T.s3[0] + .1)}">${CAR(...YEL, true)}</div></div></div>
  ${row('ok', '✅', 'Porta-malas maior', '300 L', 720, W(32) - .1)}
  ${row('ok', '✅', 'Corrente no motor', '', 860, W(35) - .1)}
  ${row('bad', '❌', '5 marchas', '', 1000, W(43) - .1)}
  ${row('bad', '❌', 'Bebe um pouco mais', '12,8 km/l*', 1140, W(47) - .1)}
  <div class="e47src" style="top:1290px;animation:${A('fade', .4, W(48))}">* na cidade, com gasolina (Inmetro)</div>
</div></div>`;

// CENA 4: manda pra quem tá procurando carro
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:220px;font-size:96px;line-height:1.06">${words('Manda pra quem', W(51), .1)}<br>${neonWords('tá procurando carro', W(54), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(51))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(52))}">Olha isso antes de fechar negócio 👀</div>
</div></div>`;

// CENA 5: qual você levaria? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:240px;font-size:110px;line-height:1.06">${words('Qual você', W(57) - .2, .12)}<br>${neonWords('levaria?', W(59) - .1, .14)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap"><span class="pillx" style="position:relative;margin-right:30px;background:rgba(58,199,255,.14);border:3px solid rgba(58,199,255,.6);color:var(--neon);animation:${A('popb', .45, W(59), BOUNCE)}">🚗 Onix</span><span class="pillx wa" style="position:relative;animation:${A('popb', .45, W(59) + .25, BOUNCE)}">🚙 HB20</span></div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(60) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
