// reel curto 21: frase mais forte do A16, "A luz da bateria acendeu? Quase nunca é a bateria." (12 s, sem narração)
const T = {total: 12, s1:[0,2.8], s2:[2.8,7.0], s3:[7.0,10.3], s4:[10.3,12], words: [], breaks: []};
window.T = T;
const ICON = 'icon-512.png';
const an = (list) => list.filter(Boolean).join(', ');
const A = (name, dur, at, ease = 'cubic-bezier(.2,.8,.2,1)', fill = 'both') => `${name} ${dur}s ${ease} ${at}s ${fill}`;
const sceneStyle = (s, last, noIn) => `${noIn ? 'opacity:1;' : ''}animation:${an([noIn ? '' : A('sceneIn', .5, s[0]), last ? '' : A('sceneOut', .4, s[1] - .4, 'ease-in', 'forwards')])}`;
const camStyle = (s) => `animation:${A('ken', s[1] - s[0], s[0], 'linear')}`;
const words = (txt, at, step, cls = '') => txt.split(' ').map((w, i) => `<span class="w ${cls}" style="animation:${A('word', .5, at + i * step)}">${w}</span>`).join('');
const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
// luz da bateria desenhada (caixa com os polos - e +), no painel do curto06
const BAT = `<svg class="c9brk" width="190" height="130" viewBox="0 0 260 180"><g fill="currentColor"><rect x="58" y="28" width="40" height="26" rx="5"/><rect x="162" y="28" width="40" height="26" rx="5"/><rect x="26" y="50" width="208" height="112" rx="14"/></g><g fill="#0a1422"><rect x="56" y="100" width="44" height="13" rx="3"/><rect x="160" y="100" width="44" height="13" rx="3"/><rect x="175.5" y="84.5" width="13" height="44" rx="3"/></g></svg>`;
const PANEL = `<div class="c6pn">
  <div class="c6g"><i style="transform:rotate(-30deg)"></i><span>km/h</span></div>
  <div class="c6mid">${BAT}<b>BATERIA</b></div>
  <div class="c6g"><i style="transform:rotate(5deg)"></i><span>rpm</span></div>
</div>`;
let h = '';

// CENA 1: gancho com a luz da bateria acesa
h += `<div class="scene" style="${sceneStyle(T.s1, false, true)}"><div class="cam" style="${camStyle(T.s1)}">
  <div class="serie"><span>LUZ NO PAINEL</span></div>
  <div class="hd c" style="top:380px;font-size:96px;line-height:1.06;white-space:nowrap">A luz da bateria<br><span class="w neon" style="opacity:1">acendeu?</span></div>
  <div class="abs" style="left:90px;top:760px;opacity:1">${PANEL}</div>
  <div class="abs" style="left:0;right:0;top:1250px;text-align:center"><span class="pillx bad" style="position:relative;font-size:44px;animation:${A('popb', .45, 1.0, BOUNCE)}">🔴 Com o motor ligado</span></div>
</div></div>`;

// CENA 2: quase nunca é a bateria, é o alternador
h += `<div class="scene" style="${sceneStyle(T.s2)}"><div class="cam" style="${camStyle(T.s2)}">
  <div class="hd c" style="top:330px;font-size:92px;line-height:1.06;white-space:nowrap">${words('Quase nunca', 2.9, .12)}<br><span class="w neon" style="animation:${A('word', .5, 3.2)}">é a bateria</span></div>
  <div class="abs" style="left:0;right:0;top:600px;text-align:center"><span class="pillx wa" style="position:relative;font-size:48px;animation:${A('popb', .45, 3.9, BOUNCE)}">⚡ É o alternador que parou</span></div>
  <div class="c9why" style="top:770px;animation:${A('stIn', .45, 4.5)}"><em>🔗</em><div><b>Correia arrebentada</b></div></div>
  <div class="c9why" style="top:950px;animation:${A('stIn', .45, 5.0)}"><em>⚙️</em><div><b>Defeito no alternador</b></div></div>
  <div class="c9why" style="top:1130px;animation:${A('stIn', .45, 5.5)}"><em>🔌</em><div><b>Fio solto</b></div></div>
</div></div>`;

// CENA 3: se seguir rodando
h += `<div class="scene" style="${sceneStyle(T.s3)}"><div class="cam" style="${camStyle(T.s3)}">
  <div class="hd c" style="top:330px;font-size:88px;line-height:1.06">${words('Se seguir', 7.1, .1)}<br><span class="w neon" style="animation:${A('word', .5, 7.3)}">rodando...</span></div>
  <div class="c9why" style="top:620px;animation:${A('stIn', .45, 7.5)}"><em>🪫</em><div><b>O carro para</b><span>roda só com a bateria</span></div></div>
  <div class="c9why" style="top:880px;animation:${A('stIn', .45, 8.1)}"><em>🌡️</em><div><b>Pode ferver</b><span>em muitos carros, a correia</span><span>também gira a bomba d'água</span></div></div>
  <div class="abs" style="left:0;right:0;top:1200px;text-align:center"><span class="pillx ok" style="position:relative;font-size:44px;animation:${A('popb', .45, 8.8, BOUNCE)}">🛠️ Oficina logo, sem rodar muito</span></div>
</div></div>`;

// CENA 4: fecho, comenta, manda e logo grande
h += `<div class="scene" style="${sceneStyle(T.s4, true)}"><div class="cam" style="${camStyle(T.s4)}">
  <div class="hd c" style="top:250px;font-size:84px;line-height:1.06">${words('Já viu acesa?', 10.35, .1)}<br><span class="w neon" style="animation:${A('word', .5, 10.55)}">Comenta aí 👇</span></div>
  <img class="e41logoF" src="${ICON}" style="top:560px;animation:${A('popb', .55, 10.5, BOUNCE)}">
  <div class="abs" style="left:0;right:0;top:960px;text-align:center"><span class="pillx wa" style="position:relative;font-size:42px;animation:${A('popb', .45, 10.7, BOUNCE)}">📲 Manda pra quem ignora luz no painel</span></div>
  <div class="abs" style="left:0;right:0;top:1120px;text-align:center;font-size:66px;font-weight:800;color:var(--neon);text-shadow:0 0 26px rgba(58,199,255,.5);animation:${A('up', .45, 10.85)}">jarvys.com.br</div>
  <div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-size:46px;font-weight:700;color:#7ff0b3;animation:${A('fade', .45, 11.0)}">App 100% grátis</div>
</div></div>`;
