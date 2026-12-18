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
  '🦄': { skin: '#f8d7c0', hair: 'rainbow', top: 'unicorn', outfit: '#b06ae8', outfit2: '#ffffff', prop: 'starshield' }
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.min(255, Math.round(c + (amt > 0 ? (255 - c) * amt : c * amt))));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
}

let heroArtSeq = 0;
function heroSVG(h, crop = false) {
  const a = HERO_ART[h.e] || HERO_ART['🤺'];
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

  // Pelerin
  if (a.cape) P(`<path d="M66 128 Q40 180 52 208 L148 208 Q160 180 134 128 Z" fill="${g(a.cape)}" ${st}/>`);

  // Bacaklar ve ayakkabılar
  P(`<rect x="74" y="168" width="22" height="34" rx="8" fill="${g(shade(a.outfit, -0.35))}" ${st}/>`);
  P(`<rect x="104" y="168" width="22" height="34" rx="8" fill="${g(shade(a.outfit, -0.35))}" ${st}/>`);
  P(`<ellipse cx="83" cy="204" rx="16" ry="9" fill="${g('#3a2d4f')}" ${st}/><ellipse cx="117" cy="204" rx="16" ry="9" fill="${g('#3a2d4f')}" ${st}/>`);

  // Arka kol (sol)
  P(`<path d="M70 132 Q52 146 50 166" fill="none" stroke="${O}" stroke-width="19" stroke-linecap="round"/><path d="M70 132 Q52 146 50 166" fill="none" stroke="${a.outfit}" stroke-width="10" stroke-linecap="round"/>`);
  P(`<circle cx="50" cy="168" r="10" fill="${sk}" ${st}/>`);

  // Gövde
  P(`<path d="M64 132 Q66 120 100 118 Q134 120 136 132 L132 176 Q100 184 68 176 Z" fill="${out}" ${st}/>`);
  P(`<path d="M68 160 Q100 168 132 160 L131 170 Q100 178 69 170 Z" fill="${out2}" ${st}/>`);
  P(`<circle cx="100" cy="166" r="6" fill="${g('#ffd23f')}" stroke="${O}" stroke-width="3"/>`);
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
  if (backTop[a.top]) P(backTop[a.top]);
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
    if (a.top === 'mask' || a.top === 'maskLong') P(`<path d="M${HX - HR + 2} ${HY - 4} Q${HX - 50} ${HY - 62} ${HX} ${HY - HR - 6} Q${HX + 52} ${HY - 62} ${HX + HR - 2} ${HY - 4} Q${HX + 30} ${HY - 34} ${HX + 4} ${HY - 26} L${HX + 14} ${HY - 44} Q${HX - 10} ${HY - 30} ${HX - 30} ${HY - 34} Z" fill="${g(a.hair)}" ${st}/>`);
    if (a.top === 'leaf' || a.top === 'unicorn') P(`<path d="M${HX - HR + 2} ${HY - 2} Q${HX - 46} ${HY - 64} ${HX} ${HY - HR - 4} Q${HX + 46} ${HY - 64} ${HX + HR - 2} ${HY - 2} Q${HX + 20} ${HY - 40} ${HX - 6} ${HY - 30} Q${HX - 30} ${HY - 38} ${HX - HR + 2} ${HY - 2} Z" fill="${a.top === 'unicorn' ? `url(#${id}rb)` : g(a.hair)}" ${st}/>`);
    if (a.top === 'hood' || a.top === 'shark' || a.top === 'dino' || a.top === 'dragon') P(`<path d="M${HX - 44} ${HY - 18} Q${HX} ${HY - 50} ${HX + 44} ${HY - 18} Q${HX + 20} ${HY - 30} ${HX} ${HY - 26} Q${HX - 20} ${HY - 30} ${HX - 44} ${HY - 18} Z" fill="${g(a.hair || '#e2b13c')}" ${st}/>`);

    // Gözler
    const eyeY = HY - 2;
    if (a.top === 'ninja') {
      P(`<circle cx="${HX}" cy="${HY}" r="${HR}" fill="${g(a.outfit)}" ${st}/><rect x="${HX - 46}" y="${eyeY - 18}" width="92" height="34" rx="16" fill="${sk}" ${st}/>`);
      P(`<path d="M${HX + 50} ${HY - 30} L${HX + 78} ${HY - 46} L${HX + 70} ${HY - 22} Z" fill="${g(a.outfit2)}" ${st}/><rect x="${HX - 52}" y="${HY - 36}" width="104" height="12" rx="6" fill="${g(a.outfit2)}" ${st}/>`);
    }
    if (a.top === 'eagle') {
      P(`<path d="M${HX - 50} ${HY - 24} Q${HX} ${HY - 74} ${HX + 50} ${HY - 24} Q${HX + 30} ${HY - 40} ${HX} ${HY - 36} Q${HX - 30} ${HY - 40} ${HX - 50} ${HY - 24} Z" fill="${g('#ffffff')}" ${st}/>`);
    }
    for (const sx of [-1, 1]) {
      const ex = HX + sx * 21;
      P(`<ellipse cx="${ex}" cy="${eyeY}" rx="12" ry="14" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="${ex + sx * 2}" cy="${eyeY + 2}" r="7" fill="${a.top === 'robot' ? '#3ee6ff' : '#1b1530'}"/><circle cx="${ex + sx * 2 - 2}" cy="${eyeY - 2}" r="2.6" fill="#fff"/>`);
      // Kararlı kaşlar
      P(`<path d="M${ex - sx * 14} ${eyeY - 22} L${ex + sx * 10} ${eyeY - 15}" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`);
    }
    if (a.top === 'mask' || a.top === 'maskLong') P(`<path d="M${HX - 46} ${eyeY - 4} Q${HX - 40} ${eyeY - 20} ${HX - 8} ${eyeY - 12} L${HX} ${eyeY - 6} L${HX + 8} ${eyeY - 12} Q${HX + 40} ${eyeY - 20} ${HX + 46} ${eyeY - 4} Q${HX + 40} ${eyeY + 18} ${HX + 6} ${eyeY + 10} L${HX} ${eyeY + 6} L${HX - 6} ${eyeY + 10} Q${HX - 40} ${eyeY + 18} ${HX - 46} ${eyeY - 4} Z" fill="${g(a.mask)}" ${st}/>` +
      [-1, 1].map(sx => `<ellipse cx="${HX + sx * 21}" cy="${eyeY}" rx="10" ry="11" fill="#fff"/><circle cx="${HX + sx * 23}" cy="${eyeY + 2}" r="6" fill="#1b1530"/><circle cx="${HX + sx * 23 - 2}" cy="${eyeY - 1}" r="2.4" fill="#fff"/>`).join(''));
    if (a.top === 'eagle') P(`<path d="M${HX - 14} ${HY + 12} L${HX + 14} ${HY + 12} L${HX} ${HY + 40} Z" fill="${g('#ffcf33')}" ${st}/>` +
      `<rect x="${HX - 44}" y="${HY - 46}" width="88" height="20" rx="10" fill="${g('#8a5a2b')}" ${st}/><circle cx="${HX - 18}" cy="${HY - 36}" r="10" fill="#7fd3ff" stroke="${O}" stroke-width="4"/><circle cx="${HX + 18}" cy="${HY - 36}" r="10" fill="#7fd3ff" stroke="${O}" stroke-width="4"/>`);

    // Burun ve ağız
    if (a.animal === 'lion' || a.animal === 'wolf') P(`<path d="M${HX - 9} ${HY + 14} L${HX + 9} ${HY + 14} L${HX} ${HY + 24} Z" fill="${O}"/>`);
    if (!['ninja', 'wizard', 'eagle'].includes(a.top)) {
      const my = HY + (a.animal ? 30 : 24);
      P(`<path d="M${HX - 16} ${my} Q${HX} ${my + 18} ${HX + 16} ${my} Z" fill="#8c1d2c" stroke="${O}" stroke-width="4"/><path d="M${HX - 12} ${my + 1} L${HX + 12} ${my + 1} L${HX + 10} ${my + 6} L${HX - 10} ${my + 6} Z" fill="#fff"/>`);
    }
    if (!a.animal && a.top !== 'ninja') P(`<circle cx="${HX - 34}" cy="${HY + 18}" r="8" fill="#ff7b9c" opacity=".35"/><circle cx="${HX + 34}" cy="${HY + 18}" r="8" fill="#ff7b9c" opacity=".35"/>`);

    // Ön başlıklar
    if (a.top === 'helmet') {
      P(`<path d="M${HX - HR - 2} ${HY - 4} Q${HX - HR} ${HY - HR - 8} ${HX} ${HY - HR - 10} Q${HX + HR} ${HY - HR - 8} ${HX + HR + 2} ${HY - 4} L${HX + HR - 6} ${HY - 18} Q${HX} ${HY - 30} ${HX - HR + 6} ${HY - 18} Z" fill="${g(a.outfit2)}" ${st}/>`);
      P(`<rect x="${HX - 6}" y="${HY - HR - 8}" width="12" height="40" rx="4" fill="${g(shade(a.outfit2, -0.2))}" stroke="${O}" stroke-width="4"/>`);
      P(`<path d="M${HX} ${HY - HR - 8} Q${HX + 30} ${HY - HR - 40} ${HX + 56} ${HY - HR - 24} Q${HX + 30} ${HY - HR - 22} ${HX + 10} ${HY - HR + 2} Z" fill="${g(a.plume)}" ${st}/>`);
    }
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
    club: `<path d="M148 160 L150 110 Q140 70 160 56 Q184 64 172 110 L162 160 Z" fill="${g('#a0662b')}" ${st}/><circle cx="160" cy="74" r="4" fill="${O}"/><circle cx="168" cy="96" r="3" fill="${O}"/>`
  }[a.prop] || '';
  P(prop);
  P(`<path d="M130 132 Q148 140 156 156" fill="none" stroke="${O}" stroke-width="19" stroke-linecap="round"/><path d="M130 132 Q148 140 156 156" fill="none" stroke="${a.outfit}" stroke-width="10" stroke-linecap="round"/>`);
  P(`<circle cx="156" cy="156" r="11" fill="${sk}" ${st}/>`);

  const defs = Object.entries(grads).map(([k, c]) =>
    `<linearGradient id="${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${shade(c, 0.28)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/></linearGradient>`).join('') +
    `<linearGradient id="${id}rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5e7e"/><stop offset=".25" stop-color="#ffb347"/><stop offset=".5" stop-color="#ffe14d"/><stop offset=".75" stop-color="#5ee7a0"/><stop offset="1" stop-color="#7a8cff"/></linearGradient>`;
  const vb = crop ? '22 -10 156 156' : '0 -40 210 262';
  return `<svg class="hero-art" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${parts.join('')}</svg>`;
}
