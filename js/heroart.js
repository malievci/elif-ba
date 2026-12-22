'use strict';
/* =========================================================
   Elif – Özgün kahraman çizimleri (SVG, kodla üretilir)
   Tıknaz, büyük kafalı, kalın dış çizgili çizgi film savaşçıları.
   ========================================================= */

const HERO_ART = {
  '🤺': { skin: '#f5c9a0', hair: '#5b3a1e', top: 'helmet', outfit: '#5b7cfa', outfit2: '#c8d3ff', prop: 'sword', plume: '#ff4d4d' },
  '🥷': { skin: '#f0c19a', top: 'ninja', outfit: '#2f2f45', outfit2: '#e63946', prop: 'shuriken' },
  '🦸': { skin: '#f3c39b', hair: '#2b1d12', top: 'mask', mask: '#e63946', outfit: '#1d4ed8', outfit2: '#ffd23f', cape: '#e63946', prop: 'bolt' },
  '🦸‍♀️': { skin: '#f6cfae', hair: '#7a2e12', top: 'maskLong', mask: '#ff4fa3', outfit: '#8b2fc9', outfit2: '#ffd23f', cape: '#ff4fa3', prop: 'wand' },
  '🧝': { skin: '#f1c7a1', hair: '#e2b13c', top: 'hood', hood: '#2e9e4f', ears: 'elf', outfit: '#3a7d2c', outfit2: '#8b5a2b', prop: 'bow' },
  '🧝‍♀️': { skin: '#f7d3b8', hair: '#f4e3a1', top: 'leaf', ears: 'elf', outfit: '#1fa37a', outfit2: '#d8f5a2', prop: 'leafstaff' },
  '🧙': { skin: '#f1c6a4', top: 'wizard', hat: '#6b2fd6', beard: '#f2f2f2', outfit: '#6b2fd6', outfit2: '#ffd23f', prop: 'orbstaff' },
  '🤖': { skin: '#b9c4d0', top: 'robot', outfit: '#7b8794', outfit2: '#3ee6ff', prop: 'hammer' },
  '🦁': { skin: '#f2b84b', top: 'mane', mane: '#d9661f', outfit: '#c99a1d', outfit2: '#fff1b8', prop: 'shield', animal: 'lion' },
  '🐺': { skin: '#9aa3b5', top: 'wolf', outfit: '#3b3f6b', outfit2: '#9aa3b5', prop: 'claw', animal: 'wolf' },
  '🦅': { skin: '#f4f1ea', top: 'eagle', outfit: '#8a5a2b', outfit2: '#ffcf33', prop: 'spear', animal: 'eagle' },
  '🦈': { skin: '#f2c49e', hair: '#3b2416', top: 'shark', hood: '#2f8fd8', outfit: '#1e5fa8', outfit2: '#bfe6ff', prop: 'trident' },
  '🐉': { skin: '#f3c29c', hair: '#2b1d12', top: 'dragon', hood: '#d62839', outfit: '#9b1d2a', outfit2: '#ffb000', prop: 'firesword' },
  '🦖': { skin: '#f4c8a3', hair: '#5a3a1e', top: 'dino', hood: '#3cb44b', outfit: '#2f8f3a', outfit2: '#ffe066', prop: 'club' },
  '🦄': { skin: '#f8d7c0', hair: 'rainbow', top: 'unicorn', outfit: '#b06ae8', outfit2: '#ffffff', prop: 'starshield' },
  // Element Ninjaları
  'nj-fire': { skin: '#f3c39b', top: 'ninja', outfit: '#e8590c', outfit2: '#ffd43b', prop: 'sai', emblem: 'flame' },
  'nj-ice': { skin: '#f6d2b6', top: 'ninja', outfit: '#74c0fc', outfit2: '#ffffff', prop: 'bow', emblem: 'snow' },
  'nj-bolt': { skin: '#f0c19a', top: 'ninja', outfit: '#7048e8', outfit2: '#ffe066', prop: 'bo', emblem: 'bolt' },
  'nj-earth': { skin: '#d9a77c', top: 'ninja', outfit: '#8d5524', outfit2: '#e9c46a', prop: 'hammer', emblem: 'rock' },
  'nj-water': { skin: '#f3c39b', top: 'ninja', outfit: '#1864ab', outfit2: '#3bc9db', prop: 'trident', emblem: 'drop' },
  'nj-wind': { skin: '#f6cfae', top: 'ninja', outfit: '#66a80f', outfit2: '#f8f9fa', prop: 'fan', emblem: 'swirl' },
  // Kanatlı Savaşçılar (kind: 'bird' → birdSVG)
  'bd-pigeon': { kind: 'bird', body: '#8d99ae', belly: '#c8d1dc', beak: '#f4a261', crest: 'none', gear: 'knight', prop: 'spear', neck: '#5fb49c' },
  'bd-sparrow': { kind: 'bird', body: '#a0522d', belly: '#f1d3b3', beak: '#f2c14e', crest: 'tuft', gear: 'pot', prop: 'sword' },
  'bd-parrot': { kind: 'bird', body: '#2fb344', belly: '#b2f2bb', beak: '#ffd43b', crest: 'plume', crestC: '#e03131', gear: 'bandana', prop: 'scimitar' },
  'bd-hen': { kind: 'bird', body: '#f8f9fa', belly: '#ffe8cc', beak: '#ffa94d', crest: 'comb', gear: 'none', prop: 'mace', shield: true },
  'bd-owl': { kind: 'bird', body: '#7950f2', belly: '#d0bfff', beak: '#fcc419', crest: 'ears', gear: 'glasses', prop: 'orbstaff' },
  'bd-flamingo': { kind: 'bird', body: '#f783ac', belly: '#ffdeeb', beak: '#212529', crest: 'tuft', gear: 'feather', prop: 'rapier' },
  'bd-gull': { kind: 'bird', body: '#f1f3f5', belly: '#ffffff', beak: '#fab005', crest: 'none', gear: 'captain', prop: 'anchor', wingC: '#868e96' },
  'bd-rooster': { kind: 'bird', body: '#f59f00', belly: '#ffe066', beak: '#e8590c', crest: 'comb', gear: 'crown', prop: 'bigsword', tail: '#2b8a3e', shield: true },
  // Arena Kahramanları (kullanıcının çizdiği karakterler, js/arena.js)
  'ar-zephyra': { kind: 'arena', id: 'zephyra' }, 'ar-boltex': { kind: 'arena', id: 'boltex' }, 'ar-vexa': { kind: 'arena', id: 'vexa' },
  'ar-rico': { kind: 'arena', id: 'rico' }, 'ar-spiko': { kind: 'arena', id: 'spiko' }, 'ar-korvex': { kind: 'arena', id: 'korvex' },
  'ar-fixie': { kind: 'arena', id: 'fixie' }, 'ar-turbo': { kind: 'arena', id: 'turbo' }, 'ar-nox': { kind: 'arena', id: 'nox' },
  'ar-meowi': { kind: 'arena', id: 'meowi' },
  'ar-magma': { kind: 'arena', id: 'magma', cz: 0.5 }, 'ar-frost': { kind: 'arena', id: 'frost', cz: 0.45 }, 'ar-cyber': { kind: 'arena', id: 'cyber', cz: 0.45 },
  'ar-echo': { kind: 'arena', id: 'echo', cz: 0.5 },
  // Canlandırılabilir parçalı çizimler (svg/brawl → js/arena-anim.js)
  'ar-beats': { kind: 'arena', id: 'beats', src: 'anim', cz: 0.5 },
  'ar-bramble': { kind: 'arena', id: 'bramble', src: 'anim', cz: 0.5 },
  'ar-flora': { kind: 'arena', id: 'flora', src: 'anim', cz: 0.5 },
  'ar-kaboom': { kind: 'arena', id: 'kaboom', src: 'anim', cz: 0.5 },
  'ar-rocco': { kind: 'arena', id: 'rocco', src: 'anim', cz: 0.5 },
  'ar-sable': { kind: 'arena', id: 'sable', src: 'anim', cz: 0.5 },
  'ar-sparkie': { kind: 'arena', id: 'sparkie', src: 'anim', cz: 0.5 },
  'ar-vex': { kind: 'arena', id: 'vex', src: 'anim', cz: 0.5 },
  'ar-zefir': { kind: 'arena', id: 'zephyra', src: 'anim', cz: 0.5 },
  'bd-penguin': { kind: 'bird', body: '#343a40', belly: '#ffffff', beak: '#fd7e14', crest: 'none', gear: 'viking', prop: 'axe', wingC: '#212529' },
  'bd-toucan': { kind: 'bird', body: '#212529', belly: '#ffe066', beak: '#ff922b', crest: 'tuft', gear: 'bandana', prop: 'spear', bigBeak: true },
  // Yeni savaşçılar
  'w-pirate': { skin: '#e9b48a', hair: '#2b1d12', top: 'pirate', outfit: '#c92a2a', outfit2: '#f8f9fa', prop: 'scimitar', face: 'eyepatch', mouth: 'smirk', shoe: '#5c3310' },
  'w-viking': { skin: '#f5c9a0', hair: '#e8590c', hairStyle: 'long', top: 'viking', outfit: '#5c940d', outfit2: '#a0662b', prop: 'axe', face: 'beard', mouth: 'roar' },
  'w-samurai': { skin: '#f3c39b', hair: '#212529', hairStyle: 'bun', top: 'samurai', outfit: '#364fc7', outfit2: '#e03131', prop: 'katana', mouth: 'smile' },
  'w-astro': { skin: '#d9a77c', hair: '#2b1d12', hairStyle: 'curly', top: 'astronaut', outfit: '#f1f3f5', outfit2: '#fd7e14', prop: 'blaster', chest: 'star', shoe: '#495057' },
  'nj-shadow': { skin: '#f0c19a', top: 'ninja', outfit: '#212529', outfit2: '#9775fa', prop: 'katana', emblem: 'moon' },
  'nj-light': { skin: '#f6d2b6', top: 'ninja', outfit: '#fab005', outfit2: '#ffffff', prop: 'bo', emblem: 'sun' },
  // Robot Savaşçılar (kind: 'robot' → robotSVG); head: 'pilot' → cam kokpitte çocuk pilot
  'rb-vida': { kind: 'robot', body: '#adb5bd', acc: '#fd7e14', head: 'box', eyes: 'dual', ant: 'ball', legs: 'legs', arm: 'claw' },
  'rb-pilot': { kind: 'robot', body: '#12b886', acc: '#ffd43b', head: 'pilot', skin: '#f5c9a0', hair: '#5b3a1e', legs: 'legs', arm: 'cannon' },
  'rb-drill': { kind: 'robot', body: '#fab005', acc: '#343a40', head: 'dome', eyes: 'mono', ant: 'none', legs: 'tracks', arm: 'drill' },
  'rb-laser': { kind: 'robot', body: '#f06595', acc: '#66d9e8', head: 'round', eyes: 'visor', ant: 'double', legs: 'jet', arm: 'cannon' },
  'rb-magnet': { kind: 'robot', body: '#4263eb', acc: '#ff6b6b', head: 'tv', eyes: 'screen', ant: 'dish', legs: 'legs', arm: 'magnet' },
  'rb-tank': { kind: 'robot', body: '#5c940d', acc: '#ffd43b', head: 'box', eyes: 'visor', ant: 'ball', legs: 'tracks', arm: 'rocket', chest: 'star' },
  'rb-mech': { kind: 'robot', body: '#1c7ed6', acc: '#ff922b', head: 'pilot', skin: '#d9a77c', hair: '#212529', legs: 'jet', arm: 'saw' },
  'rb-titan': { kind: 'robot', body: '#f59f00', acc: '#e03131', head: 'dome', eyes: 'visor', ant: 'double', legs: 'jet', arm: 'hammer', crown: true }
};
function artOf(h) {
  if (h.art) return h.art;                 // oluşturucudaki küçük önizlemeler
  if (h.e === 'custom' && typeof customArt === 'function') return customArt();
  return HERO_ART[h.e] || HERO_ART['🤺'];
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.min(255, Math.round(c + (amt > 0 ? (255 - c) * amt : c * amt))));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
}

/* Amblem: (cx, cy) merkezli, k ölçekli küçük simge. 'ar:ب' → Arapça harf */
function emblemSVG(kind, cx, cy, k = 1, O = '#1b1530') {
  const T = (x, y) => `${cx + x * k} ${cy + y * k}`;
  if (!kind || kind === 'none') return '';
  const ring = `<circle cx="${cx}" cy="${cy}" r="${13 * k}" fill="#fff" stroke="${O}" stroke-width="${3.5 * k}"/>`;
  if (kind.startsWith('ar:')) return ring + `<text x="${cx}" y="${cy + 5 * k}" text-anchor="middle" font-family="'Noto Naskh Arabic', serif" font-weight="700" font-size="${19 * k}" fill="${O}">${kind.slice(3)}</text>`;
  const sym = {
    flame: `<path d="M${T(0, -11)} Q${T(9, 0)} ${T(4, 8)} Q${T(0, 4)} ${T(-4, 8)} Q${T(-9, -1)} ${T(0, -11)} Z" fill="#fd7e14"/>`,
    snow: `<path d="M${T(0, -10)} L${T(0, 10)} M${T(-9, -5)} L${T(9, 5)} M${T(9, -5)} L${T(-9, 5)}" stroke="#339af0" stroke-width="${3 * k}" stroke-linecap="round"/>`,
    bolt: `<path d="M${T(2, -11)} L${T(-6, 1)} L${T(0, 1)} L${T(-3, 11)} L${T(7, -3)} L${T(1, -3)} Z" fill="#fab005" stroke="${O}" stroke-width="${1.5 * k}"/>`,
    rock: `<path d="M${T(-8, 8)} L${T(-9, -2)} L${T(-2, -9)} L${T(7, -5)} L${T(9, 6)} Z" fill="#8d5524" stroke="${O}" stroke-width="${1.5 * k}"/>`,
    drop: `<path d="M${T(0, -11)} Q${T(9, 2)} ${T(0, 9)} Q${T(-9, 2)} ${T(0, -11)} Z" fill="#1c7ed6"/>`,
    swirl: `<path d="M${T(-7, 0)} Q${T(-7, -9)} ${T(0, -9)} Q${T(8, -9)} ${T(8, -1)} Q${T(8, 6)} ${T(0, 6)} Q${T(-3, 6)} ${T(-3, 1)}" fill="none" stroke="#66a80f" stroke-width="${3 * k}" stroke-linecap="round"/>`,
    moon: `<path d="M${T(3, -10)} A${10 * k} ${10 * k} 0 1 0 ${T(3, 10)} A${7 * k} ${7 * k} 0 1 1 ${T(3, -10)} Z" fill="#7950f2"/>`,
    sun: `<circle cx="${cx}" cy="${cy}" r="${5.5 * k}" fill="#fab005"/>` + Array.from({ length: 8 }, (_, i) => { const t = i / 8 * Math.PI * 2; return `<line x1="${cx + Math.cos(t) * 7.5 * k}" y1="${cy + Math.sin(t) * 7.5 * k}" x2="${cx + Math.cos(t) * 10.5 * k}" y2="${cy + Math.sin(t) * 10.5 * k}" stroke="#fab005" stroke-width="${2.6 * k}" stroke-linecap="round"/>`; }).join(''),
    star: `<path d="M${T(0, -10)} L${T(3, -3)} L${T(10, -3)} L${T(4.5, 2)} L${T(6.5, 9.5)} L${T(0, 5)} L${T(-6.5, 9.5)} L${T(-4.5, 2)} L${T(-10, -3)} L${T(-3, -3)} Z" fill="#fcc419" stroke="${O}" stroke-width="${1.5 * k}"/>`,
    heart: `<path d="M${T(0, 9)} Q${T(-11, 0)} ${T(-8, -6)} Q${T(-4, -11)} ${T(0, -5)} Q${T(4, -11)} ${T(8, -6)} Q${T(11, 0)} ${T(0, 9)} Z" fill="#f03e3e"/>`,
    shield: `<path d="M${T(0, -10)} L${T(8, -6)} Q${T(8, 5)} ${T(0, 10)} Q${T(-8, 5)} ${T(-8, -6)} Z" fill="#4c6ef5" stroke="${O}" stroke-width="${1.5 * k}"/>`
  }[kind];
  return sym ? ring + sym : '';
}

let heroArtSeq = 0;
function heroSVG(h, crop = false) {
  const a = artOf(h);
  if (a.kind === 'bird') return birdSVG(a, crop);
  if (a.kind === 'robot') return robotSVG(a, crop);
  if (a.kind === 'arena') return arenaSVG(a, crop);
  const id = 'h' + (++heroArtSeq);
  const O = '#1b1530', SW = 5;
  const grads = {};
  const g = c => {
    if (!c || c.startsWith('url')) return c;
    const k = id + c.slice(1);
    grads[k] = c;
    return `url(#${k})`;
  };
  const st = `stroke="${O}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
  const sk = g(a.skin), out = g(a.outfit), out2 = g(a.outfit2);
  const parts = [];
  const P = s => parts.push(s);

  // Gölge
  P(`<ellipse cx="100" cy="212" rx="56" ry="9" fill="rgba(0,0,0,.28)"/>`);
  // Canlandırma için parça grupları (css: .ha-body, .ha-head, .ha-eye, .ha-arm, .ha-arm2, .ha-cape)
  P('<g class="ha-body" style="transform-origin:100px 210px">');

  // Pelerin
  if (a.cape) P(`<g class="ha-cape" style="transform-origin:100px 128px"><path d="M66 128 Q40 180 52 208 L148 208 Q160 180 134 128 Z" fill="${g(a.cape)}" ${st}/></g>`);

  // Bacaklar ve ayakkabılar
  P(`<rect x="74" y="168" width="22" height="34" rx="8" fill="${g(shade(a.outfit, -0.35))}" ${st}/>`);
  P(`<rect x="104" y="168" width="22" height="34" rx="8" fill="${g(shade(a.outfit, -0.35))}" ${st}/>`);
  P(`<ellipse cx="83" cy="204" rx="16" ry="9" fill="${g(a.shoe || '#3a2d4f')}" ${st}/><ellipse cx="117" cy="204" rx="16" ry="9" fill="${g(a.shoe || '#3a2d4f')}" ${st}/>`);

  // Arka kol (sol)
  P('<g class="ha-arm2" style="transform-origin:70px 132px">');
  P(`<path d="M70 132 Q52 146 50 166" fill="none" stroke="${O}" stroke-width="19" stroke-linecap="round"/><path d="M70 132 Q52 146 50 166" fill="none" stroke="${a.outfit}" stroke-width="10" stroke-linecap="round"/>`);
  P(`<circle cx="50" cy="168" r="10" fill="${sk}" ${st}/>`);
  P('</g>');

  // Gövde
  P(`<path d="M64 132 Q66 120 100 118 Q134 120 136 132 L132 176 Q100 184 68 176 Z" fill="${out}" ${st}/>`);
  P(`<path d="M68 160 Q100 168 132 160 L131 170 Q100 178 69 170 Z" fill="${out2}" ${st}/>`);
  P(`<circle cx="100" cy="166" r="6" fill="${g('#ffd23f')}" stroke="${O}" stroke-width="3"/>`);
  if (a.chest) P(emblemSVG(a.chest, 100, 142, 0.95));
  P(`<path d="M88 124 L100 140 L112 124" fill="none" stroke="${shade(a.outfit, 0.45)}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`);

  // Kalkan (arka kolda)
  if (a.prop === 'shield' || a.prop === 'starshield') {
    const sc = a.prop === 'shield' ? '#c99a1d' : '#ff7ad9';
    P(`<circle cx="50" cy="160" r="26" fill="${g(sc)}" ${st}/><circle cx="50" cy="160" r="16" fill="${g(shade(sc, 0.4))}" stroke="${O}" stroke-width="3"/>`);
    P(a.prop === 'shield'
      ? `<path d="M50 148 L54 158 L64 158 L56 164 L59 174 L50 168 L41 174 L44 164 L36 158 L46 158 Z" fill="#fff6c8" stroke="${O}" stroke-width="2.5"/>`
      : `<path d="M50 146 L54 156 L65 157 L57 164 L60 175 L50 169 L40 175 L43 164 L35 157 L46 156 Z" fill="#ffe14d" stroke="${O}" stroke-width="2.5"/>`);
  }

  // ---- Baş ----
  const HX = 100, HY = 76, HR = 54;
  const backTop = { mane: `<circle cx="${HX}" cy="${HY}" r="${HR + 16}" fill="${g(a.mane)}" ${st}/>` + Array.from({ length: 12 }, (_, i) => { const t = i / 12 * Math.PI * 2; return `<circle cx="${HX + Math.cos(t) * (HR + 14)}" cy="${HY + Math.sin(t) * (HR + 14)}" r="13" fill="${g(a.mane)}" ${st}/>`; }).join('') + `<circle cx="${HX}" cy="${HY}" r="${HR + 10}" fill="${g(a.mane)}"/>`,
    hood: `<path d="M${HX - HR - 8} ${HY + 30} Q${HX - HR - 10} ${HY - HR - 8} ${HX} ${HY - HR - 26} Q${HX + HR + 10} ${HY - HR - 8} ${HX + HR + 8} ${HY + 30} Q${HX} ${HY + 50} ${HX - HR - 8} ${HY + 30} Z" fill="${g(a.hood || '#2e9e4f')}" ${st}/>`,
    leaf: `<path d="M${HX - HR + 2} ${HY - 10} Q${HX - HR - 14} ${HY + 50} ${HX - 30} ${HY + 66} L${HX + 30} ${HY + 66} Q${HX + HR + 14} ${HY + 50} ${HX + HR - 2} ${HY - 10} Z" fill="${g(a.hair)}" ${st}/>`,
    maskLong: `<path d="M${HX - HR} ${HY - 6} Q${HX - HR - 16} ${HY + 54} ${HX - 26} ${HY + 62} L${HX + 26} ${HY + 62} Q${HX + HR + 16} ${HY + 54} ${HX + HR} ${HY - 6} Z" fill="${g(a.hair)}" ${st}/>`,
    unicorn: `<path d="M${HX - HR} ${HY - 4} Q${HX - HR - 18} ${HY + 50} ${HX - 24} ${HY + 64} L${HX + 24} ${HY + 64} Q${HX + HR + 18} ${HY + 50} ${HX + HR} ${HY - 4} Z" fill="url(#${id}rb)" ${st}/>`,
    shark: `<path d="M${HX} ${HY - HR - 44} L${HX + 18} ${HY - HR - 6} L${HX - 6} ${HY - HR - 4} Z" fill="${g(a.hood)}" ${st}/><circle cx="${HX}" cy="${HY}" r="${HR + 10}" fill="${g(a.hood)}" ${st}/>`,
    dino: Array.from({ length: 5 }, (_, i) => { const x = HX - 40 + i * 20, y = HY - HR - 2 + Math.abs(i - 2) * 9; return `<path d="M${x - 10} ${y + 10} L${x} ${y - 14} L${x + 10} ${y + 10} Z" fill="${g('#ffe066')}" ${st}/>`; }).join('') + `<circle cx="${HX}" cy="${HY}" r="${HR + 10}" fill="${g(a.hood)}" ${st}/>`,
    dragon: `<path d="M${HX - 40} ${HY - 40} Q${HX - 78} ${HY - 70} ${HX - 70} ${HY - 104} Q${HX - 56} ${HY - 70} ${HX - 22} ${HY - 52} Z" fill="${g('#fff1c9')}" ${st}/><path d="M${HX + 40} ${HY - 40} Q${HX + 78} ${HY - 70} ${HX + 70} ${HY - 104} Q${HX + 56} ${HY - 70} ${HX + 22} ${HY - 52} Z" fill="${g('#fff1c9')}" ${st}/><circle cx="${HX}" cy="${HY}" r="${HR + 9}" fill="${g(a.hood)}" ${st}/>`,
    wolf: `<path d="M${HX - 48} ${HY - 18} L${HX - 44} ${HY - 82} L${HX - 10} ${HY - 48} Z" fill="${g(a.skin)}" ${st}/><path d="M${HX + 48} ${HY - 18} L${HX + 44} ${HY - 82} L${HX + 10} ${HY - 48} Z" fill="${g(a.skin)}" ${st}/><path d="M${HX - 42} ${HY - 30} L${HX - 40} ${HY - 66} L${HX - 20} ${HY - 46} Z" fill="#f4b6c2"/><path d="M${HX + 42} ${HY - 30} L${HX + 40} ${HY - 66} L${HX + 20} ${HY - 46} Z" fill="#f4b6c2"/>`
  };
  P('<g class="ha-head" style="transform-origin:100px 128px">');
  if (backTop[a.top]) P(backTop[a.top]);
  const HAIR_BACK = ['hair', 'crown', 'mask', 'pirate', 'cap', 'astronaut', 'viking', 'samurai'];
  const hs = a.hairStyle || 'classic';
  if (HAIR_BACK.includes(a.top) && a.hair) {
    if (hs === 'long') P(`<path d="M${HX - HR - 2} ${HY - 6} Q${HX - HR - 16} ${HY + 58} ${HX - 34} ${HY + 66} L${HX + 34} ${HY + 66} Q${HX + HR + 16} ${HY + 58} ${HX + HR + 2} ${HY - 6} Z" fill="${g(a.hair)}" ${st}/>`);
    if (hs === 'bun') P(`<circle cx="${HX}" cy="${HY - HR - 10}" r="19" fill="${g(a.hair)}" ${st}/>`);
    if (hs === 'curly') P(Array.from({ length: 9 }, (_, i) => { const t = Math.PI * (1.02 + i * 0.12); return `<circle cx="${HX + Math.cos(t) * (HR + 2)}" cy="${HY + 4 + Math.sin(t) * (HR + 2)}" r="15" fill="${g(a.hair)}" ${st}/>`; }).join(''));
  }
  if (a.top === 'mane') P(`<circle cx="${HX - 40}" cy="${HY - 42}" r="12" fill="${g(a.skin)}" ${st}/><circle cx="${HX + 40}" cy="${HY - 42}" r="12" fill="${g(a.skin)}" ${st}/>`);

  // Kulaklar
  if (a.ears === 'elf') P(`<path d="M${HX - HR + 6} ${HY + 2} L${HX - HR - 24} ${HY - 26} L${HX - HR + 10} ${HY - 14} Z" fill="${sk}" ${st}/><path d="M${HX + HR - 6} ${HY + 2} L${HX + HR + 24} ${HY - 26} L${HX + HR - 10} ${HY - 14} Z" fill="${sk}" ${st}/>`);

  // Yüz / kafa
  if (a.top === 'robot') {
    P(`<rect x="${HX - 52}" y="${HY - 48}" width="104" height="96" rx="22" fill="${g(a.skin)}" ${st}/>`);
    P(`<line x1="${HX}" y1="${HY - 48}" x2="${HX}" y2="${HY - 72}" stroke="${O}" stroke-width="5"/><circle cx="${HX}" cy="${HY - 76}" r="8" fill="${g('#ff4d4d')}" ${st}/>`);
    P(`<rect x="${HX - 40}" y="${HY - 18}" width="80" height="28" rx="12" fill="#14324a" ${st}/><rect x="${HX - 32}" y="${HY - 11}" width="22" height="14" rx="6" fill="#3ee6ff"/><rect x="${HX + 10}" y="${HY - 11}" width="22" height="14" rx="6" fill="#3ee6ff"/>`);
    P(`<rect x="${HX - 22}" y="${HY + 22}" width="44" height="10" rx="4" fill="#14324a" stroke="${O}" stroke-width="3"/>` + [0, 1, 2, 3].map(i => `<line x1="${HX - 13 + i * 9}" y1="${HY + 22}" x2="${HX - 13 + i * 9}" y2="${HY + 32}" stroke="#3ee6ff" stroke-width="2"/>`).join(''));
    P(`<circle cx="${HX - 44}" cy="${HY - 40}" r="4" fill="${O}"/><circle cx="${HX + 44}" cy="${HY - 40}" r="4" fill="${O}"/>`);
  } else {
    const faceR = ['shark', 'dino', 'dragon'].includes(a.top) ? HR - 8 : HR;
    P(`<circle cx="${HX}" cy="${HY + (faceR < HR ? 6 : 0)}" r="${faceR}" fill="${sk}" ${st}/>`);
    if (a.top === 'wolf') P(`<ellipse cx="${HX}" cy="${HY + 26}" rx="30" ry="22" fill="${g('#e9edf3')}" ${st}/>`);
    if (a.top === 'mane') P(`<ellipse cx="${HX}" cy="${HY + 26}" rx="28" ry="20" fill="${g('#fff1c9')}" ${st}/>`);

    // Saç (önde)
    const FRONT = ['mask', 'maskLong', 'hair', 'crown', 'pirate', 'cap', 'astronaut'];
    if (FRONT.includes(a.top) && a.hair && hs !== 'bald') {
      if (hs === 'spiky') P(`<path d="M${HX - HR + 2} ${HY - 4} L${HX - 46} ${HY - 48} L${HX - 32} ${HY - 42} L${HX - 26} ${HY - 76} L${HX - 8} ${HY - 50} L${HX + 4} ${HY - 84} L${HX + 16} ${HY - 50} L${HX + 34} ${HY - 74} L${HX + 34} ${HY - 42} L${HX + 50} ${HY - 50} L${HX + HR - 2} ${HY - 4} Q${HX + 30} ${HY - 30} ${HX} ${HY - 28} Q${HX - 30} ${HY - 30} ${HX - HR + 2} ${HY - 4} Z" fill="${g(a.hair)}" ${st}/>`);
      else if (hs === 'curly') P(`<path d="M${HX - HR + 2} ${HY - 4} Q${HX - 50} ${HY - 60} ${HX} ${HY - HR - 6} Q${HX + 50} ${HY - 60} ${HX + HR - 2} ${HY - 4} Q${HX} ${HY - 30} ${HX - HR + 2} ${HY - 4} Z" fill="${g(a.hair)}" ${st}/>` +
        [-36, -18, 0, 18, 36].map((dx, i) => `<circle cx="${HX + dx}" cy="${HY - 36 - (i % 2 ? 8 : 0) - (i === 2 ? 6 : 0)}" r="13" fill="${g(a.hair)}" ${st}/>`).join(''));
      else P(`<path d="M${HX - HR + 2} ${HY - 4} Q${HX - 50} ${HY - 62} ${HX} ${HY - HR - 6} Q${HX + 52} ${HY - 62} ${HX + HR - 2} ${HY - 4} Q${HX + 30} ${HY - 34} ${HX + 4} ${HY - 26} L${HX + 14} ${HY - 44} Q${HX - 10} ${HY - 30} ${HX - 30} ${HY - 34} Z" fill="${g(a.hair)}" ${st}/>`);
    }
    if (a.top === 'leaf' || a.top === 'unicorn') P(`<path d="M${HX - HR + 2} ${HY - 2} Q${HX - 46} ${HY - 64} ${HX} ${HY - HR - 4} Q${HX + 46} ${HY - 64} ${HX + HR - 2} ${HY - 2} Q${HX + 20} ${HY - 40} ${HX - 6} ${HY - 30} Q${HX - 30} ${HY - 38} ${HX - HR + 2} ${HY - 2} Z" fill="${a.top === 'unicorn' ? `url(#${id}rb)` : g(a.hair)}" ${st}/>`);
    if (a.top === 'hood' || a.top === 'shark' || a.top === 'dino' || a.top === 'dragon') P(`<path d="M${HX - 44} ${HY - 18} Q${HX} ${HY - 50} ${HX + 44} ${HY - 18} Q${HX + 20} ${HY - 30} ${HX} ${HY - 26} Q${HX - 20} ${HY - 30} ${HX - 44} ${HY - 18} Z" fill="${g(a.hair || '#e2b13c')}" ${st}/>`);

    // Gözler
    const eyeY = HY - 2;
    if (a.top === 'ninja') {
      P(`<circle cx="${HX}" cy="${HY}" r="${HR}" fill="${g(a.outfit)}" ${st}/><rect x="${HX - 46}" y="${eyeY - 18}" width="92" height="34" rx="16" fill="${sk}" ${st}/>`);
      P(`<path d="M${HX + 50} ${HY - 30} L${HX + 78} ${HY - 46} L${HX + 70} ${HY - 22} Z" fill="${g(a.outfit2)}" ${st}/><rect x="${HX - 52}" y="${HY - 36}" width="104" height="12" rx="6" fill="${g(a.outfit2)}" ${st}/>`);
      if (a.emblem) P(emblemSVG(a.emblem, HX, HY - 30));
    }
    if (a.top === 'eagle') {
      P(`<path d="M${HX - 50} ${HY - 24} Q${HX} ${HY - 74} ${HX + 50} ${HY - 24} Q${HX + 30} ${HY - 40} ${HX} ${HY - 36} Q${HX - 30} ${HY - 40} ${HX - 50} ${HY - 24} Z" fill="${g('#ffffff')}" ${st}/>`);
    }
    for (const sx of [-1, 1]) {
      const ex = HX + sx * 21;
      P(`<g class="ha-eye" style="transform-origin:${ex}px ${eyeY}px"><ellipse cx="${ex}" cy="${eyeY}" rx="12" ry="14" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="${ex + sx * 2}" cy="${eyeY + 2}" r="7" fill="${a.top === 'robot' ? '#3ee6ff' : (a.eyeC || '#1b1530')}"/><circle cx="${ex + sx * 2 - 2}" cy="${eyeY - 2}" r="2.6" fill="#fff"/></g>`);
      // Kararlı kaşlar
      P(`<path d="M${ex - sx * 14} ${eyeY - 22} L${ex + sx * 10} ${eyeY - 15}" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`);
    }
    if (a.top === 'mask' || a.top === 'maskLong') P(`<path d="M${HX - 46} ${eyeY - 4} Q${HX - 40} ${eyeY - 20} ${HX - 8} ${eyeY - 12} L${HX} ${eyeY - 6} L${HX + 8} ${eyeY - 12} Q${HX + 40} ${eyeY - 20} ${HX + 46} ${eyeY - 4} Q${HX + 40} ${eyeY + 18} ${HX + 6} ${eyeY + 10} L${HX} ${eyeY + 6} L${HX - 6} ${eyeY + 10} Q${HX - 40} ${eyeY + 18} ${HX - 46} ${eyeY - 4} Z" fill="${g(a.mask)}" ${st}/>` +
      [-1, 1].map(sx => `<ellipse cx="${HX + sx * 21}" cy="${eyeY}" rx="10" ry="11" fill="#fff"/><circle cx="${HX + sx * 23}" cy="${eyeY + 2}" r="6" fill="#1b1530"/><circle cx="${HX + sx * 23 - 2}" cy="${eyeY - 1}" r="2.4" fill="#fff"/>`).join(''));
    if (a.top === 'eagle') P(`<path d="M${HX - 14} ${HY + 12} L${HX + 14} ${HY + 12} L${HX} ${HY + 40} Z" fill="${g('#ffcf33')}" ${st}/>` +
      `<rect x="${HX - 44}" y="${HY - 46}" width="88" height="20" rx="10" fill="${g('#8a5a2b')}" ${st}/><circle cx="${HX - 18}" cy="${HY - 36}" r="10" fill="#7fd3ff" stroke="${O}" stroke-width="4"/><circle cx="${HX + 18}" cy="${HY - 36}" r="10" fill="#7fd3ff" stroke="${O}" stroke-width="4"/>`);

    // Burun ve ağız
    if (a.animal === 'lion' || a.animal === 'wolf') P(`<path d="M${HX - 9} ${HY + 14} L${HX + 9} ${HY + 14} L${HX} ${HY + 24} Z" fill="${O}"/>`);
    // Yüz aksesuarları (gözlük, bant, boya) ve sakal ağızdan önce
    const F = a.face;
    if (F === 'glasses') P([-1, 1].map(sx => `<circle cx="${HX + sx * 21}" cy="${eyeY}" r="17" fill="rgba(255,255,255,.18)" stroke="${O}" stroke-width="4.5"/>`).join('') + `<path d="M${HX - 4} ${eyeY - 2} h8" stroke="${O}" stroke-width="4.5"/>`);
    if (F === 'sunglasses') P([-1, 1].map(sx => `<rect x="${HX + sx * 21 - 17}" y="${eyeY - 12}" width="34" height="24" rx="10" fill="#212529" stroke="${O}" stroke-width="4"/><path d="M${HX + sx * 21 - 9} ${eyeY - 5} l8 -3" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join('') + `<path d="M${HX - 5} ${eyeY - 4} h10" stroke="${O}" stroke-width="4.5"/>`);
    if (F === 'eyepatch') P(`<path d="M${HX - HR + 4} ${eyeY - 26} L${HX + HR - 8} ${eyeY + 12}" stroke="${O}" stroke-width="4"/><ellipse cx="${HX - 21}" cy="${eyeY}" rx="15" ry="15" fill="#212529" stroke="${O}" stroke-width="3"/>`);
    if (F === 'paint') P([-1, 1].map(sx => `<path d="M${HX + sx * 26} ${HY + 12} h${sx * 18} M${HX + sx * 26} ${HY + 20} h${sx * 18}" stroke="${a.outfit2 || '#e03131'}" stroke-width="5" stroke-linecap="round"/>`).join(''));
    if (F === 'beard') P(`<path d="M${HX - 42} ${HY + 4} Q${HX - 44} ${HY + 54} ${HX} ${HY + 64} Q${HX + 44} ${HY + 54} ${HX + 42} ${HY + 4} Q${HX + 22} ${HY + 18} ${HX} ${HY + 14} Q${HX - 22} ${HY + 18} ${HX - 42} ${HY + 4} Z" fill="${g(a.beardC || a.hair || '#5b3a1e')}" ${st}/>`);
    if (!['ninja', 'wizard', 'eagle'].includes(a.top)) {
      const my = HY + (a.animal ? 30 : 24);
      const M = {
        smile: `<path d="M${HX - 16} ${my} Q${HX} ${my + 16} ${HX + 16} ${my}" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
        smirk: `<path d="M${HX - 14} ${my + 6} Q${HX + 4} ${my + 10} ${HX + 18} ${my - 4}" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
        roar: `<ellipse cx="${HX}" cy="${my + 6}" rx="16" ry="13" fill="#8c1d2c" stroke="${O}" stroke-width="4"/><path d="M${HX - 11} ${my - 2} L${HX - 7} ${my + 4} L${HX - 3} ${my - 2} M${HX + 3} ${my - 2} L${HX + 7} ${my + 4} L${HX + 11} ${my - 2}" fill="#fff" stroke="#fff" stroke-width="2"/><ellipse cx="${HX}" cy="${my + 13}" rx="8" ry="4" fill="#ff8fa3"/>`
      }[a.mouth];
      P(M || `<path d="M${HX - 16} ${my} Q${HX} ${my + 18} ${HX + 16} ${my} Z" fill="#8c1d2c" stroke="${O}" stroke-width="4"/><path d="M${HX - 12} ${my + 1} L${HX + 12} ${my + 1} L${HX + 10} ${my + 6} L${HX - 10} ${my + 6} Z" fill="#fff"/>`);
    }
    if (F === 'mustache') P(`<path d="M${HX} ${HY + 16} Q${HX - 12} ${HY + 8} ${HX - 28} ${HY + 20} Q${HX - 14} ${HY + 26} ${HX} ${HY + 20} Q${HX + 14} ${HY + 26} ${HX + 28} ${HY + 20} Q${HX + 12} ${HY + 8} ${HX} ${HY + 16} Z" fill="${g(a.beardC || a.hair || '#5b3a1e')}" stroke="${O}" stroke-width="3.5"/>`);
    if (!a.animal && a.top !== 'ninja') P(`<circle cx="${HX - 34}" cy="${HY + 18}" r="8" fill="#ff7b9c" opacity=".35"/><circle cx="${HX + 34}" cy="${HY + 18}" r="8" fill="#ff7b9c" opacity=".35"/>`);

    // Ön başlıklar
    if (a.top === 'helmet') {
      P(`<path d="M${HX - HR - 2} ${HY - 4} Q${HX - HR} ${HY - HR - 8} ${HX} ${HY - HR - 10} Q${HX + HR} ${HY - HR - 8} ${HX + HR + 2} ${HY - 4} L${HX + HR - 6} ${HY - 18} Q${HX} ${HY - 30} ${HX - HR + 6} ${HY - 18} Z" fill="${g(a.outfit2)}" ${st}/>`);
      P(`<rect x="${HX - 6}" y="${HY - HR - 8}" width="12" height="40" rx="4" fill="${g(shade(a.outfit2, -0.2))}" stroke="${O}" stroke-width="4"/>`);
      P(`<path d="M${HX} ${HY - HR - 8} Q${HX + 30} ${HY - HR - 40} ${HX + 56} ${HY - HR - 24} Q${HX + 30} ${HY - HR - 22} ${HX + 10} ${HY - HR + 2} Z" fill="${g(a.plume)}" ${st}/>`);
    }
    if (a.top === 'pirate') P(`<path d="M${HX - HR - 2} ${HY - 12} Q${HX} ${HY - HR - 36} ${HX + HR + 2} ${HY - 12} Q${HX} ${HY - 34} ${HX - HR - 2} ${HY - 12} Z" fill="${g(a.bandana || '#c92a2a')}" ${st}/>` +
      `<path d="M${HX + HR - 4} ${HY - 18} L${HX + HR + 26} ${HY - 4} L${HX + HR + 14} ${HY + 12} Z" fill="${g(a.bandana || '#c92a2a')}" ${st}/>` + [[-30, -40], [-6, -52], [20, -46], [38, -32]].map(([dx, dy]) => `<circle cx="${HX + dx}" cy="${HY + dy}" r="4" fill="#fff"/>`).join(''));
    if (a.top === 'viking') P(`<path d="M${HX - HR + 2} ${HY - 18} Q${HX - 70} ${HY - 40} ${HX - 78} ${HY - 82} Q${HX - 56} ${HY - 56} ${HX - 36} ${HY - 50} Z M${HX + HR - 2} ${HY - 18} Q${HX + 70} ${HY - 40} ${HX + 78} ${HY - 82} Q${HX + 56} ${HY - 56} ${HX + 36} ${HY - 50} Z" fill="${g('#fff3bf')}" ${st}/>` +
      `<path d="M${HX - HR - 2} ${HY - 8} Q${HX - HR} ${HY - HR - 12} ${HX} ${HY - HR - 14} Q${HX + HR} ${HY - HR - 12} ${HX + HR + 2} ${HY - 8} Z" fill="${g('#adb5bd')}" ${st}/><rect x="${HX - HR - 4}" y="${HY - 20}" width="${2 * HR + 8}" height="14" rx="6" fill="${g('#a0662b')}" ${st}/><rect x="${HX - 5}" y="${HY - 20}" width="10" height="34" rx="4" fill="${g('#adb5bd')}" stroke="${O}" stroke-width="3.5"/>`);
    if (a.top === 'samurai') P(`<path d="M${HX - HR - 10} ${HY - 4} Q${HX - HR} ${HY - HR - 14} ${HX} ${HY - HR - 16} Q${HX + HR} ${HY - HR - 14} ${HX + HR + 10} ${HY - 4} L${HX + HR - 2} ${HY - 22} Q${HX} ${HY - 34} ${HX - HR + 2} ${HY - 22} Z" fill="${g(a.outfit)}" ${st}/>` +
      `<path d="M${HX} ${HY - HR - 4} L${HX - 30} ${HY - HR - 46} L${HX - 20} ${HY - HR - 48} L${HX} ${HY - HR - 18} L${HX + 20} ${HY - HR - 48} L${HX + 30} ${HY - HR - 46} Z" fill="${g('#fcc419')}" ${st}/><circle cx="${HX}" cy="${HY - HR - 8}" r="8" fill="${g(a.outfit2 || '#e03131')}" stroke="${O}" stroke-width="3.5"/>`);
    if (a.top === 'cap') P(`<path d="M${HX - HR} ${HY - 18} Q${HX - HR + 4} ${HY - HR - 16} ${HX} ${HY - HR - 16} Q${HX + HR - 4} ${HY - HR - 16} ${HX + HR} ${HY - 18} Z" fill="${g(a.outfit)}" ${st}/><path d="M${HX + 20} ${HY - 22} Q${HX + 70} ${HY - 26} ${HX + 82} ${HY - 12} Q${HX + 50} ${HY - 8} ${HX + 20} ${HY - 14} Z" fill="${g(shade(a.outfit, -0.2))}" ${st}/><circle cx="${HX}" cy="${HY - HR - 15}" r="5" fill="${a.outfit2 || '#ffd23f'}" stroke="${O}" stroke-width="3"/>`);
    if (a.top === 'astronaut') P(`<circle cx="${HX}" cy="${HY + 2}" r="${HR + 14}" fill="rgba(190,230,255,.28)" stroke="${O}" stroke-width="5"/><path d="M${HX - 44} ${HY - 34} Q${HX - 30} ${HY - 54} ${HX - 6} ${HY - 58}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/><rect x="${HX - 46}" y="${HY + HR + 6}" width="92" height="14" rx="7" fill="${g(a.outfit2 || '#fd7e14')}" ${st}/>`);
    if (a.top === 'crown') P(`<path d="M${HX - 34} ${HY - 40} L${HX - 38} ${HY - 74} L${HX - 18} ${HY - 56} L${HX} ${HY - 82} L${HX + 18} ${HY - 56} L${HX + 38} ${HY - 74} L${HX + 34} ${HY - 40} Z" fill="${g('#ffd43b')}" ${st}/><circle cx="${HX}" cy="${HY - 52}" r="5" fill="#e03131" stroke="${O}" stroke-width="2.5"/>`);
    if (a.top === 'wizard') {
      P(`<path d="M${HX - 60} ${HY - 26} Q${HX} ${HY - 42} ${HX + 60} ${HY - 26} Q${HX} ${HY - 10} ${HX - 60} ${HY - 26} Z" fill="${g(a.hat)}" ${st}/>`);
      P(`<path d="M${HX - 38} ${HY - 32} Q${HX - 10} ${HY - 130} ${HX + 30} ${HY - 120} Q${HX + 10} ${HY - 100} ${HX + 38} ${HY - 32} Z" fill="${g(a.hat)}" ${st}/>`);
      P(`<path d="M${HX - 4} ${HY - 74} l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1 z" fill="#ffd23f" stroke="${O}" stroke-width="2"/>`);
      P(`<path d="M${HX - 40} ${HY + 8} Q${HX - 44} ${HY + 70} ${HX} ${HY + 84} Q${HX + 44} ${HY + 70} ${HX + 40} ${HY + 8} Q${HX + 20} ${HY + 22} ${HX} ${HY + 14} Q${HX - 20} ${HY + 22} ${HX - 40} ${HY + 8} Z" fill="${g(a.beard)}" ${st}/>`);
      P(`<path d="M${HX - 14} ${HY + 26} Q${HX} ${HY + 34} ${HX + 14} ${HY + 26}" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`);
    }
    if (a.top === 'hood') P(`<path d="M${HX - HR - 8} ${HY + 30} Q${HX - HR - 4} ${HY - 40} ${HX} ${HY - HR - 26} Q${HX - 30} ${HY - 50} ${HX - 46} ${HY - 10} Z" fill="${g(a.hood)}" ${st}/><path d="M${HX + HR + 8} ${HY + 30} Q${HX + HR + 4} ${HY - 40} ${HX} ${HY - HR - 26} Q${HX + 30} ${HY - 50} ${HX + 46} ${HY - 10} Z" fill="${g(a.hood)}" ${st}/>`);
    if (a.top === 'leaf') P([-36, -18, 0, 18, 36].map((dx, i) => `<path d="M${HX + dx} ${HY - 44 - (i === 2 ? 14 : i % 2 ? 6 : 0)} q-9 -14 0 -26 q9 12 0 26 z" fill="${g('#5ad16b')}" stroke="${O}" stroke-width="3.5"/>`).join('') + `<path d="M${HX - 44} ${HY - 40} Q${HX} ${HY - 56} ${HX + 44} ${HY - 40}" fill="none" stroke="${O}" stroke-width="4"/>`);
    if (a.top === 'unicorn') P(`<path d="M${HX - 10} ${HY - 50} L${HX} ${HY - 108} L${HX + 10} ${HY - 50} Z" fill="${g('#ffd23f')}" ${st}/><path d="M${HX - 7} ${HY - 64} L${HX + 6} ${HY - 70} M${HX - 5} ${HY - 80} L${HX + 4} ${HY - 85} M${HX - 3} ${HY - 94} L${HX + 2} ${HY - 97}" stroke="${O}" stroke-width="3"/>`);
    if (a.top === 'shark') P(Array.from({ length: 9 }, (_, i) => { const t = Math.PI * (0.15 + i * 0.0875); const x = HX + Math.cos(t + Math.PI) * (HR - 4), y = HY + 6 - Math.sin(t) * (HR - 4); return `<path d="M${x - 5} ${y} L${x} ${y + 9} L${x + 5} ${y} Z" fill="#fff" stroke="${O}" stroke-width="2"/>`; }).join(''));
    if (a.top === 'dino') P(`<circle cx="${HX - 24}" cy="${HY - 52}" r="9" fill="#fff" ${st}/><circle cx="${HX + 24}" cy="${HY - 52}" r="9" fill="#fff" ${st}/><circle cx="${HX - 22}" cy="${HY - 51}" r="4" fill="${O}"/><circle cx="${HX + 26}" cy="${HY - 51}" r="4" fill="${O}"/>`);
    if (a.top === 'dragon') P(`<path d="M${HX - 30} ${HY - 56} L${HX - 22} ${HY - 74} L${HX - 14} ${HY - 58} Z M${HX + 30} ${HY - 56} L${HX + 22} ${HY - 74} L${HX + 14} ${HY - 58} Z M${HX - 6} ${HY - 62} L${HX} ${HY - 80} L${HX + 6} ${HY - 62} Z" fill="${g('#ffb000')}" stroke="${O}" stroke-width="3.5"/>`);
  }

  P('</g>');   // ha-head

  // ---- Ön kol ve silah ----
  const prop = {
    sword: `<rect x="150" y="62" width="12" height="78" rx="4" fill="${g('#e6edf5')}" ${st}/><rect x="140" y="136" width="32" height="10" rx="4" fill="${g('#ffd23f')}" ${st}/><rect x="151" y="144" width="10" height="16" rx="3" fill="${g('#8b5a2b')}" ${st}/>`,
    firesword: `<path d="M156 52 Q140 80 150 138 L162 138 Q174 90 156 52 Z" fill="${g('#ff8a00')}" ${st}/><path d="M156 74 Q148 100 153 132 L159 132 Q166 100 156 74 Z" fill="#ffe14d"/><rect x="140" y="136" width="32" height="10" rx="4" fill="${g('#2b1d12')}" ${st}/><rect x="151" y="144" width="10" height="16" rx="3" fill="${g('#9b1d2a')}" ${st}/>`,
    shuriken: `<path d="M156 104 L164 126 L186 134 L164 142 L156 164 L148 142 L126 134 L148 126 Z" fill="${g('#c8d3e0')}" ${st}/><circle cx="156" cy="134" r="5" fill="${O}"/>`,
    bolt: `<path d="M160 54 L136 104 L156 104 L142 146 L180 88 L160 88 L174 54 Z" fill="${g('#ffe14d')}" ${st}/>`,
    wand: `<rect x="151" y="96" width="8" height="58" rx="3" fill="${g('#ffffff')}" ${st}/><path d="M155 62 L163 80 L182 82 L168 94 L172 113 L155 103 L138 113 L142 94 L128 82 L147 80 Z" fill="${g('#ffe14d')}" ${st}/>`,
    bow: `<path d="M150 70 Q194 132 150 194" fill="none" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M150 70 Q194 132 150 194" fill="none" stroke="#a0662b" stroke-width="5" stroke-linecap="round"/><line x1="150" y1="70" x2="150" y2="194" stroke="${O}" stroke-width="2"/>`,
    leafstaff: `<rect x="151" y="66" width="10" height="130" rx="4" fill="${g('#8b5a2b')}" ${st}/><path d="M156 70 q-26 -20 -6 -48 q24 18 6 48 z" fill="${g('#5ad16b')}" ${st}/>`,
    orbstaff: `<rect x="151" y="78" width="10" height="120" rx="4" fill="${g('#8b5a2b')}" ${st}/><circle cx="156" cy="66" r="18" fill="${g('#7fe7ff')}" ${st}/><circle cx="150" cy="60" r="5" fill="#fff" opacity=".9"/>`,
    hammer: `<rect x="151" y="80" width="10" height="90" rx="4" fill="${g('#5b6573')}" ${st}/><rect x="126" y="54" width="60" height="34" rx="8" fill="${g('#9aa6b4')}" ${st}/><rect x="126" y="64" width="60" height="6" fill="#3ee6ff"/>`,
    claw: `<path d="M146 134 L176 112 M150 144 L184 134 M150 154 L180 160" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M146 134 L176 112 M150 144 L184 134 M150 154 L180 160" stroke="#e9edf3" stroke-width="4.5" stroke-linecap="round"/>`,
    spear: `<rect x="151" y="56" width="9" height="140" rx="4" fill="${g('#8b5a2b')}" ${st}/><path d="M155 30 L168 64 L142 64 Z" fill="${g('#d6dde6')}" ${st}/>`,
    trident: `<rect x="151" y="66" width="9" height="130" rx="4" fill="${g('#ffcf33')}" ${st}/><path d="M134 46 L134 70 Q155 84 176 70 L176 46 M155 36 L155 72" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M134 46 L134 70 Q155 84 176 70 L176 46 M155 36 L155 72" fill="none" stroke="#ffcf33" stroke-width="4.5" stroke-linecap="round"/>`,
    sai: `<path d="M156 60 L159 132 L153 132 Z" fill="${g('#dee2e6')}" ${st}/><path d="M140 112 Q140 132 156 134 Q172 132 172 112" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M140 112 Q140 132 156 134 Q172 132 172 112" fill="none" stroke="#ced4da" stroke-width="4" stroke-linecap="round"/><rect x="151" y="134" width="10" height="24" rx="3" fill="${g(a.outfit2 || '#ffd43b')}" ${st}/>`,
    bo: `<rect x="151" y="20" width="11" height="186" rx="5" fill="${g('#a0662b')}" ${st}/><rect x="151" y="40" width="11" height="10" fill="${a.outfit2 || '#ffe066'}" stroke="${O}" stroke-width="2"/><rect x="151" y="176" width="11" height="10" fill="${a.outfit2 || '#ffe066'}" stroke="${O}" stroke-width="2"/>`,
    fan: `<path d="M156 150 L118 78 Q156 52 194 78 Z" fill="${g(a.outfit2 || '#f8f9fa')}" ${st}/>` + [0, 1, 2, 3, 4].map(i => `<line x1="156" y1="150" x2="${124 + i * 16}" y2="${78 - Math.sin(i / 4 * Math.PI) * 14}" stroke="${O}" stroke-width="2.5"/>`).join(''),
    club: `<path d="M148 160 L150 110 Q140 70 160 56 Q184 64 172 110 L162 160 Z" fill="${g('#a0662b')}" ${st}/><circle cx="160" cy="74" r="4" fill="${O}"/><circle cx="168" cy="96" r="3" fill="${O}"/>`,
    scimitar: `<path d="M150 142 Q138 92 176 50 Q164 98 164 142 Z" fill="${g('#e9ecef')}" ${st}/><rect x="140" y="138" width="34" height="10" rx="4" fill="${g('#ffd43b')}" ${st}/><rect x="151" y="146" width="10" height="16" rx="3" fill="${g('#5c3310')}" ${st}/>`,
    axe: `<rect x="151" y="58" width="10" height="138" rx="4" fill="${g('#8b5a2b')}" ${st}/><path d="M158 62 Q192 46 198 92 Q178 84 158 96 Z" fill="${g('#ced4da')}" ${st}/><path d="M154 62 Q128 52 124 82 Q140 78 154 88 Z" fill="${g('#ced4da')}" ${st}/>`,
    katana: `<path d="M155 30 Q166 80 160 136 L166 136 Q172 80 159 30 Z" fill="${g('#f1f3f5')}" ${st}/><ellipse cx="160" cy="138" rx="15" ry="5" fill="${g('#fcc419')}" stroke="${O}" stroke-width="3.5"/><rect x="155" y="141" width="11" height="26" rx="3" fill="${g('#212529')}" ${st}/><path d="M155 148 l11 5 M155 156 l11 5" stroke="#e03131" stroke-width="2.5"/>`,
    blaster: `<rect x="132" y="112" width="58" height="22" rx="8" fill="${g('#495057')}" ${st}/><rect x="186" y="116" width="14" height="14" rx="4" fill="${g('#99e9f2')}" ${st}/><rect x="146" y="130" width="14" height="24" rx="4" fill="${g('#343a40')}" ${st}/><rect x="140" y="117" width="34" height="5" rx="2" fill="#66d9e8"/>`
  }[a.prop] || '';
  P('<g class="ha-arm" style="transform-origin:132px 134px">');
  P(prop);
  P(`<path d="M130 132 Q148 140 156 156" fill="none" stroke="${O}" stroke-width="19" stroke-linecap="round"/><path d="M130 132 Q148 140 156 156" fill="none" stroke="${a.outfit}" stroke-width="10" stroke-linecap="round"/>`);
  P(`<circle cx="156" cy="156" r="11" fill="${sk}" ${st}/>`);
  P('</g></g>');   // ha-arm, ha-body

  const defs = Object.entries(grads).map(([k, c]) =>
    `<linearGradient id="${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${shade(c, 0.28)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/></linearGradient>`).join('') +
    `<linearGradient id="${id}rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5e7e"/><stop offset=".25" stop-color="#ffb347"/><stop offset=".5" stop-color="#ffe14d"/><stop offset=".75" stop-color="#5ee7a0"/><stop offset="1" stop-color="#7a8cff"/></linearGradient>`;
  const vb = crop ? '22 -10 156 156' : '0 -40 210 262';
  return `<svg class="hero-art" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${parts.join('')}</svg>`;
}

/* ---------- Kanatlı Savaşçılar: yuvarlak gövdeli, kaşları çatık kuşlar ---------- */
function birdSVG(a, crop = false) {
  const id = 'b' + (++heroArtSeq), O = '#1b1530';
  const st = `stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const gr = {}, g = c => { const k = id + c.slice(1); gr[k] = c; return `url(#${k})`; };
  const P = [], CX = 100, CY = 128, R = 66;
  P.push(`<ellipse cx="100" cy="212" rx="60" ry="9" fill="rgba(0,0,0,.28)"/>`);
  P.push('<g class="ha-body" style="transform-origin:100px 196px">');
  // Kuyruk tüyleri
  const tc = a.tail || a.wingC || shade(a.body, -0.25);
  [-0.5, -0.15, 0.2].forEach((t, i) => P.push(`<path d="M${CX - R + 12} ${CY + 10} Q${CX - R - 30} ${CY - 10 + i * 18 + t * 10} ${CX - R - 34} ${CY + 14 + i * 16} Q${CX - R - 10} ${CY + 26 + i * 6} ${CX - R + 16} ${CY + 30} Z" fill="${g(tc)}" ${st}/>`));
  // Ayaklar
  P.push(`<path d="M82 188 l-8 18 M82 188 l4 19 M82 188 l14 15 M118 188 l-8 18 M118 188 l4 19 M118 188 l14 15" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M82 188 l-8 18 M82 188 l4 19 M82 188 l14 15 M118 188 l-8 18 M118 188 l4 19 M118 188 l14 15" stroke="#f08c00" stroke-width="4" stroke-linecap="round"/>`);
  // Tepe süsü (arka)
  if (a.crest === 'plume') P.push(`<path d="M${CX - 6} ${CY - R + 6} Q${CX - 40} ${CY - R - 44} ${CX - 4} ${CY - R - 56} Q${CX + 2} ${CY - R - 30} ${CX + 14} ${CY - R + 4} Z" fill="${g(a.crestC || '#e03131')}" ${st}/>`);
  if (a.crest === 'comb') P.push(`<path d="M${CX - 22} ${CY - R + 10} Q${CX - 28} ${CY - R - 22} ${CX - 10} ${CY - R - 12} Q${CX - 6} ${CY - R - 34} ${CX + 8} ${CY - R - 14} Q${CX + 22} ${CY - R - 30} ${CX + 24} ${CY - R + 8} Z" fill="${g('#e03131')}" ${st}/>`);
  if (a.crest === 'tuft') P.push(`<path d="M${CX - 4} ${CY - R + 6} Q${CX - 14} ${CY - R - 26} ${CX + 2} ${CY - R - 30} Q${CX + 6} ${CY - R - 14} ${CX + 12} ${CY - R + 6} Z" fill="${g(shade(a.body, -0.15))}" ${st}/>`);
  if (a.crest === 'ears') P.push(`<path d="M${CX - 46} ${CY - R + 28} L${CX - 52} ${CY - R - 22} L${CX - 18} ${CY - R + 10} Z M${CX + 46} ${CY - R + 28} L${CX + 52} ${CY - R - 22} L${CX + 18} ${CY - R + 10} Z" fill="${g(shade(a.body, -0.2))}" ${st}/>`);
  // Gövde ve göğüs
  P.push(`<circle cx="${CX}" cy="${CY}" r="${R}" fill="${g(a.body)}" ${st}/>`);
  if (a.neck) P.push(`<path d="M${CX - 50} ${CY - 6} Q${CX} ${CY + 14} ${CX + 50} ${CY - 6} Q${CX + 40} ${CY + 22} ${CX} ${CY + 26} Q${CX - 40} ${CY + 22} ${CX - 50} ${CY - 6} Z" fill="${a.neck}" opacity=".85"/>`);
  P.push(`<ellipse cx="${CX + 4}" cy="${CY + 30}" rx="${R * 0.62}" ry="${R * 0.48}" fill="${g(a.belly)}" stroke="${O}" stroke-width="3.5"/>`);
  // Kalkan (sol kanatta)
  if (a.shield) P.push(`<path d="M${CX - 84} ${CY - 6} Q${CX - 58} ${CY - 18} ${CX - 34} ${CY - 6} Q${CX - 36} ${CY + 34} ${CX - 59} ${CY + 48} Q${CX - 82} ${CY + 34} ${CX - 84} ${CY - 6} Z" fill="${g('#ced4da')}" ${st}/><path d="M${CX - 59} ${CY - 8} V${CY + 40} M${CX - 78} ${CY + 10} H${CX - 40}" stroke="#e03131" stroke-width="6"/>`);
  else P.push(`<path d="M${CX - R + 6} ${CY + 4} Q${CX - R - 22} ${CY + 30} ${CX - R + 4} ${CY + 52} Q${CX - R + 22} ${CY + 40} ${CX - R + 18} ${CY + 10} Z" fill="${g(a.wingC || shade(a.body, -0.18))}" ${st}/>`);
  // Gözler: büyük, beyaz, çatık kaşlı
  const ey = CY - 22;
  P.push(`<g class="ha-eye" style="transform-origin:100px ${ey}px">`);
  P.push(`<ellipse cx="${CX - 16}" cy="${ey}" rx="17" ry="19" fill="#fff" ${st}/><ellipse cx="${CX + 22}" cy="${ey}" rx="17" ry="19" fill="#fff" ${st}/>`);
  P.push(`<circle cx="${CX - 10}" cy="${ey + 4}" r="8" fill="${O}"/><circle cx="${CX + 28}" cy="${ey + 4}" r="8" fill="${O}"/><circle cx="${CX - 12}" cy="${ey + 1}" r="2.8" fill="#fff"/><circle cx="${CX + 26}" cy="${ey + 1}" r="2.8" fill="#fff"/>`);
  P.push('</g>');
  if (a.gear === 'glasses') P.push(`<circle cx="${CX - 16}" cy="${ey}" r="21" fill="none" stroke="#fcc419" stroke-width="5"/><circle cx="${CX + 22}" cy="${ey}" r="21" fill="none" stroke="#fcc419" stroke-width="5"/><path d="M${CX + 5} ${ey - 2} h-4" stroke="#fcc419" stroke-width="5"/>`);
  P.push(`<path d="M${CX - 40} ${ey - 30} L${CX + 2} ${ey - 12} L${CX + 46} ${ey - 30} L${CX + 44} ${ey - 20} L${CX + 2} ${ey - 4} L${CX - 38} ${ey - 20} Z" fill="${O}"/>`);
  // Gaga
  const bk = a.bigBeak ? 70 : 46;
  P.push(`<path d="M${CX - 6} ${CY - 4} Q${CX + bk * 0.6} ${CY - 10} ${CX + bk} ${CY + 6} L${CX - 4} ${CY + 18} Z" fill="${g(a.beak)}" ${st}/><path d="M${CX - 4} ${CY + 18} L${CX + bk - 12} ${CY + 12} L${CX} ${CY + 30} Z" fill="${g(shade(a.beak, -0.2))}" ${st}/>` +
    (a.bigBeak ? `<path d="M${CX + bk - 6} ${CY + 2} q6 2 6 6" fill="none" stroke="${O}" stroke-width="3"/><circle cx="${CX + bk - 20}" cy="${CY + 1}" r="4" fill="#e8590c"/>` : ''));
  // Başlıklar
  const top = CY - R;
  const G = {
    knight: `<path d="M${CX - 50} ${top + 38} Q${CX - 50} ${top - 14} ${CX} ${top - 18} Q${CX + 50} ${top - 14} ${CX + 50} ${top + 38} L${CX + 40} ${top + 22} Q${CX} ${top + 4} ${CX - 40} ${top + 22} Z" fill="${g('#ced4da')}" ${st}/><path d="M${CX} ${top - 18} Q${CX + 24} ${top - 50} ${CX + 48} ${top - 34} Q${CX + 22} ${top - 30} ${CX + 8} ${top - 8} Z" fill="${g('#e03131')}" ${st}/>`,
    pot: `<path d="M${CX - 46} ${top + 26} Q${CX - 46} ${top - 14} ${CX} ${top - 16} Q${CX + 46} ${top - 14} ${CX + 46} ${top + 26} Z" fill="${g('#868e96')}" ${st}/><rect x="${CX - 56}" y="${top + 20}" width="112" height="12" rx="6" fill="${g('#adb5bd')}" ${st}/>`,
    bandana: `<path d="M${CX - 58} ${top + 34} Q${CX} ${top - 4} ${CX + 58} ${top + 34} L${CX + 56} ${top + 18} Q${CX} ${top - 22} ${CX - 56} ${top + 18} Z" fill="${g('#e03131')}" ${st}/><path d="M${CX - 56} ${top + 24} L${CX - 86} ${top + 12} L${CX - 78} ${top + 40} Z" fill="${g('#e03131')}" ${st}/>`,
    feather: `<path d="M${CX + 30} ${top + 12} Q${CX + 70} ${top - 30} ${CX + 52} ${top - 46} Q${CX + 46} ${top - 10} ${CX + 22} ${top + 8} Z" fill="${g('#ffd43b')}" ${st}/>`,
    captain: `<path d="M${CX - 52} ${top + 22} Q${CX} ${top - 30} ${CX + 52} ${top + 22} Z" fill="${g('#1c2a4a')}" ${st}/><rect x="${CX - 58}" y="${top + 16}" width="116" height="13" rx="6" fill="${g('#1c2a4a')}" ${st}/><circle cx="${CX}" cy="${top + 4}" r="9" fill="#fcc419" stroke="${O}" stroke-width="3"/>`,
    viking: `<path d="M${CX - 44} ${top + 18} Q${CX - 76} ${top - 2} ${CX - 80} ${top - 40} Q${CX - 62} ${top - 12} ${CX - 36} ${top - 4} Z M${CX + 44} ${top + 18} Q${CX + 76} ${top - 2} ${CX + 80} ${top - 40} Q${CX + 62} ${top - 12} ${CX + 36} ${top - 4} Z" fill="${g('#fff3bf')}" ${st}/><path d="M${CX - 46} ${top + 28} Q${CX - 46} ${top - 16} ${CX} ${top - 18} Q${CX + 46} ${top - 16} ${CX + 46} ${top + 28} Z" fill="${g('#adb5bd')}" ${st}/><rect x="${CX - 50}" y="${top + 18}" width="100" height="12" rx="6" fill="${g('#a0662b')}" ${st}/>`,
    crown: `<path d="M${CX - 34} ${top + 18} L${CX - 40} ${top - 22} L${CX - 18} ${top} L${CX} ${top - 32} L${CX + 18} ${top} L${CX + 40} ${top - 22} L${CX + 34} ${top + 18} Z" fill="${g('#ffd43b')}" ${st}/><circle cx="${CX}" cy="${top + 4}" r="6" fill="#e03131" stroke="${O}" stroke-width="2.5"/>`
  };
  if (G[a.gear]) P.push(G[a.gear]);
  // Silah (sağ kanatta)
  const W = {
    spear: `<rect x="160" y="40" width="9" height="150" rx="4" fill="${g('#a0662b')}" ${st}/><path d="M164 12 L178 46 L150 46 Z" fill="${g('#dee2e6')}" ${st}/>`,
    sword: `<rect x="158" y="70" width="12" height="70" rx="4" fill="${g('#c8a26b')}" ${st}/><rect x="148" y="136" width="32" height="10" rx="4" fill="${g('#868e96')}" ${st}/>`,
    scimitar: `<path d="M160 146 Q150 96 182 56 Q172 100 172 146 Z" fill="${g('#e9ecef')}" ${st}/><rect x="150" y="142" width="32" height="10" rx="4" fill="${g('#ffd43b')}" ${st}/>`,
    mace: `<rect x="160" y="96" width="10" height="70" rx="4" fill="${g('#8d5524')}" ${st}/><circle cx="165" cy="86" r="18" fill="${g('#adb5bd')}" ${st}/><path d="M165 62 v8 M147 86 h-8 M183 86 h8 M165 110 v-6" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    orbstaff: `<rect x="160" y="70" width="10" height="126" rx="4" fill="${g('#8b5a2b')}" ${st}/><circle cx="165" cy="56" r="17" fill="${g('#99e9f2')}" ${st}/><circle cx="160" cy="51" r="5" fill="#fff"/>`,
    rapier: `<path d="M165 30 L168 132 L162 132 Z" fill="${g('#e9ecef')}" ${st}/><path d="M150 132 Q165 152 180 132" fill="none" stroke="${O}" stroke-width="9"/><path d="M150 132 Q165 152 180 132" fill="none" stroke="#ffd43b" stroke-width="4"/>`,
    anchor: `<rect x="160" y="56" width="10" height="100" rx="4" fill="${g('#495057')}" ${st}/><circle cx="165" cy="50" r="9" fill="none" stroke="${O}" stroke-width="5"/><path d="M138 140 Q165 176 192 140" fill="none" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M138 140 Q165 176 192 140" fill="none" stroke="#868e96" stroke-width="5" stroke-linecap="round"/>`,
    axe: `<rect x="160" y="50" width="10" height="140" rx="4" fill="${g('#8b5a2b')}" ${st}/><path d="M167 54 Q200 40 204 86 Q186 78 167 90 Z" fill="${g('#ced4da')}" ${st}/>`,
    bigsword: `<path d="M158 20 L172 20 L172 132 L165 144 L158 132 Z" fill="${g('#f1f3f5')}" ${st}/><rect x="142" y="132" width="46" height="12" rx="5" fill="${g('#ffd43b')}" ${st}/><rect x="159" y="144" width="12" height="26" rx="4" fill="${g('#c92a2a')}" ${st}/>`
  };
  P.push('<g class="ha-arm" style="transform-origin:158px 134px">');
  P.push(W[a.prop] || '');
  P.push(`<path d="M${CX + R - 8} ${CY + 6} Q${CX + R + 22} ${CY + 18} ${CX + 70} ${CY + 30}" fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M${CX + R - 8} ${CY + 6} Q${CX + R + 22} ${CY + 18} ${CX + 70} ${CY + 30}" fill="none" stroke="${a.wingC || shade(a.body, -0.18)}" stroke-width="11" stroke-linecap="round"/>`);
  P.push('</g></g>');   // ha-arm, ha-body
  const defs = Object.entries(gr).map(([k, c]) =>
    `<linearGradient id="${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${shade(c, 0.3)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/></linearGradient>`).join('');
  const vb = crop ? '18 18 164 164' : '0 -40 210 262';
  return `<svg class="hero-art" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${P.join('')}</svg>`;
}

/* ---------- Robot Savaşçılar: kalın hatlı, parçaları değişebilen robotlar ----------
   head: box | round | dome | tv | pilot (cam kokpitte çocuk pilot)
   eyes: dual | mono | visor | screen,  ant: ball | double | dish | none
   legs: legs | tracks | jet,  arm: claw | cannon | drill | saw | hammer | magnet | rocket */
function robotSVG(a, crop = false) {
  const id = 'r' + (++heroArtSeq), O = '#1b1530';
  const st = `stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const gr = {}, g = c => { const k = id + c.slice(1); gr[k] = c; return `url(#${k})`; };
  const B = a.body || '#adb5bd', A = a.acc || '#3ee6ff', D = shade(B, -0.35), SC = '#14324a';
  const P = [], HX = 100, HY = 74;
  P.push(`<ellipse cx="100" cy="212" rx="60" ry="9" fill="rgba(0,0,0,.28)"/>`);
  P.push('<g class="ha-body" style="transform-origin:100px 206px">');

  // Bacaklar
  if (a.legs === 'tracks') {
    P.push(`<rect x="70" y="164" width="60" height="16" rx="6" fill="${g(D)}" ${st}/><rect x="52" y="174" width="96" height="36" rx="18" fill="${g('#343a40')}" ${st}/>`);
    P.push([70, 100, 130].map(x => `<circle cx="${x}" cy="192" r="10" fill="${g('#868e96')}" stroke="${O}" stroke-width="4"/><circle cx="${x}" cy="192" r="3" fill="${O}"/>`).join(''));
    P.push(Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 10}" y1="176" x2="${60 + i * 10}" y2="181" stroke="#868e96" stroke-width="3"/>`).join(''));
  } else if (a.legs === 'jet') {
    P.push(`<path d="M74 176 Q70 196 84 214 Q90 196 92 176 Z M108 176 Q110 196 116 214 Q130 196 126 176 Z" fill="#ffa94d" opacity=".95"/><path d="M78 176 Q78 192 84 204 Q88 192 88 176 Z M112 176 Q112 192 116 204 Q122 192 122 176 Z" fill="#ffe066"/>`);
    P.push(`<path d="M70 160 L94 160 L90 180 L74 180 Z M106 160 L130 160 L126 180 L110 180 Z" fill="${g(D)}" ${st}/>`);
  } else {
    for (const x of [72, 106]) P.push(`<rect x="${x}" y="164" width="22" height="30" rx="6" fill="${g(D)}" ${st}/><circle cx="${x + 11}" cy="178" r="6" fill="${A}" stroke="${O}" stroke-width="3"/><rect x="${x - 8}" y="192" width="38" height="15" rx="7" fill="${g(B)}" ${st}/>`);
  }

  // Arka kol: kıskaç el
  P.push(`<path d="M68 128 Q50 142 48 164" fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M68 128 Q50 142 48 164" fill="none" stroke="${D}" stroke-width="11" stroke-linecap="round"/>`);
  P.push(`<circle cx="48" cy="166" r="11" fill="${g(B)}" ${st}/><path d="M42 172 Q34 186 44 192 M54 172 Q62 186 52 192" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M42 172 Q34 186 44 192 M54 172 Q62 186 52 192" fill="none" stroke="${shade(B, 0.25)}" stroke-width="4" stroke-linecap="round"/>`);

  // Gövde
  P.push(`<rect x="60" y="112" width="80" height="58" rx="18" fill="${g(B)}" ${st}/>`);
  P.push(`<rect x="76" y="122" width="48" height="34" rx="9" fill="${SC}" stroke="${O}" stroke-width="4"/>`);
  if (a.chest) P.push(emblemSVG(a.chest, 100, 139, 0.95));
  else P.push(`<circle cx="100" cy="139" r="11" fill="${A}" stroke="${O}" stroke-width="3"/><circle cx="96" cy="135" r="3.5" fill="#fff" opacity=".8"/>` + [0, 1, 2].map(i => `<rect x="${80 + i * 0}" y="${127 + i * 8}" width="6" height="4" rx="2" fill="${A}" opacity=".7"/>`).join(''));
  P.push([[66, 118], [134, 118], [66, 164], [134, 164]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${O}"/>`).join(''));
  // Omuzluklar
  P.push(`<circle cx="62" cy="122" r="15" fill="${g(A)}" ${st}/><circle cx="138" cy="122" r="15" fill="${g(A)}" ${st}/>`);
  // Boyun
  P.push(`<rect x="88" y="104" width="24" height="12" rx="4" fill="${g(D)}" stroke="${O}" stroke-width="4"/>`);

  P.push('<g class="ha-head" style="transform-origin:100px 108px">');
  // Anten (kafanın arkasında başlar)
  const topY = { box: HY - 40, round: HY - 44, dome: HY - 52, tv: HY - 36, pilot: HY - 46 }[a.head || 'box'] || HY - 40;
  if (a.ant === 'ball') P.push(`<line x1="${HX}" y1="${topY}" x2="${HX}" y2="${topY - 24}" stroke="${O}" stroke-width="5"/><circle cx="${HX}" cy="${topY - 28}" r="8" fill="${g(A)}" ${st}/>`);
  if (a.ant === 'double') P.push(`<path d="M${HX - 20} ${topY + 4} L${HX - 34} ${topY - 22} M${HX + 20} ${topY + 4} L${HX + 34} ${topY - 22}" stroke="${O}" stroke-width="5"/><circle cx="${HX - 35}" cy="${topY - 26}" r="7" fill="${g(A)}" ${st}/><circle cx="${HX + 35}" cy="${topY - 26}" r="7" fill="${g(A)}" ${st}/>`);
  if (a.ant === 'dish') P.push(`<line x1="${HX + 14}" y1="${topY + 2}" x2="${HX + 22}" y2="${topY - 16}" stroke="${O}" stroke-width="5"/><path d="M${HX + 6} ${topY - 30} Q${HX + 30} ${topY - 6} ${HX + 44} ${topY - 22} Z" fill="${g('#dee2e6')}" ${st}/>`);

  // Kafa
  const H = a.head || 'box';
  if (H === 'pilot') {
    // Cam kokpit ve içinde çocuk pilot
    P.push(`<rect x="${HX - 40}" y="${HY + 22}" width="80" height="16" rx="8" fill="${g(B)}" ${st}/>`);
    P.push(`<circle cx="${HX}" cy="${HY - 2}" r="46" fill="rgba(165,216,255,.35)"/>`);
    const sk = a.skin || '#f5c9a0', hr = a.hair || '#5b3a1e';
    P.push(`<circle cx="${HX}" cy="${HY + 4}" r="30" fill="${g(sk)}" stroke="${O}" stroke-width="4"/>`);
    P.push(`<path d="M${HX - 30} ${HY + 2} Q${HX - 30} ${HY - 30} ${HX} ${HY - 30} Q${HX + 30} ${HY - 30} ${HX + 30} ${HY + 2} Q${HX + 16} ${HY - 14} ${HX} ${HY - 12} Q${HX - 16} ${HY - 14} ${HX - 30} ${HY + 2} Z" fill="${g(hr)}" stroke="${O}" stroke-width="4"/>`);
    P.push([-1, 1].map(sx => `<ellipse cx="${HX + sx * 11}" cy="${HY + 4}" rx="6" ry="7" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="${HX + sx * 11 + sx}" cy="${HY + 5}" r="3.5" fill="${O}"/><path d="M${HX + sx * 18} ${HY - 7} L${HX + sx * 5} ${HY - 3}" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`).join(''));
    P.push(`<path d="M${HX - 9} ${HY + 16} Q${HX} ${HY + 25} ${HX + 9} ${HY + 16} Z" fill="#8c1d2c" stroke="${O}" stroke-width="3"/>`);
    P.push(`<rect x="${HX - 24}" y="${HY - 18}" width="48" height="9" rx="4" fill="${g(A)}" stroke="${O}" stroke-width="3"/>`); // pilot bandı
    P.push(`<circle cx="${HX}" cy="${HY - 2}" r="46" fill="none" stroke="${O}" stroke-width="5"/><path d="M${HX - 32} ${HY - 26} Q${HX - 20} ${HY - 42} ${HX - 2} ${HY - 44}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`);
  } else {
    const shape = {
      box: `<rect x="${HX - 46}" y="${HY - 40}" width="92" height="80" rx="16" fill="${g(B)}" ${st}/>`,
      round: `<circle cx="${HX}" cy="${HY}" r="44" fill="${g(B)}" ${st}/>`,
      dome: `<path d="M${HX - 48} ${HY + 34} L${HX - 48} ${HY - 4} A48 48 0 0 1 ${HX + 48} ${HY - 4} L${HX + 48} ${HY + 34} Q${HX} ${HY + 42} ${HX - 48} ${HY + 34} Z" fill="${g(B)}" ${st}/>`,
      tv: `<rect x="${HX - 52}" y="${HY - 36}" width="104" height="76" rx="14" fill="${g(B)}" ${st}/><rect x="${HX - 42}" y="${HY - 27}" width="84" height="54" rx="10" fill="${SC}" stroke="${O}" stroke-width="4"/>`
    }[H] || '';
    P.push(shape);
    // Yan cıvatalar / kulaklar
    if (H !== 'round') P.push(`<rect x="${HX - 58}" y="${HY - 10}" width="12" height="24" rx="4" fill="${g(A)}" ${st}/><rect x="${HX + 46}" y="${HY - 10}" width="12" height="24" rx="4" fill="${g(A)}" ${st}/>`);
    else P.push(`<circle cx="${HX - 44}" cy="${HY}" r="9" fill="${g(A)}" ${st}/><circle cx="${HX + 44}" cy="${HY}" r="9" fill="${g(A)}" ${st}/>`);
    const E = a.eyes || 'dual', ey = HY - 6;
    if (E === 'screen') {
      if (H !== 'tv') P.push(`<rect x="${HX - 36}" y="${ey - 18}" width="72" height="44" rx="10" fill="${SC}" stroke="${O}" stroke-width="4"/>`);
      P.push(`<rect x="${HX - 24}" y="${ey - 8}" width="12" height="14" rx="3" fill="${A}"/><rect x="${HX + 12}" y="${ey - 8}" width="12" height="14" rx="3" fill="${A}"/><path d="M${HX - 16} ${ey + 14} Q${HX} ${ey + 24} ${HX + 16} ${ey + 14}" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round"/>`);
    } else if (E === 'mono') {
      P.push(`<circle cx="${HX}" cy="${ey}" r="19" fill="${SC}" stroke="${O}" stroke-width="4"/><circle cx="${HX}" cy="${ey}" r="11" fill="${A}"/><circle cx="${HX - 4}" cy="${ey - 4}" r="4" fill="#fff"/>`);
    } else if (E === 'visor') {
      P.push(`<rect x="${HX - 40}" y="${ey - 13}" width="80" height="26" rx="13" fill="${SC}" stroke="${O}" stroke-width="4"/><rect x="${HX - 32}" y="${ey - 6}" width="64" height="10" rx="5" fill="${A}"/><rect x="${HX - 26}" y="${ey - 4}" width="16" height="4" rx="2" fill="#fff" opacity=".8"/>`);
    } else {
      P.push([-1, 1].map(sx => `<circle cx="${HX + sx * 20}" cy="${ey}" r="13" fill="${SC}" stroke="${O}" stroke-width="4"/><circle cx="${HX + sx * 20}" cy="${ey}" r="7" fill="${A}"/><circle cx="${HX + sx * 20 - 3}" cy="${ey - 3}" r="2.5" fill="#fff"/>`).join(''));
      P.push([-1, 1].map(sx => `<path d="M${HX + sx * 32} ${ey - 22} L${HX + sx * 10} ${ey - 16}" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`).join(''));
    }
    if (E !== 'screen' && H !== 'tv') P.push(`<rect x="${HX - 20}" y="${HY + 18}" width="40" height="12" rx="4" fill="${SC}" stroke="${O}" stroke-width="3"/>` + [0, 1, 2, 3].map(i => `<line x1="${HX - 12 + i * 8}" y1="${HY + 18}" x2="${HX - 12 + i * 8}" y2="${HY + 30}" stroke="${A}" stroke-width="2.5"/>`).join(''));
  }
  if (a.crown) P.push(`<path d="M${HX - 28} ${topY + 6} L${HX - 32} ${topY - 22} L${HX - 14} ${topY - 8} L${HX} ${topY - 30} L${HX + 14} ${topY - 8} L${HX + 32} ${topY - 22} L${HX + 28} ${topY + 6} Z" fill="${g('#ffd43b')}" ${st}/>`);

  P.push('</g>');   // ha-head

  // Ön kol ve silah
  const W = {
    claw: `<circle cx="160" cy="156" r="12" fill="${g(B)}" ${st}/><path d="M154 164 Q146 180 156 186 M166 164 Q174 180 164 186" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M154 164 Q146 180 156 186 M166 164 Q174 180 164 186" fill="none" stroke="${shade(B, 0.25)}" stroke-width="4" stroke-linecap="round"/>`,
    cannon: `<rect x="142" y="136" width="56" height="26" rx="10" fill="${g('#495057')}" ${st}/><rect x="190" y="132" width="14" height="34" rx="5" fill="${g(D)}" ${st}/><circle cx="204" cy="149" r="8" fill="${A}" opacity=".9"/><rect x="150" y="141" width="32" height="5" rx="2" fill="${A}"/>`,
    drill: `<rect x="142" y="138" width="22" height="24" rx="6" fill="${g(D)}" ${st}/><path d="M162 136 L204 150 L162 164 Z" fill="${g('#ced4da')}" ${st}/><path d="M172 140 L176 160 M184 144 L188 156 M194 147 L196 153" stroke="${O}" stroke-width="3"/>`,
    saw: `<rect x="142" y="140" width="22" height="20" rx="6" fill="${g(D)}" ${st}/><path d="${Array.from({ length: 16 }, (_, i) => { const t = i / 16 * Math.PI * 2, r = i % 2 ? 22 : 28; return (i ? 'L' : 'M') + (182 + Math.cos(t) * r).toFixed(1) + ' ' + (150 + Math.sin(t) * r).toFixed(1); }).join(' ')} Z" fill="${g('#dee2e6')}" ${st}/><circle cx="182" cy="150" r="7" fill="${A}" stroke="${O}" stroke-width="3"/>`,
    hammer: `<rect x="152" y="96" width="12" height="70" rx="4" fill="${g(D)}" ${st}/><rect x="124" y="62" width="68" height="40" rx="9" fill="${g('#868e96')}" ${st}/><rect x="124" y="76" width="68" height="8" fill="${A}"/>`,
    magnet: `<path d="M146 128 L146 152 Q146 178 172 178 Q198 178 198 152 L198 128 L182 128 L182 152 Q182 162 172 162 Q162 162 162 152 L162 128 Z" fill="${g('#e03131')}" ${st}/><rect x="146" y="120" width="16" height="12" fill="${g('#dee2e6')}" ${st}/><rect x="182" y="120" width="16" height="12" fill="${g('#dee2e6')}" ${st}/><path d="M206 116 q6 6 0 12 M212 110 q10 12 0 24" fill="none" stroke="${A}" stroke-width="3" stroke-linecap="round"/>`,
    rocket: `<circle cx="160" cy="156" r="12" fill="${g(B)}" ${st}/><g transform="rotate(-28 170 100)"><rect x="140" y="88" width="60" height="22" rx="10" fill="${g('#495057')}" ${st}/><path d="M200 88 L214 99 L200 110 Z" fill="${g('#e03131')}" ${st}/><rect x="146" y="93" width="30" height="5" rx="2" fill="${A}"/></g>`
  };
  const arm = a.arm || 'claw';
  P.push('<g class="ha-arm" style="transform-origin:132px 128px">');
  P.push(`<path d="M132 128 Q150 136 158 154" fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M132 128 Q150 136 158 154" fill="none" stroke="${D}" stroke-width="11" stroke-linecap="round"/>`);
  P.push(W[arm] || W.claw);
  P.push('</g></g>');   // ha-arm, ha-body

  const defs = Object.entries(gr).map(([k, c]) =>
    `<linearGradient id="${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${shade(c, 0.32)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.3)}"/></linearGradient>`).join('');
  const vb = crop ? '22 -4 156 156' : '0 -40 214 262';
  return `<svg class="hero-art" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${P.join('')}</svg>`;
}

/* ---------- Arena Kahramanları: hazır SVG çizimleri (js/arena.js) ----------
   Her çizimin sınırları tarayıcıda bir kez ölçülür; kart için tüm boy, rozet için baş ve omuzlar kadrajlanır. */
const arenaBox = {};
// src: 'anim' → js/arena-anim.js (svg/brawl), yoksa js/arena.js
const arenaSrc = a => (a.src === 'anim' ? ANIM_ART : ARENA_ART)[a.id] || '';
function arenaBounds(id, art) {
  if (arenaBox[id]) return arenaBox[id];
  let b = { x: -110, y: -170, width: 220, height: 320 };
  try {
    const ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg');
    sv.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden');
    sv.innerHTML = `<g>${art}</g>`;
    document.body.appendChild(sv);
    const r = sv.firstChild.getBBox();
    if (r.width > 0) b = { x: r.x, y: r.y, width: r.width, height: r.height };
    sv.remove();
  } catch (e) { /* ölçülemezse varsayılan kadraj */ }
  return (arenaBox[id] = b);
}
function arenaSVG(a, crop = false) {
  const art = arenaSrc(a), b = arenaBounds((a.src || '') + a.id, art), P = 7, cx = b.x + b.width / 2;
  const top = b.y - P, bottom = b.y + b.height + P;
  let vb;
  if (crop) {
    const S = b.height * (a.cz || 0.6);   // rozet: üst kısım (varsayılan %60), kare kadraj
    vb = [cx - S / 2, top, S, S];
  } else {
    // Kart: diğer kahramanlarla aynı en-boy oranı (210 × 262), ayaklar altta gölgenin üstünde
    const H = Math.max(bottom - top + 26, (b.width + 2 * P) * 262 / 210), W = H * 210 / 262;
    vb = [cx - W / 2, bottom + 20 - H, W, H];
  }
  const shadow = `<ellipse cx="${cx}" cy="${b.y + b.height + 6}" rx="${b.width * 0.42}" ry="11" fill="rgba(0,0,0,.25)"/>`;
  return `<svg class="hero-art" viewBox="${vb.map(v => v.toFixed(1)).join(' ')}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${shadow}<g class="ha-body" style="transform-origin:${cx.toFixed(1)}px ${(b.y + b.height).toFixed(1)}px">${art}</g></svg>`;
}
