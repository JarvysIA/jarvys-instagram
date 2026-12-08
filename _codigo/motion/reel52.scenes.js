const VO = 0.5;
const W0 = [["Você", 0, 0.24], ["dá", 0.32, 0.4], ["aquela", 0.48, 0.72], ["acelerada", 0.8, 1.36], ["antes", 1.48, 1.6], ["de", 1.64, 1.68], ["desligar", 1.76, 2.08], ["o", 2.12, 2.16], ["carro?", 2.24, 2.56], ["Tá", 2.96, 3.04], ["fazendo", 3.12, 3.36], ["errado.", 3.44, 4.12], ["Isso", 4.32, 4.56], ["vem", 4.6, 4.72], ["do", 4.8, 4.88], ["tempo", 4.96, 5.12], ["do", 5.16, 5.2], ["carburador.", 5.28, 6.16], ["Hoje", 6.32, 6.72], ["é", 6.8, 6.88], ["desnecessário.", 7, 7.84], ["Acelerando", 8.16, 8.72], ["antes", 8.84, 8.96], ["de", 9, 9.04], ["desligar,", 9.12, 9.84], ["sobra", 9.88, 10.08], ["combustível", 10.16, 10.72], ["no", 10.8, 10.88], ["cilindro", 10.96, 11.36], ["que", 11.44, 11.52], ["não", 11.6, 11.68], ["queima.", 11.84, 12.36], ["Ele", 12.56, 12.64], ["escorre", 12.72, 13.2], ["pelas", 13.28, 13.44], ["paredes", 13.52, 14], ["e", 14.08, 14.16], ["vai", 14.213, 14.32], ["parar", 14.4, 14.56], ["no", 14.64, 14.72], ["óleo", 14.8, 14.96], ["do", 15.04, 15.12], ["cárter.", 15.2, 15.92], ["E", 15.96, 16], ["ainda", 16.08, 16.24], ["gasta", 16.32, 16.64], ["mais", 16.72, 17.04], ["e", 17.12, 17.2], ["polui", 17.28, 17.6], ["mais.", 17.68, 18.2], ["O", 18.4, 18.48], ["certo:", 18.56, 19.36], ["para,", 19.52, 20], ["deixa", 20.08, 20.32], ["em", 20.36, 20.4], ["marcha", 20.44, 20.72], ["lenta", 20.8, 21.12], ["e", 21.28, 21.32], ["desliga.", 21.36, 22.24], ["Manda", 22.32, 22.48], ["pra", 22.52, 22.56], ["quem", 22.64, 22.8], ["tem", 22.84, 22.88], ["essa", 23, 23.12], ["mania.", 23.32, 23.84], ["Seu", 23.92, 24.04], ["pai", 24.08, 24.16], ["fazia", 24.24, 24.48], ["isso?", 24.56, 25.12], ["Comenta", 25.2, 25.44], ["aí.", 25.48, 25.92]];
const T = {total: 30, s1:[0,4.75], s2:[4.75,8.55], s3:[8.55,13.0], s4:[13.0,16.45], s5:[16.45,18.8], s6:[18.8,22.75], s7:[22.75,24.35], s8:[24.35,27.0], s9:[27.0,30],
  breaks: [0, 4, 9, 12, 18, 21, 25, 29, 32, 36, 40, 43, 47, 50, 52, 55, 59, 65, 69]};
T.words = W0.map(([w,a,b]) => [w, +(a+VO).toFixed(3), +(b+VO).toFixed(3)]);
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .55, s[0]), last ? '' : A('sceneOut', .45, s[1] - .45, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .55, at + i * step)}">${w}</span>`).join('');
const neonWords = (txt, at, step) => words(txt, at, step, 'neon');
const redWords = (txt, at, step) => words(txt, at, step, 'red');
const still = (txt, cls='') => txt.split(' ').map(w => `<span class="w ${cls}" style="opacity:1">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
const W = (i) => T.words[i][1];
// conta-giros (desenho nosso); cls: e52rev (acelerando) ou e52idle (marcha lenta)
const TACH = (cls) => `<svg width="420" height="420" viewBox="0 0 400 400">
 <circle cx="200" cy="200" r="180" fill="#0b1626" stroke="#e8f1f8" stroke-width="14"/>
 <path d="M ${200 + 150 * Math.cos(Math.PI * (-90 + 70) / 180)} ${200 + 150 * Math.sin(Math.PI * (-90 + 70) / 180)} A150 150 0 0 1 ${200 + 150 * Math.cos(Math.PI * (-90 + 120) / 180)} ${200 + 150 * Math.sin(Math.PI * (-90 + 120) / 180)}" stroke="#f94144" stroke-width="18" fill="none"/>
 ${Array.from({length: 9}, (_, k) => `<rect x="196" y="36" width="8" height="34" rx="4" fill="#97a7b7" transform="rotate(${-120 + k * 30} 200 200)"/><text x="${200 + 100 * Math.sin(Math.PI * (-120 + k * 30) / 180)}" y="${212 + -100 * Math.cos(Math.PI * (-120 + k * 30) / 180)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#e8f1f8">${k}</text>`).join('')}
 <g class="${cls}"><path d="M200 200 L200 56" stroke="#f9c718" stroke-width="12" stroke-linecap="round"/></g>
 <circle cx="200" cy="200" r="22" fill="#f9c718"/>
 <text x="200" y="300" text-anchor="middle" font-family="Orbitron" font-weight="700" font-size="28" fill="#97a7b7">RPM x1000</text>
</svg>`;
// cilindro em corte com pistão, vela e cárter embaixo (desenho nosso)
const CYLX = (drops, run) => `<svg width="620" height="900" viewBox="0 0 620 900" style="overflow:visible">
 <rect x="150" y="60" width="320" height="40" rx="10" fill="#5d6b7b"/>
 <rect x="290" y="10" width="40" height="70" rx="8" fill="#e8f1f8"/><rect x="300" y="80" width="20" height="30" fill="#c9d3dd"/>
 <path d="M160 100 V520 M460 100 V520" stroke="#97a7b7" stroke-width="20"/>
 <g class="e52pis"><rect x="176" y="330" width="268" height="120" rx="14" fill="#7f8c9a"/><path d="M180 350 H440 M180 372 H440" stroke="#5d6b7b" stroke-width="6"/><path d="M310 450 L290 600" stroke="#7f8c9a" stroke-width="34" stroke-linecap="round"/></g>
 <path d="M60 560 H560 V820 Q560 860 520 860 H100 Q60 860 60 820Z" fill="rgba(58,199,255,.06)" stroke="#97a7b7" stroke-width="10"/>
 <rect x="70" y="720" width="480" height="130" rx="18" class="e52oil"/>
 ${drops ? Array.from({length: 6}, (_, k) => `<circle cx="${210 + (k % 3) * 100}" cy="${170 + Math.floor(k / 3) * 70}" r="20" fill="#f9c718" class="e52drop" style="animation-delay:${(drops + k * .12).toFixed(2)}s"/>`).join('') : ''}
 ${run ? [0, 1, 2, 3].map(k => `<circle cx="${k < 2 ? 180 : 440}" cy="140" r="16" fill="#f9c718" class="e52run" style="animation-delay:${(run + k * .35).toFixed(2)}s"/>`).join('') : ''}
</svg>`;
const step = (n, em, b, s, top, at, ok) => `<div class="e52st" style="top:${top}px;animation:${A('stIn', .45, at)}"><i>${n}</i><em>${em}</em><div><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div>${ok ? `<u style="animation:${A('popb', .4, at + .4, BOUNCE)}">✓</u>` : ''}</div>`;
let h = '';

// CENA 1: gancho, aquela acelerada antes de desligar
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie todo"><span>VOCÊ FAZ ISSO TODO DIA</span></div>
  <div class="hd c" style="top:280px;font-size:100px;line-height:1.06;white-space:nowrap">Aquela acelerada<br><span class="w neon" style="opacity:1">antes de desligar?</span></div>
  <div class="e52g" style="left:330px;top:600px;opacity:1">${TACH('e52rev')}</div>
  <div class="e52vrum" style="left:70px;top:640px">VRUM</div>
  <div class="e52vrum" style="right:60px;top:880px;animation-delay:.45s">VRUM</div>
  <div class="e52key" style="top:1080px;opacity:1">🔑 <span>desligando...</span></div>
  <div class="stamp" style="top:1290px;left:540px;--r:-7deg;font-size:110px;white-space:nowrap;animation:${A('pop', .5, W(9) - .05, BOUNCE)}">TÁ ERRADO</div>
</div></div>`;

// CENA 2: vem do tempo do carburador; hoje é desnecessário
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:190px;font-size:92px;line-height:1.06">${words('Isso vem do tempo', W(12), .12)}<br>${neonWords('do carburador', W(16), .14)}</div>
  <div class="e52card old" style="left:80px;top:520px;animation:${A('stIn', .5, W(17))}"><em>🕰️</em><b>ANTES</b><span>carburador</span><small>acelerar ajudava</small></div>
  <div class="e52card new" style="left:560px;top:520px;animation:${A('stIn', .5, W(18))}"><em>⚡</em><b>HOJE</b><span>injeção eletrônica</span><small>não precisa</small></div>
  <div class="abs" style="left:0;right:0;top:1040px;text-align:center"><span class="pillx bad" style="position:relative;font-size:48px;animation:${A('popb', .45, W(20), BOUNCE)}">❌ Desnecessário</span></div>
</div></div>`;

// CENA 3: sobra combustível no cilindro que não queima
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:170px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Sobra combustível', W(25), .12)}<br>${neonWords('no cilindro', W(27), .14)}</div>
  <div class="e52cyl" style="left:230px;top:430px;animation:${A('stIn', .5, T.s3[0] + .15)}">${CYLX(W(26) - .2, 0)}</div>
  <div class="e52lab" style="left:735px;top:540px;animation:${A('fade', .4, W(26) + .3)}">⛽ combustível<br>sem queimar</div>
  <div class="abs" style="left:0;right:0;top:1318px;text-align:center"><span class="pillx bad" style="position:relative;font-size:40px;animation:${A('popb', .45, W(30), BOUNCE)}">🔥❌ Não queima</span></div>
</div></div>`;

// CENA 4: escorre pelas paredes e vai parar no óleo do cárter
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:170px;font-size:90px;line-height:1.06;white-space:nowrap">${words('Escorre pro', W(33), .12)}<br>${neonWords('óleo do cárter', W(40), .14)}</div>
  <div class="e52cyl" style="left:230px;top:430px;opacity:1">${CYLX(0, W(33) - .1)}</div>
  <div class="e52oilt" style="--at:${(W(40)).toFixed(2)}s"></div>
  <div class="e52lab" style="left:24px;top:900px;font-size:36px;animation:${A('fade', .4, W(35))}">escorre pelas<br>paredes ⬇️</div>
  <div class="abs" style="left:0;right:0;top:1318px;text-align:center"><span class="pillx wa" style="position:relative;font-size:40px;animation:${A('popb', .45, W(41), BOUNCE)}">🛢️ Combustível no óleo</span></div>
</div></div>`;

// CENA 5: gasta mais e polui mais
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:220px;font-size:96px">${words('E ainda...', W(43), .14)}</div>
  <div class="e52big" style="top:420px;animation:${A('popb', .5, W(45) - .05, BOUNCE)}"><em>⛽</em> Gasta <b>+</b></div>
  <div class="e52big" style="top:760px;animation:${A('popb', .5, W(48) - .05, BOUNCE)}"><em>💨</em> Polui <b>+</b></div>
</div></div>`;

// CENA 6: o certo: para, marcha lenta e desliga
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <div class="hd c" style="top:170px;font-size:110px">${words('O', W(50), .1)} ${neonWords('certo:', W(51), .1)}</div>
  ${step('1', '🅿️', 'Para o carro', '', 380, W(52) - .1, true)}
  ${step('2', '🐢', 'Marcha lenta', 'sem acelerar', 600, W(53) - .1, true)}
  ${step('3', '🔑', 'Desliga', '', 820, W(58) - .2, true)}
  <div class="e52g" style="left:400px;top:1040px;transform:scale(.62);transform-origin:50% 0;animation:${A('fade', .4, W(55))}">${TACH('e52idle')}</div>
</div></div>`;

// CENA 7: manda pra quem tem essa mania
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:220px;font-size:84px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', W(59), .1)}<br>${neonWords('tem essa mania', W(62), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(59))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(60))}">Para de acelerar antes de desligar 😅</div>
</div></div>`;

// CENA 8: seu pai fazia isso? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:260px;font-size:100px;line-height:1.06">${words('Seu pai', W(65), .12)}<br>${neonWords('fazia isso?', W(67), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx wa" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(68) + .1, BOUNCE)}">👨 Fazia</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(68) + .35, BOUNCE)}">🙅 Nunca</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(69) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
</div></div>`;

// CENA 9: fecho com a logo grande
const F = T.s9[0];
h += `<div class="scene" style="${sceneStyle(T.s9, true)}"><div class="cam" style="${camStyle(T.s9)}">
  <img class="e41logoF" src="${ICON}" style="animation:${A('popb', .6, F + .1, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:720px;text-align:center"><span class="drtag big2" style="opacity:0;animation:${A('popb', .45, F + .5, BOUNCE)}">DR. JARVYS</span></div>
  <div class="hd c" style="top:830px;font-size:76px;line-height:1.08">${words('Dúvida do carro?', F + .7, .12)}<br>${neonWords('Pergunta pro Dr. Jarvys.', F + 1.1, .12)}</div>
  <div class="abs" style="left:0;right:0;top:1060px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .5, F + 1.7)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1160px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .5, F + 2.1)}">App 100% grátis</div>
</div></div>`;
