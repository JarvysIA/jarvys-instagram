// reel curto 22: frase mais forte do reel 63, "Vai pra praia? O sal enferruja o carro por baixo." (12 s, sem narração)
const T = {total: 12, s1:[0,2.8], s2:[2.8,7.0], s3:[7.0,10.3], s4:[10.3,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// carro de lado (desenho nosso, sem marca), do reel 47
const WH = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="252" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 252 H${cx + 40} M${cx} 212 V292" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="252" r="16" fill="#97a7b7"/></g>`;
const CAR = (c, fill) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M60 230 L80 170 Q90 150 120 146 L220 140 L300 70 Q318 56 345 56 L520 56 Q548 56 566 76 L640 146 L690 156 Q720 162 722 196 L724 236 Q724 250 708 250 L70 250 Q56 250 60 230Z" fill="${fill}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M318 82 L270 140 H440 V82Z M468 82 V140 H610 L556 88 Q550 82 540 82Z" fill="rgba(255,255,255,.10)" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
 ${WH(190) + WH(586)}
 <rect x="690" y="176" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;


// sol com raios
const SUN = `<svg width="300" height="300" viewBox="0 0 300 300" style="overflow:visible"><g class="e63rays">${Array.from({length: 12}, (_, k) => `<rect x="144" y="6" width="12" height="54" rx="6" fill="#f9c718" transform="rotate(${k * 30} 150 150)"/>`).join('')}</g><circle cx="150" cy="150" r="78" fill="#f9c718"/><circle cx="150" cy="150" r="78" fill="none" stroke="#ffe58a" stroke-width="8"/></svg>`;
// ondas do mar
const SEA = `<svg width="1080" height="200" viewBox="0 0 1080 200" style="overflow:visible"><g class="e63wave"><path d="M-200 60 Q-110 20 -20 60 T160 60 T340 60 T520 60 T700 60 T880 60 T1060 60 T1240 60 V200 H-200Z" fill="rgba(58,199,255,.28)"/></g><g class="e63wave b"><path d="M-200 110 Q-110 70 -20 110 T160 110 T340 110 T520 110 T700 110 T880 110 T1060 110 T1240 110 V200 H-200Z" fill="rgba(58,199,255,.45)"/></g><rect x="0" y="150" width="1080" height="80" fill="#e9c98a" opacity=".85"/></svg>`;
// chassi visto de baixo, com ferrugem aparecendo
const RUST = (x, y, r, at) => `<circle class="e63rust" style="animation-delay:${at}s" cx="${x}" cy="${y}" r="${r}" fill="#c0612b"/>`;
const BOLT = (x, y) => `<g><circle cx="${x}" cy="${y}" r="20" fill="#97a7b7" stroke="#d9e2ea" stroke-width="5"/><path d="M${x - 10} ${y} H${x + 10}" stroke="#36506a" stroke-width="5"/></g>`;
const CHASSIS = (at) => `<svg width="860" height="560" viewBox="0 0 860 560" style="overflow:visible">
 <rect x="150" y="20" width="70" height="520" rx="16" fill="#2a3442" stroke="#97a7b7" stroke-width="8"/>
 <rect x="640" y="20" width="70" height="520" rx="16" fill="#2a3442" stroke="#97a7b7" stroke-width="8"/>
 ${[90, 270, 450].map(y => `<rect x="220" y="${y}" width="420" height="44" rx="10" fill="#2a3442" stroke="#97a7b7" stroke-width="6"/>`).join('')}
 ${[[60,80],[60,480],[800,80],[800,480]].map(([x,y]) => `<rect x="${x - 50}" y="${y - 70}" width="100" height="140" rx="24" fill="#0b1626" stroke="#5d7186" stroke-width="6"/>`).join('')}
 ${BOLT(185, 112) + BOLT(675, 112) + BOLT(185, 292) + BOLT(675, 292) + BOLT(185, 472) + BOLT(675, 472)}
 ${RUST(200, 150, 26, at) + RUST(660, 230, 30, at + .3) + RUST(420, 292, 24, at + .6) + RUST(190, 400, 34, at + .9) + RUST(670, 450, 26, at + 1.2) + RUST(330, 470, 22, at + 1.5) + RUST(520, 110, 20, at + 1.8)}
 ${RUST(675, 112, 14, at + 2.1) + RUST(185, 292, 14, at + 2.3) + RUST(675, 472, 14, at + 2.5)}
</svg>`;
// grãos de sal caindo
const SALT = (n, at) => Array.from({length: n}, (_, k) => `<i class="e63salt" style="left:${80 + (k * 137) % 900}px;animation-delay:${(at + (k % 7) * .28).toFixed(2)}s"></i>`).join('');

let h = '';
// CENA 1: gancho, carro na praia
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>FÉRIAS NA PRAIA</span></div>
  <div class="hd c" style="top:380px;font-size:104px;line-height:1.04;white-space:nowrap">Vai pra praia<br><span class="w neon" style="opacity:1">nas férias?</span></div>
  <div class="abs" style="left:760px;top:600px;opacity:1">${SUN}</div>
  <div class="abs" style="left:0;top:980px;opacity:1">${SEA}</div>
  <div class="abs" style="left:160px;top:780px;opacity:1"><div style="transform:scale(.82);transform-origin:left top">${CAR('#3ac7ff', 'rgba(58,199,255,.14)')}</div></div>
</div></div>`;

// CENA 2: o sal enferruja o carro por baixo
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:92px;line-height:1.06;white-space:nowrap">${words('O sal enferruja', 2.9, .12)}<br><span class="w neon" style="animation:${A('word', .5, 3.3)}">o carro por baixo</span></div>
  <div class="abs" style="left:0;top:600px;width:1080px;height:620px;overflow:hidden">${SALT(22, 3.0)}</div>
  <div class="abs" style="left:110px;top:620px;animation:${A('popb', .5, 3.1, BOUNCE)}">${CHASSIS(3.8)}</div>
  <div class="abs" style="left:0;right:0;top:1240px;text-align:center"><span class="pillx wa" style="position:relative;font-size:48px;animation:${A('popb', .45, 4.6, BOUNCE)}">🔩 Chassi e parafusos</span></div>
</div></div>`;

// CENA 3: quando voltar
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:96px;line-height:1.06">${words('Quando', 7.1, .1)} <span class="w neon" style="animation:${A('word', .5, 7.25)}">voltar:</span></div>
  <div class="c9why ok" style="top:560px;animation:${A('stIn', .45, 7.4)}"><em>🚿</em><div><b>Lava o carro inteiro</b></div></div>
  <div class="c9why ok" style="top:750px;animation:${A('stIn', .45, 7.9)}"><em>⬇️</em><div><b>Por baixo também</b><span>chassi e caixas de roda</span></div></div>
  <div class="c9why ok" style="top:970px;animation:${A('stIn', .45, 8.4)}"><em>🧹</em><div><b>Aspira a areia</b></div></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Qual praia você vai?', 10.35, .08)}<br><span class="w neon" style="animation:${A('word', .5, 10.6)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.5, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.7, BOUNCE)}">📲 Manda pra quem vai pra praia</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.85)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 11.0)}">App 100% grátis</div>
</div></div>`;

