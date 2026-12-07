const VO = 0.5;
const W0 = [["Pediram", 0.0, 0.37], ["R$ 2.000", 0.519, 1.185], ["pra", 1.259, 1.333], ["trocar", 1.407, 1.63], ["os", 1.704, 1.778], ["quatro", 1.852, 2.074], ["amortecedores.", 2.148, 3.111], ["Tá", 3.259, 3.333], ["caro?", 3.407, 3.778], ["Primeiro", 4.148, 4.444], ["pergunta:", 4.519, 4.963], ["precisa", 5.259, 5.63], ["trocar?", 5.704, 6.296], ["Amortecedor", 6.519, 7.185], ["não", 7.259, 7.407], ["tem", 7.481, 7.63], ["prazo", 7.704, 7.926], ["de", 7.963, 8.0], ["quilometragem.", 8.074, 8.889], ["O", 9.037, 9.111], ["certo", 9.185, 9.556], ["é", 9.63, 9.704], ["verificar", 9.778, 10.148], ["a", 10.185, 10.222], ["cada", 10.296, 10.444], ["10.000 km.", 10.593, 11.852], ["Sinais:", 12.074, 12.778], ["o", 12.963, 13.0], ["carro", 13.037, 13.185], ["balança", 13.259, 13.63], ["depois", 13.704, 13.889], ["da", 13.926, 14.0], ["lombada,", 14.037, 14.741], ["mergulha", 14.852, 15.111], ["na", 15.185, 15.259], ["freada", 15.333, 15.778], ["ou", 15.926, 16.074], ["vaza", 16.148, 16.444], ["óleo.", 16.481, 16.889], ["E", 17.037, 17.111], ["se", 17.185, 17.259], ["só", 17.333, 17.481], ["um", 17.556, 17.63], ["estragou,", 17.704, 18.37], ["troca", 18.444, 18.593], ["o", 18.667, 18.741], ["par", 18.815, 18.889], ["do", 18.963, 19.037], ["mesmo", 19.111, 19.407], ["eixo,", 19.444, 19.926], ["não", 19.963, 20.074], ["os", 20.148, 20.222], ["quatro.", 20.259, 20.778], ["Na", 20.963, 21.037], ["dúvida,", 21.111, 21.63], ["pergunta", 21.704, 21.926], ["pro", 22.0, 22.074], ["Dr.", 22.111, 22.296], ["Jarvys", 22.37, 22.667], ["no", 22.741, 22.815], ["app.", 22.963, 23.259], ["Manda", 23.407, 23.63], ["pra", 23.667, 23.704], ["quem", 23.778, 23.852], ["vai", 23.926, 24.0], ["mexer", 24.049, 24.222], ["na", 24.259, 24.296], ["suspensão.", 24.37, 25.074], ["Já", 25.259, 25.37], ["te", 25.407, 25.481], ["empurraram", 25.556, 25.926], ["amortecedor?", 25.963, 26.667], ["Comenta", 26.815, 27.111], ["aí.", 27.148, 27.556]];
const T = {total: 31.5, s1:[0,4.45], s2:[4.45,9.35], s3:[9.35,12.4], s4:[12.4,17.35], s5:[17.35,21.3], s6:[21.3,23.75], s7:[23.75,25.6], s8:[25.6,28.6], s9:[28.6,31.5],
  breaks: [0, 2, 7, 9, 11, 13, 16, 19, 22, 26, 27, 30, 33, 36, 39, 44, 47, 50, 53, 55, 61, 65, 68, 72]};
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
// Personagem original do reel 06: o mecânico espertinho
const mec = (mood) => `<svg viewBox="0 0 260 330">
  <path d="M28 330 C28 252 68 222 130 222 C192 222 232 252 232 330Z" fill="#55657a"/>
  <path d="M80 236 L96 330 M180 236 L164 330" stroke="#3d4a5b" stroke-width="16"/>
  <rect x="98" y="262" width="64" height="44" rx="8" fill="#3d4a5b"/><circle cx="130" cy="284" r="9" fill="#f9c718"/>
  <path d="M100 222 L130 250 L160 222Z" fill="#e8eef5"/>
  <rect x="112" y="186" width="36" height="42" rx="12" fill="#b77a53"/>
  <ellipse cx="130" cy="124" rx="74" ry="80" fill="#c68863"/>
  <ellipse cx="56" cy="130" rx="12" ry="18" fill="#b77a53"/><ellipse cx="204" cy="130" rx="12" ry="18" fill="#b77a53"/>
  <rect x="196" y="96" width="44" height="9" rx="4" transform="rotate(-28 218 100)" fill="#f9c718"/><path d="M236 86 l10 -5 -3 10z" fill="#2a1c14" transform="rotate(-2 240 86)"/>
  <path d="M56 104 C54 52 92 34 132 34 C176 34 208 54 206 100 L56 104Z" fill="#f2b31b"/>
  <path d="M40 104 C70 92 120 90 150 100 C120 108 70 112 40 104Z" fill="#d4960f"/>
  <rect x="112" y="52" width="40" height="22" rx="6" fill="#55657a"/><path d="M122 63 h20" stroke="#f2b31b" stroke-width="5" stroke-linecap="round"/>
  <path d="M86 186 Q130 214 174 186 Q160 200 130 202 Q100 200 86 186Z" fill="#8a5a3c" opacity=".35"/>
  ${mood === 'smug'
    ? `<path d="M88 124 Q102 118 118 124" stroke="#1b1b1b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M144 124 Q158 118 174 124" stroke="#1b1b1b" stroke-width="7" fill="none" stroke-linecap="round"/>
       <path d="M86 108 L118 112" stroke="#3a2416" stroke-width="7" stroke-linecap="round"/><path d="M144 110 L176 102" stroke="#3a2416" stroke-width="7" stroke-linecap="round"/>
       <path d="M108 166 Q136 174 160 156" stroke="#6e2a1f" stroke-width="7" fill="none" stroke-linecap="round"/>`
    : `<circle cx="104" cy="128" r="13" fill="#fff"/><circle cx="158" cy="128" r="13" fill="#fff"/><circle cx="104" cy="130" r="6" fill="#1b1b1b"/><circle cx="158" cy="130" r="6" fill="#1b1b1b"/>
       <path d="M86 102 Q102 92 118 100" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M144 100 Q160 92 176 102" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/>
       <ellipse cx="131" cy="168" rx="14" ry="17" fill="#6e2a1f"/>`}
</svg>`;
const row = (cls, em, txt, at, strikeAt) => `<div class="r ${cls}" style="animation:${A('stIn', .45, at)}"><span>${txt}</span><em style="opacity:0;animation:${A('popb', .4, at + .25, BOUNCE)}">${em}</em>${strikeAt ? `<i class="e41strike" style="animation:${A('x41', .35, strikeAt, 'ease-out')}"></i>` : ''}</div>`;
// carro visto de cima, eixo da frente aceso
const TOP = `<svg width="560" height="760" viewBox="0 0 560 760" style="overflow:visible">
  <rect x="120" y="40" width="320" height="680" rx="120" fill="rgba(58,199,255,.10)" stroke="#3ac7ff" stroke-width="10"/>
  <rect x="160" y="170" width="240" height="140" rx="30" fill="rgba(58,199,255,.18)" stroke="#3ac7ff" stroke-width="6"/>
  <rect x="170" y="470" width="220" height="110" rx="26" fill="rgba(58,199,255,.12)" stroke="#3ac7ff" stroke-width="6"/>
  <g class="e45wh"><rect x="60" y="120" width="70" height="150" rx="22" fill="#41d686"/><rect x="430" y="120" width="70" height="150" rx="22" fill="#41d686"/></g>
  <rect x="60" y="500" width="70" height="150" rx="22" fill="#2b3138" stroke="#5d6b7b" stroke-width="4"/><rect x="430" y="500" width="70" height="150" rx="22" fill="#2b3138" stroke="#5d6b7b" stroke-width="4"/>
  <path d="M130 195 H430" stroke="#f9c718" stroke-width="10" stroke-dasharray="22 14"/>
</svg>`;

// amortecedor desenhado: corpo, haste, mola e olhais (desenho nosso)
const SHOCK = (oil) => `<svg width="220" height="560" viewBox="0 0 220 560">
  <g class="e51rod"><circle cx="110" cy="40" r="26" fill="none" stroke="#c9d3dd" stroke-width="12"/><rect x="98" y="62" width="24" height="210" rx="8" fill="#e8f1f8"/></g>
  <g class="e51spring" style="transform-origin:110px 120px">${Array.from({length: 9}, (_, k) => `<ellipse cx="110" cy="${130 + k * 34}" rx="92" ry="16" fill="none" stroke="#f9c718" stroke-width="12"/>`).join('')}</g>
  <rect x="64" y="250" width="92" height="250" rx="18" fill="#3a434d" stroke="#97a7b7" stroke-width="6"/>
  <circle cx="110" cy="528" r="26" fill="none" stroke="#c9d3dd" stroke-width="12"/>
  ${oil ? `<path d="M150 330 C176 370 176 400 160 420 C146 436 128 420 136 396 C142 378 150 360 150 330Z" fill="#c8a24a" opacity=".95"/><circle cx="168" cy="470" r="10" fill="#c8a24a"/>` : ''}
</svg>`;
const sig = (em, b, s, top, at) => `<div class="e51sig" style="top:${top}px;animation:${A('stIn', .45, at)}"><em>${em}</em><div><b>${b}</b><span>${s}</span></div></div>`;
let h = '';

// CENA 1: gancho, pediram R$ 2.000 nos 4 amortecedores. Tá caro?
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie caro"><span>TÁ CARO?</span></div>
  <div class="hd c" style="top:290px;font-size:104px">${still('Pediram')}</div>
  <div class="e41big" style="top:410px">R$&nbsp;2.000</div>
  <div class="hd c" style="top:650px;font-size:86px;white-space:nowrap">${still('nos 4 amortecedores')}</div>
  <div class="mec" style="left:10px;top:800px;width:430px;height:550px;transform-origin:50% 100%;animation:swing 2.6s ease-in-out infinite">${mec('smug')}</div>
  <div class="e41orc" style="left:450px;right:70px;top:850px;animation:${A('stIn', .5, .2)}"><h4>ORÇAMENTO</h4><div class="sub">Suspensão</div>
    <div class="r" style="opacity:1;font-size:30px"><span>2 dianteiros</span><b>...</b></div>
    <div class="r" style="opacity:1;font-size:30px"><span>2 traseiros</span><b>...</b></div>
    <div class="tot"><span>TOTAL</span><span>R$&nbsp;2.000</span></div>
    <div class="sub" style="margin:10px 0 0;font-size:22px">valores de exemplo</div></div>
  <div class="stamp" style="top:1290px;left:740px;--r:-8deg;font-size:80px;white-space:nowrap;border-color:var(--warn);color:var(--warn);text-shadow:0 0 40px rgba(249,199,24,.5);box-shadow:0 0 60px rgba(249,199,24,.35);animation:${A('pop', .5, W(7) - .1, BOUNCE)}">TÁ CARO?</div>
</div></div>`;

// CENA 2: primeiro pergunta: precisa trocar? não tem prazo de km
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:170px;font-size:96px;line-height:1.06">${words('Primeiro:', T.s2[0] + .15, .14)}<br>${neonWords('precisa trocar?', W(11), .14)}</div>
  <div class="e51shock" style="left:430px;top:420px;animation:${A('stIn', .5, T.s2[0] + .3)}">${SHOCK(false)}</div>
  <div class="e51odo" style="top:1010px;animation:${A('popb', .45, W(16) - .2, BOUNCE)}"><div>40.000 km<i style="--at:${(W(18)).toFixed(2)}s"></i></div></div>
  <div class="abs" style="left:0;right:0;top:1230px;text-align:center"><span class="pillx bad" style="position:relative;font-size:42px;animation:${A('popb', .45, W(14), BOUNCE)}">❌ Não tem prazo de km</span></div>
</div></div>`;

// CENA 3: o certo é verificar a cada 10.000 km
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:220px;font-size:96px;line-height:1.06">${words('O certo é', W(19), .12)}<br>${neonWords('verificar', W(22), .14)}</div>
  <div class="hd c" style="top:520px;font-size:70px">${words('a cada', W(23), .12)}</div>
  <div class="e45rng" style="top:640px;opacity:0;animation:${A('popb', .5, W(25) - .05, BOUNCE)}">10.000 km</div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, W(25) + .6, BOUNCE)}">🔍 Verificar, não trocar</span></div>
  <div class="e45lab" style="top:1030px;animation:${A('fade', .4, W(25) + .9)}">troca quando não estiver bom</div>
</div></div>`;

// CENA 4: sinais
h += `<div class="scene" style="${sceneStyle(T.s4)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:200px;font-size:96px;line-height:1.06;white-space:nowrap">${neonWords('Sinais', W(26), .14)} ${words('de desgaste', W(26) + .2, .12)}</div>
  ${sig('〰️', 'Balança', 'depois da lombada', 400, W(26) + .6)}
  ${sig('🛑', 'Mergulha', 'a frente na freada', 650, W(33) - .3)}
  ${sig('💧', 'Vaza óleo', 'no corpo do amortecedor', 900, W(37) - .1)}
  <div class="e51shock" style="left:485px;top:1110px;animation:${A('fade', .4, W(37))}"><div style="transform:scale(.5);transform-origin:0 0">${SHOCK(true)}</div></div>
</div></div>`;

// CENA 5: estragou um? troca o par do mesmo eixo, não os 4
h += `<div class="scene" style="${sceneStyle(T.s5)}"><div class="cam" style="${camStyle(T.s5)}">
  <div class="hd c" style="top:170px;font-size:92px;line-height:1.06">${words('Estragou um?', W(39), .12)}<br>${neonWords('Troca o par', W(44), .14)}</div>
  <div class="e45car" style="left:260px;top:440px;animation:${A('stIn', .5, W(41))}">${TOP}</div>
  <div class="e45ck" style="left:270px;top:520px;animation:${A('popb', .4, W(46), BOUNCE)}">✓</div>
  <div class="e45ck" style="left:726px;top:520px;animation:${A('popb', .4, W(46) + .2, BOUNCE)}">✓</div>
  <div class="e43tag y" style="left:0;right:0;text-align:center;top:1180px;animation:${A('popb', .45, W(48), BOUNCE)}">MESMO EIXO</div>
  <div class="abs" style="left:0;right:0;top:1270px;text-align:center"><span class="pillx bad" style="position:relative;font-size:40px;animation:${A('popb', .45, W(50), BOUNCE)}">❌ Não precisa os 4</span></div>
</div></div>`;

// CENA 6: na dúvida, pergunta pro Dr. Jarvys no app
h += `<div class="scene" style="${sceneStyle(T.s6)}"><div class="cam" style="${camStyle(T.s6)}">
  <img class="e41logo" src="${ICON}" style="left:410px;top:150px;animation:${A('popb', .5, W(53) - .1, BOUNCE)}">
  <div class="hd c" style="top:440px;font-size:80px;line-height:1.06">${words('Na dúvida,', W(53), .12)}<br>${neonWords('pergunta pro Dr. Jarvys', W(55), .12)}</div>
  <div class="e41b u" style="top:680px;font-size:38px;white-space:nowrap;animation:${A('popb', .4, W(56), BOUNCE)}">Pediram R$&nbsp;2.000 nos 4. Tá caro?</div>
  <div class="e41b j" style="top:830px;font-size:38px;animation:${A('stIn', .45, W(58))}">Antes, vê se precisa: amortecedor não tem prazo de km. Se só um estragou, troca o par do eixo. 🔧</div>
  <div class="abs" style="left:0;right:0;top:1150px;text-align:center"><span class="pillx ok" style="position:relative;font-size:40px;animation:${A('popb', .45, W(60), BOUNCE)}">📱 Dr. Jarvys no app: grátis</span></div>
  <div class="e41note" style="top:1300px;animation:${A('fade', .4, W(59))}">conversa e valores de exemplo</div>
</div></div>`;

// CENA 7: manda pra quem vai mexer na suspensão
h += `<div class="scene" style="${sceneStyle(T.s7)}"><div class="cam" style="${camStyle(T.s7)}">
  <div class="hd c" style="top:220px;font-size:80px;line-height:1.08;white-space:nowrap">${words('Manda pra quem', W(61), .1)}<br>${neonWords('vai mexer na suspensão', W(64), .1)}</div>
  <div class="e41send" style="top:600px;animation:${A('fly41', 1.4, W(61))}">📤</div>
  <div class="e41chat" style="top:940px;animation:${A('stIn', .5, W(62))}">Antes de trocar amortecedor, olha isso 👀</div>
</div></div>`;

// CENA 8: já te empurraram amortecedor? comenta aí
h += `<div class="scene" style="${sceneStyle(T.s8)}"><div class="cam" style="${camStyle(T.s8)}">
  <div class="hd c" style="top:260px;font-size:92px;line-height:1.06">${words('Já te empurraram', W(68), .12)}<br>${neonWords('amortecedor?', W(71), .14)}</div>
  <div class="abs" style="left:0;right:0;top:640px;text-align:center;white-space:nowrap"><span class="pillx bad" style="position:relative;margin-right:30px;animation:${A('popb', .45, W(71) + .2, BOUNCE)}">😤 Já</span><span class="pillx ok" style="position:relative;animation:${A('popb', .45, W(71) + .45, BOUNCE)}">🙌 Nunca</span></div>
  <div class="abs" style="left:0;right:0;top:880px;text-align:center"><span class="cm" style="position:relative;animation:${A('popb', .5, W(72) - .1, BOUNCE)}">💬 Comenta aí 👇</span></div>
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
