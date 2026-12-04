const VO = 0.5;
const W0 = [["Dono", 0, 0.28], ["de", 0.32, 0.4], ["Strada,", 0.52, 1.04], ["olha", 1.12, 1.28], ["isso.", 1.4, 1.68], ["Na", 2.08, 2.16], ["cabine", 2.24, 2.48], ["Plus,", 2.56, 3.04], ["a", 3.08, 3.12], ["carga", 3.2, 3.44], ["útil", 3.52, 3.76], ["é", 3.8, 3.84], ["de", 3.88, 3.92], ["até", 4, 4.16], ["720 kg.", 4.24, 5.92], ["Na", 6.08, 6.16], ["cabine", 6.24, 6.48], ["dupla,", 6.56, 7.04], ["650.", 7.08, 8.8], ["Só", 8.84, 8.92], ["que", 8.96, 9], ["esse", 9.04, 9.2], ["número", 9.24, 9.52], ["conta", 9.6, 9.84], ["quem", 9.92, 10.16], ["vai", 10.2, 10.32], ["dentro.", 10.4, 10.8], ["Dois", 11.2, 11.36], ["adultos", 11.44, 11.84], ["de", 11.88, 11.92], ["80 kg", 12.04, 12.8], ["já", 12.84, 12.96], ["são", 13.04, 13.2], ["160.", 13.28, 14.24], ["Sobra", 14.48, 14.8], ["bem", 14.88, 15.04], ["menos", 15.12, 15.36], ["pra", 15.44, 15.52], ["caçamba.", 15.64, 16.32], ["E", 16.56, 16.6], ["a", 16.64, 16.68], ["tampa", 16.72, 16.96], ["aberta", 17.04, 17.36], ["aguenta", 17.44, 17.68], ["até", 17.76, 17.92], ["400 kg.", 18, 19.36], ["Carregou?", 19.52, 20], ["Calibra", 20.4, 20.72], ["o", 20.76, 20.8], ["pneu", 20.84, 21.12], ["com", 21.16, 21.2], ["a", 21.24, 21.28], ["pressão", 21.44, 21.6], ["de", 21.68, 21.76], ["carro", 21.84, 22], ["carregado", 22.08, 22.64], ["do", 22.68, 22.72], ["manual.", 22.96, 23.36], ["Manda", 23.52, 23.68], ["pra", 23.76, 23.84], ["quem", 23.88, 24], ["tem", 24.08, 24.16], ["Strada.", 24.28, 24.84], ["E", 25.04, 25.12], ["você,", 25.16, 25.64], ["carrega", 25.76, 26.08], ["muito", 26.16, 26.32], ["peso?", 26.44, 26.96], ["Comenta", 27, 27.28], ["aí.", 27.32, 27.76]];
const T = {total: 31.8, s1:[0,2.4], s2:[2.4,9.2], s3:[9.2,16.9], s4:[16.9,19.85], s5:[19.85,23.85], s6:[23.85,25.4], s7:[25.4,28.8], s8:[28.8,31.8],
  breaks: [0, 5, 9, 15, 19, 23, 27, 31, 34, 39, 43, 46, 47, 52, 58, 63, 68]};
T.words = W0.map(([w,a,b]) => [w, +(a+VO).toFixed(3), +(b+VO).toFixed(3)]);
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .55, s[0]), last ? '' : A('sceneOut', .45, s[1] - .45, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .55, at + i * step)}">${w}</span>`).join('');
const neonWords = (txt, at, step) => words(txt, at, step, 'neon');
const still = (txt, cls='') => txt.split(' ').map(w => `<span class="w ${cls}" style="opacity:1">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
const pill = (cls, txt, at, fs = 40, mr = 0) => `<span class="pillx ${cls}" style="position:relative;font-size:${fs}px;${mr ? `margin-right:${mr}px;` : ''}animation:${A('popb', .45, at, BOUNCE)}">${txt}</span>`;
// picape compacta de lado (desenho nosso, sem marca), frente para a direita
const WHL = (cx) => `<g class="e47wh"><circle cx="${cx}" cy="254" r="62" fill="#0b1626" stroke="#e8f1f8" stroke-width="12"/><path d="M${cx - 40} 254 H${cx + 40} M${cx} 214 V294" stroke="#97a7b7" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="254" r="16" fill="#97a7b7"/></g>`;
const PICK = (open = false, spin = true) => `<svg width="760" height="330" viewBox="0 0 760 330" style="overflow:visible">
 <path d="M66 252 L66 140 L338 140 L366 72 Q376 58 400 58 L522 58 Q546 58 562 80 L626 146 L682 158 Q714 166 716 200 L718 238 Q718 252 702 252 Z" fill="rgba(58,199,255,.12)" stroke="#3ac7ff" stroke-width="10" stroke-linejoin="round"/>
 <path d="M384 84 L362 132 H458 V84Z M484 84 V132 H596 L548 90 Q540 84 530 84Z" fill="rgba(58,199,255,.2)" stroke="#3ac7ff" stroke-width="6" stroke-linejoin="round"/>
 <path d="M80 150 H330" stroke="rgba(58,199,255,.45)" stroke-width="6"/>
 <rect x="58" y="214" width="662" height="16" rx="8" fill="rgba(58,199,255,.25)"/>
 ${open ? `<g style="transform-box:view-box;transform-origin:66px 240px;animation:${A('gate49', .8, T.s4[0] + .4)}"><rect x="-44" y="232" width="110" height="18" rx="6" fill="#3ac7ff"/></g>` : ''}
 ${spin ? WHL(170) + WHL(584) : WHL(170).replace('class="e47wh"', '') + WHL(584).replace('class="e47wh"', '')}
 <rect x="684" y="178" width="30" height="20" rx="6" fill="#f9c718"/>
</svg>`;
const BOX = (w, h, txt, fs = 34) => `<div style="width:${w}px;height:${h}px;border-radius:14px;background:rgba(242,181,59,.25);border:5px solid #f2b53b;display:flex;align-items:center;justify-content:center;font-size:${fs}px;font-weight:800;color:#ffd77a;white-space:nowrap">${txt}</div>`;
const PERSON = (c = '#e8f1f8') => `<svg width="150" height="230" viewBox="0 0 150 230"><circle cx="75" cy="48" r="38" fill="${c}"/><path d="M15 226 V150 Q15 100 75 100 Q135 100 135 150 V226Z" fill="${c}"/></svg>`;
const GAUGE49 = (a) => `<svg width="400" height="400" viewBox="0 0 400 400">
 <circle cx="200" cy="200" r="180" fill="#0b1626" stroke="#e8f1f8" stroke-width="14"/>
 ${Array.from({length: 11}, (_, k) => `<rect x="196" y="38" width="8" height="${k % 5 ? 22 : 38}" rx="4" fill="#97a7b7" transform="rotate(${-110 + k * 22} 200 200)"/>`).join('')}
 <path d="M200 200 L200 60" stroke="#f9c718" stroke-width="12" stroke-linecap="round" class="e49ndl" style="--a:${a}deg;animation-delay:${W(47)}s"/>
 <circle cx="200" cy="200" r="22" fill="#f9c718"/>
 <text x="200" y="300" text-anchor="middle" font-family="Orbitron" font-weight="700" font-size="40" fill="#97a7b7">PSI</text>
</svg>`;
let h = '';

// CENA 1: gancho, DONO DE STRADA
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie strada"><span>SEU STRADA</span></div>
  <div class="hd c" style="top:290px;font-size:110px">${still('Dono de')}</div>
  <div class="e42big" style="top:430px;font-size:200px">STRADA</div>
  <div class="hd c" style="top:690px;font-size:96px">${still('olha isso 👀')}</div>
  <div class="e42p" style="left:160px;top:900px;opacity:1"><div style="animation:${A('drive47', 1.0, 0)}">${PICK()}</div></div>
  <div class="stamp" style="top:1300px;--r:-6deg;font-size:80px;white-space:nowrap;border-color:var(--warn);color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);box-shadow:0 0 60px rgba(249,199,24,.35);animation:${A('pop', .5, W(3) - .1, BOUNCE)}">A CARGA</div>
</div></div>`;

// CENA 2: Plus 720 kg, dupla 650 kg
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:150px;font-size:96px;line-height:1.06">${words('Carga útil', W(9), .16)}<br>${neonWords('da Strada', W(9) + .4, .14)}</div>
  <div class="e42p" style="left:160px;top:420px;animation:${A('stIn', .5, T.s2[0] + .1)}"><div style="animation:sag49 1.6s ease-in-out ${W(14)}s infinite">${PICK(false, false)}</div></div>
  <div class="e42p" style="left:250px;top:478px;animation:${A('drop49', .6, W(13), BOUNCE)}">${BOX(150, 110, '📦', 60)}</div>
  <div class="e42p" style="left:410px;top:516px;animation:${A('drop49', .6, W(13) + .25, BOUNCE)}">${BOX(110, 72, '📦', 40)}</div>
  <div class="e42card" style="left:110px;top:820px;animation:${A('popb', .45, W(14) - .1, BOUNCE)}"><em style="font-size:44px;font-family:Orbitron;font-weight:700;color:var(--neon)">PLUS</em><b>720 kg</b></div>
  <div class="e42ou" style="top:935px;animation:${A('fade', .3, W(15))}">OU</div>
  <div class="e42card" style="left:610px;top:820px;border-color:rgba(249,199,24,.6);animation:${A('popb', .45, W(18) - .1, BOUNCE)}"><em style="font-size:44px;font-family:Orbitron;font-weight:700;color:var(--warn)">DUPLA</em><b>650 kg</b></div>
  <div class="e47src" style="top:1170px;animation:${A('fade', .4, W(18) + .3)}">Strada lançada em 2020, dados da Fiat e do AutoPapo</div>
</div></div>`;

// CENA 3: conta quem vai dentro: 2 x 80 = 160, sobra 560
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:140px;font-size:92px;line-height:1.06">${words('Conta quem', W(23), .14)}<br><span class="w red" style="animation:${A('word', .55, W(25))}">vai</span> <span class="w red" style="animation:${A('word', .55, W(26))}">dentro</span></div>
  <div class="e42p" style="left:330px;top:390px;animation:${A('popb', .45, W(27), BOUNCE)}">${PERSON()}</div>
  <div class="e42p" style="left:600px;top:390px;animation:${A('popb', .45, W(28), BOUNCE)}">${PERSON()}</div>
  <div class="e48lbl" style="left:310px;top:640px;animation:${A('popb', .4, W(30), BOUNCE)}">80 kg</div>
  <div class="e48lbl" style="left:580px;top:640px;animation:${A('popb', .4, W(30) + .15, BOUNCE)}">80 kg</div>
  <div class="e49seg" style="left:150px;top:750px;color:var(--muted);animation:${A('fade', .4, W(22))}">Cabine Plus: 720 kg</div>
  <div class="e49stack" style="top:810px;animation:${A('fade', .3, W(22))}"><i class="g" style="animation:${A('fill42', .9, W(22) + .1)};--to:1"></i><i class="r" style="--to:1;animation:${A('fill42', .6, W(33))}"></i></div>
  <div class="e49seg" style="left:150px;top:920px;color:var(--bad);animation:${A('fade', .4, W(33))}">Ocupantes: 160 kg</div>
  <div class="e49kg" style="top:1010px;animation:${A('popb', .5, W(34), BOUNCE)}">560 kg</div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center;font-size:44px;font-weight:700;color:#7ff0b3;animation:${A('fade', .4, W(36))}">sobram pra caçamba</div>
</div></div>`;

// CENA 4: tampa aberta aguenta até 400 kg
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:160px;font-size:96px;line-height:1.06">${words('Tampa aberta', W(41), .16)}<br>${neonWords('aguenta até', W(43), .14)}</div>
  <div class="e42p" style="left:260px;top:620px;animation:${A('stIn', .5, T.s4[0] + .05)}">${PICK(true, false)}</div>
  <div class="e42p" style="left:150px;top:726px;animation:${A('drop49', .6, W(45) - .2, BOUNCE)}">${BOX(170, 120, '400 kg', 36)}</div>
  <div class="e43q" style="top:1060px;font-size:150px;animation:${A('popb', .45, W(45), BOUNCE)}">400 kg</div>
</div></div>`;

// CENA 5: carregou? calibra com a pressão de carro carregado do manual
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:150px;font-size:100px;line-height:1.06">${words('Carregou?', W(46), .16)}<br>${neonWords('Calibra o pneu', W(47), .14)}</div>
  <div class="e49man" style="top:420px;animation:${A('popb', .5, W(47), BOUNCE)}">${GAUGE49(40)}</div>
  <div class="abs" style="left:0;right:0;top:900px;text-align:center;white-space:nowrap">${pill('wa', '📦 Pressão de carro carregado', W(50), 44)}</div>
  <div class="abs" style="left:0;right:0;top:1040px;text-align:center;white-space:nowrap">${pill('ok', '📖 Tá no manual', W(56) - .3, 48)}</div>
</div></div>`;

// CENA 6: manda pra quem tem Strada
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:220px;font-size:100px;line-height:1.06">${words('Manda pra quem', W(58), .1)}<br>${neonWords('tem Strada', W(61), .12)}</div>
  <div class="e42send" style="top:600px;animation:${A('fly42', 1.4, W(58))}">📤</div>
  <div class="e42chat" style="top:940px;animation:${A('stIn', .5, W(59))}">Olha isso da carga da Strada 👀</div>
</div></div>`;

// CENA 7: você carrega muito peso? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:240px;font-size:100px;line-height:1.06">${words('Você carrega', W(64), .12)}<br>${neonWords('muito peso?', W(66), .12)}</div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center;white-space:nowrap">${pill('wa', '📦 Sempre', W(67), 44, 30)}${pill('ok', '🙂 Pouco', W(67) + .25, 44)}</div>
  <div class="abs" style="left:0;right:0;top:860px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(68) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 8: fecho com a logo grande
const F = T.s8[0];
h += `<div class="scene" style="${sceneStyle(T.s8, true)}"><div class="cam" style="${camStyle(T.s8)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
