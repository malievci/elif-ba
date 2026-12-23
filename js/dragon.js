/* =========================================================
   Elif – Boğaz'da Ejderha Uçuşu (3D oyun, Three.js)
   Sesli verilen harfin halkasından geç! Doğru halka çok puan,
   diğer halkalar az puan. Harfler alfabe sırasıyla ilerler.
   ========================================================= */
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { Water } from 'three/addons/objects/Water.js';

const TAU = Math.PI * 2;
const P = 6000;               // Dünya periyodu (dünya bu uzunlukta tekrar eder)
const K = TAU / P;
const SPEED = 52, BOOST = 92; // İleri hız
const SET_GAP = 320;          // Halka setleri arası mesafe
const RING_R = 16;             // Halka yarıçapı
const PTS_TARGET = 10, PTS_OTHER = -5; // yanlış halka puan götürür
const IS_MOBILE = matchMedia('(pointer: coarse)').matches;
const NO_RENDER = /[?&]dgnorender/.test(location.search); // yalnızca otomatik test için

/* Ejderha ahırı – st: hız, çeviklik, ateş, zırh (çarpma hakkı), mıknatıs (halka yakalama) */
export const DRAGONS = [
  { id: 'ember', n: 'Kızıl Alev', p: 0, d: 'Dengeli ve cesur.', col: { back: '#7a0c1c', side: '#c0392b', belly: '#f0b44a', mem: '#6d1022', horn: '#efe2c4' }, st: { spd: 5, agi: 5, fire: 5, shield: 0, mag: 0 } },
  { id: 'frost', n: 'Buz Kanat', p: 60, d: 'Çok çevik: keskin dönüşler. 1 zırh.', col: { back: '#0b3d91', side: '#4dabf7', belly: '#e7f5ff', mem: '#1c7ed6', horn: '#ffffff' }, st: { spd: 5, agi: 9, fire: 4, shield: 1, mag: 0 } },
  { id: 'jade', n: 'Zümrüt Pençe', p: 90, d: 'Mıknatıslı: halkaları kolay yakalar.', col: { back: '#0b5d1e', side: '#2f9e44', belly: '#d8f5a2', mem: '#2b8a3e', horn: '#fff3bf' }, st: { spd: 6, agi: 6, fire: 5, shield: 0, mag: 3 } },
  { id: 'storm', n: 'Fırtına', p: 130, d: 'En hızlı ejderha. Ateşi de çabuk.', col: { back: '#3b1d8f', side: '#7048e8', belly: '#ffe066', mem: '#5f3dc4', horn: '#ffe066' }, st: { spd: 10, agi: 6, fire: 7, shield: 0, mag: 0 } },
  { id: 'stone', n: 'Kaya Zırh', p: 150, d: 'Zırhlı: 3 çarpmaya dayanır.', col: { back: '#343a40', side: '#868e96', belly: '#e9ecef', mem: '#495057', horn: '#ffd43b' }, st: { spd: 4, agi: 4, fire: 6, shield: 3, mag: 1 } },
  { id: 'gold', n: 'Altın Güneş', p: 250, d: 'Efsanevi: hızlı, çevik, zırhlı.', col: { back: '#b35c00', side: '#fab005', belly: '#fff3bf', mem: '#e67700', horn: '#ffffff' }, st: { spd: 8, agi: 8, fire: 9, shield: 2, mag: 2 } }
];
/* Yardımcı yavru ejderhalar – en çok MINI_MAX tanesi seçilir, ana ejderhanın yanında uçar */
const MINI_MAX = 2;
export const MINIS = [
  { id: 'spark', n: 'Kıvılcım', i: '🔥', p: 0, d: 'Doğru halkada +3 puan. Düelloda rakibe ateş eder.', col: { back: '#d9480f', side: '#ff922b', belly: '#fff3bf', mem: '#ffd43b' } },
  { id: 'cloud', n: 'Pamuk', i: '🪶', p: 0, d: 'Martıları kovalar, sana çarpamazlar.', col: { back: '#74c0fc', side: '#d0ebff', belly: '#ffffff', mem: '#a5d8ff' } },
  { id: 'light', n: 'Işıltı', i: '💡', p: 60, d: 'İlk kaçırmada doğru halkayı parlatır.', col: { back: '#c2255c', side: '#f783ac', belly: '#fff0f6', mem: '#ffdeeb' } },
  { id: 'guard', n: 'Tosbik', i: '🛡️', p: 80, d: 'Uçuşa 1 zırh fazla ile başlarsın.', col: { back: '#364fc7', side: '#748ffc', belly: '#dbe4ff', mem: '#4c6ef5' } },
  { id: 'heal', n: 'Filiz', i: '💚', p: 110, d: 'Her 5 doğru halkada 1 can yeniler.', col: { back: '#2b8a3e', side: '#69db7c', belly: '#f4fce3', mem: '#c0eb75' } },
  { id: 'coin', n: 'Zerrin', i: '🪙', p: 150, d: 'Uçuş sonunda dörtte bir fazla altın.', col: { back: '#e67700', side: '#ffd43b', belly: '#fff9db', mem: '#fab005' } }
];
const miniById = id => MINIS.find(m => m.id === id);
const miniSVG = c => `<svg class="dg-mini" viewBox="0 0 100 80" aria-hidden="true"><g stroke="#1b1530" stroke-width="3" stroke-linejoin="round">
  <path d="M34 42 L4 18 L10 36 L2 46 L16 50 L20 60 L38 54 Z M66 42 L96 18 L90 36 L98 46 L84 50 L80 60 L62 54 Z" fill="${c.mem}"/>
  <ellipse cx="50" cy="58" rx="19" ry="18" fill="${c.side}"/><ellipse cx="50" cy="62" rx="11" ry="12" fill="${c.belly}" stroke="none"/>
  <path d="M33 16 L29 3 L42 11 Z M67 16 L71 3 L58 11 Z" fill="${c.back}"/><ellipse cx="50" cy="29" rx="25" ry="21" fill="${c.side}"/>
  <circle cx="40" cy="27" r="7" fill="#fff"/><circle cx="60" cy="27" r="7" fill="#fff"/></g>
  <circle cx="41" cy="28" r="3.8" fill="#1b1530"/><circle cx="59" cy="28" r="3.8" fill="#1b1530"/>
  <path d="M43 40 Q50 46 57 40" fill="none" stroke="#1b1530" stroke-width="3" stroke-linecap="round"/></svg>`;
const dragonById = id => DRAGONS.find(d => d.id === id) || DRAGONS[0];

const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wrap = z => ((z % P) + P) % P - P; // [-P, 0)

/* Avrupa (sol, side=-1) ve Asya (sağ, side=+1) kıyı çizgileri – periyodik */
function shoreX(side, z) {
  return side < 0
    ? 430 + 115 * Math.sin(K * z * 2 + 1.3) + 55 * Math.sin(K * z * 5 + 0.4) + 22 * Math.sin(K * z * 11)
    : 440 + 100 * Math.sin(K * z * 3 + 2.1) + 50 * Math.sin(K * z * 7 + 1.0) + 20 * Math.sin(K * z * 13 + 2);
}
function hillY(side, u, z) {
  const ridge = 95 + 50 * Math.sin(K * z * 3 + side * 1.7) + 30 * Math.sin(K * z * 8 + side) + 45 * Math.sin(u * 0.0035 + K * z * 2);
  const detail = 9 * Math.sin(u * 0.021 + K * z * 37) + 6 * Math.sin(u * 0.05 + K * z * 61 + side);
  const rise = smooth(0, 520, u);
  return -5 + (ridge + 8) * rise + detail * rise;
}
const groundAt = (side, x, z) => hillY(side, side * x - shoreX(side, z), z);

/* ---------------- Dokular (kodla üretilir) ---------------- */
function waterNormals() {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
  const ctx = c.getContext('2d'), img = ctx.createImageData(n, n), h = new Float32Array(n * n);
  const waves = Array.from({ length: 14 }, () => ({ fx: (Math.random() * 9 | 0) + 1, fy: (Math.random() * 9 | 0) - 4, a: rnd(0.3, 1), p: rnd(0, TAU) }));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0;
    for (const w of waves) v += w.a * Math.sin(TAU * (w.fx * x + w.fy * y) / n + w.p);
    h[y * n + x] = v;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = h[y * n + (x + 1) % n] - h[y * n + (x - 1 + n) % n];
    const dy = h[((y + 1) % n) * n + x] - h[((y - 1 + n) % n) * n + x];
    const nx = -dx * 0.35, ny = -dy * 0.35, nz = 1, l = Math.hypot(nx, ny, nz), i = (y * n + x) * 4;
    img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function scaleTexture() {
  const n = 256, s = 32, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'); x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, n, n);
  for (let row = -1; row <= n / (s / 2) + 1; row++) for (let col = -1; col <= n / s + 1; col++) {
    const cx = col * s + (row % 2 ? s / 2 : 0), cy = row * s / 2;
    const g = x.createRadialGradient(cx, cy - s * 0.15, 1, cx, cy, s * 0.62);
    g.addColorStop(0, '#f0f0f0'); g.addColorStop(0.7, '#9a9a9a'); g.addColorStop(1, '#2a2a2a');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, s * 0.56, 0, Math.PI); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3);
  return t;
}

function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner); g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.6)')); g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const letterTexCache = {};
function letterTexture(ch) {
  if (letterTexCache[ch]) return letterTexCache[ch];
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(n / 2, n / 2, 10, n / 2, n / 2, n / 2);
  g.addColorStop(0, 'rgba(60,30,120,0.7)'); g.addColorStop(1, 'rgba(60,30,120,0.35)');
  x.fillStyle = g; x.beginPath(); x.arc(n / 2, n / 2, n / 2, 0, TAU); x.fill();
  x.font = '700 150px "Noto Naskh Arabic", "Amiri", "Geeza Pro", serif';
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const m = x.measureText(ch);
  const asc = m.actualBoundingBoxAscent || 100, desc = m.actualBoundingBoxDescent || 30;
  const y = n / 2 + (asc - desc) / 2;
  x.lineJoin = 'round'; x.lineWidth = 14; x.strokeStyle = '#3b1d6e'; x.strokeText(ch, n / 2, y);
  x.fillStyle = '#ffffff'; x.fillText(ch, n / 2, y);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (letterTexCache[ch] = t);
}

/* ---------------- Ejderha (prosedürel model) ---------------- */
function buildDragon(envTex, C = DRAGONS[0].col) {
  const dragon = new THREE.Group();
  const scales = scaleTexture();
  const back = new THREE.Color(C.back), side = new THREE.Color(C.side), belly = new THREE.Color(C.belly);

  const skinGeo = new THREE.SphereGeometry(1, 28, 20);
  const col = [], p = skinGeo.attributes.position, tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y < -0.3) tmp.copy(side).lerp(belly, smooth(-0.3, -0.75, y));
    else tmp.copy(side).lerp(back, smooth(-0.1, 0.8, y));
    col.push(tmp.r, tmp.g, tmp.b);
  }
  skinGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.35, bumpMap: scales, bumpScale: 3, envMap: envTex, envMapIntensity: 1.1 });
  const dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(C.back).multiplyScalar(0.35), roughness: 0.35, metalness: 0.5 });
  const horn = new THREE.MeshStandardMaterial({ color: C.horn, roughness: 0.35, metalness: 0.1 });
  const membrane = new THREE.MeshStandardMaterial({ color: C.mem, emissive: new THREE.Color(C.mem).multiplyScalar(0.3), roughness: 0.65, metalness: 0.1, side: THREE.DoubleSide, transparent: true, opacity: 0.94 });

  const blob = (parent, pos, s, mat = skin) => {
    const m = new THREE.Mesh(skinGeo, mat); m.position.set(...pos); m.scale.set(...s); parent.add(m); return m;
  };
  const spike = (parent, pos, h = 0.7, r = 0.22, tilt = 0.5) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), dark); m.position.set(...pos); m.rotation.x = tilt; parent.add(m); return m;
  };

  // Gövde
  const body = new THREE.Group(); dragon.add(body);
  blob(body, [0, 0, 0], [1.75, 1.55, 2.7]);
  blob(body, [0, -0.15, 2.6], [1.5, 1.35, 2.2]);
  [[0, 1.45, -1.2], [0, 1.55, 0], [0, 1.5, 1.2], [0, 1.3, 2.4], [0, 1.15, 3.5]].forEach(q => spike(body, q, 0.9, 0.26));

  // Boyun ve baş
  const neck = new THREE.Group(); neck.position.set(0, 0.3, -2.2); body.add(neck);
  blob(neck, [0, 0.25, -0.5], [1.05, 1.0, 1.45]);
  blob(neck, [0, 0.8, -1.7], [0.88, 0.86, 1.25]);
  blob(neck, [0, 1.3, -2.8], [0.78, 0.78, 1.05]);
  spike(neck, [0, 1.15, -0.6], 0.75); spike(neck, [0, 1.6, -1.8], 0.65); spike(neck, [0, 2.0, -2.8], 0.55);
  const head = new THREE.Group(); head.position.set(0, 1.65, -3.9); neck.add(head);
  blob(head, [0, 0, 0], [0.98, 0.82, 1.25]);
  blob(head, [0, -0.15, -1.2], [0.62, 0.46, 1.05]);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.45, -0.3); head.add(jaw);
  blob(jaw, [0, -0.05, -0.85], [0.55, 0.24, 1.0]);
  for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) {
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 5), horn); t.position.set(sx * (0.38 - i * 0.05), 0.12, -0.6 - i * 0.28); jaw.add(t);
  }
  for (const sx of [-1, 1]) {
    const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.9, 10), horn); h1.position.set(sx * 0.48, 0.65, 0.65); h1.rotation.set(2.05, 0, sx * 0.25); head.add(h1);
    const h2 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.9, 8), horn); h2.position.set(sx * 0.75, 0.25, 0.55); h2.rotation.set(1.9, 0, sx * 0.7); head.add(h2);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshStandardMaterial({ color: '#ffd23f', emissive: '#ffb000', emissiveIntensity: 2.2, roughness: 0.2 }));
    eye.position.set(sx * 0.55, 0.22, -0.55); head.add(eye);
    const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.06), dark); pupil.position.set(sx * 0.7, 0.22, -0.58); head.add(pupil);
    const brow = blob(head, [sx * 0.5, 0.42, -0.45], [0.32, 0.12, 0.45], dark); brow.rotation.z = sx * -0.35;
    const nos = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), dark); nos.position.set(sx * 0.2, 0.12, -2.15); head.add(nos);
  }
  const mouth = new THREE.Object3D(); mouth.position.set(0, -0.3, -2.3); head.add(mouth);

  // Kuyruk (zincir: her parça bir öncekine bağlı)
  const tail = [];
  let parent = body, r = 1.25;
  const tailRoot = new THREE.Group(); tailRoot.position.set(0, -0.05, 4.4); body.add(tailRoot); parent = tailRoot;
  for (let i = 0; i < 11; i++) {
    const seg = new THREE.Group(); seg.position.set(0, 0.02, i ? 1.25 : 0); parent.add(seg);
    blob(seg, [0, 0, 0.6], [r, r * 0.88, 0.95]);
    if (i < 10) spike(seg, [0, r * 0.85, 0.5], 0.55 * r + 0.15, 0.18 * r + 0.05);
    tail.push(seg); parent = seg; r *= 0.86;
  }
  const spade = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.6, 4), dark); spade.scale.set(1, 1, 0.25); spade.rotation.x = Math.PI / 2; spade.position.z = 1.4; parent.add(spade);

  // Arka bacaklar (katlanmış)
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 1.15, -0.9, 2.7); body.add(leg);
    blob(leg, [0, 0, 0], [0.62, 0.85, 1.0]);
    blob(leg, [0, -0.7, 0.75], [0.32, 0.32, 0.8]);
    for (let k = -1; k <= 1; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.4, 6), horn); c.position.set(k * 0.15, -0.85, 1.45); c.rotation.x = Math.PI / 2; leg.add(c); }
    const arm = new THREE.Group(); arm.position.set(sx * 1.1, -1.0, -1.2); body.add(arm);
    blob(arm, [0, 0, 0], [0.4, 0.55, 0.6]); blob(arm, [0, -0.5, -0.3], [0.22, 0.22, 0.55]);
  }

  // Kanatlar
  const wings = [];
  for (const sx of [-1, 1]) {
    const holder = new THREE.Group(); holder.position.set(sx * 1.25, 0.95, -0.6); holder.scale.x = sx; body.add(holder);
    const wing = new THREE.Group(); holder.add(wing);
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const S = V(0, 0, 0), E = V(3.8, 0.6, -0.7), W = V(7.2, 0.9, 0), B = V(0.3, 0, 4.6);
    const tips = [V(14.5, 0.8, -0.2), V(12.6, 0.4, 3.6), V(9.2, 0, 6.2), V(5.2, 0, 6.8)];
    const bone = (a, b, rad) => {
      const d = b.clone().sub(a), len = d.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.6, rad, len, 8), dark);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
      wing.add(m);
    };
    bone(S, E, 0.32); bone(E, W, 0.26); tips.forEach(t => bone(W, t, 0.13));
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 6), horn); claw.position.copy(W).add(V(0.2, 0.35, -0.3)); wing.add(claw);
    const pts = [], tri = (a, b, c) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    tri(S, E, W);
    const edge = [...tips, B];
    for (let i = 0; i < edge.length - 1; i++) {
      const a = edge[i], b = edge[i + 1];
      const m = a.clone().add(b).multiplyScalar(0.5).lerp(W, 0.16); // kıvrımlı zar kenarı
      tri(W, a, m); tri(W, m, b);
    }
    tri(S, W, B);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals();
    wing.add(new THREE.Mesh(g, membrane));
    wings.push(wing);
  }

  // Göz parıltısı
  const glow = new THREE.SpriteMaterial({ map: glowTexture('rgba(255,190,40,1)', 'rgba(255,120,0,0)'), blending: THREE.AdditiveBlending, depthWrite: false });
  for (const sx of [-1, 1]) { const s = new THREE.Sprite(glow); s.scale.set(0.9, 0.9, 1); s.position.set(sx * 0.6, 0.22, -0.6); head.add(s); }

  dragon.userData = { wings, tail, neck, head, jaw, mouth, body };
  return dragon;
}

/* Yavru ejderha: iri başlı, az parçalı (mobilde hafif) model; burnu -z yönünde */
function buildMini(C) {
  const mini = new THREE.Group(), body = new THREE.Group(); mini.add(body);
  const geo = new THREE.SphereGeometry(1, 16, 12), cone = new THREE.ConeGeometry(1, 1, 8);
  const mat = (color, em = 0.18) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: em, roughness: 0.5, metalness: 0.05 });
  const side = mat(C.side), belly = mat(C.belly), back = mat(C.back), white = mat('#ffffff', 0.5), black = mat('#1b1530', 0);
  const mem = mat(C.mem, 0.3); mem.side = THREE.DoubleSide;
  const add = (parent, g, m, pos, s, rx = 0, rz = 0) => {
    const o = new THREE.Mesh(g, m); o.position.set(...pos); o.scale.set(...s); o.rotation.set(rx, 0, rz); parent.add(o); return o;
  };
  add(body, geo, side, [0, 0, 0], [1, 0.95, 1.35]);
  add(body, geo, belly, [0, -0.2, -0.1], [0.82, 0.82, 1.15]);
  [-0.5, 0.2, 0.9].forEach(z => add(body, cone, back, [0, 1.0 - Math.abs(z) * 0.12, z], [0.18, 0.5, 0.18], 0.4));
  const head = new THREE.Group(); head.position.set(0, 0.85, -1.6); body.add(head);
  add(head, geo, side, [0, 0, 0], [1.1, 0.98, 1.05]);
  add(head, geo, belly, [0, -0.25, -0.8], [0.62, 0.42, 0.55]);
  for (const sx of [-1, 1]) {
    add(head, geo, white, [sx * 0.52, 0.25, -0.72], [0.34, 0.38, 0.3]);
    add(head, geo, black, [sx * 0.58, 0.25, -0.96], [0.17, 0.21, 0.12]);
    add(head, cone, back, [sx * 0.55, 1.05, 0.2], [0.2, 0.8, 0.2], 0.5, -sx * 0.3);
    add(body, geo, side, [sx * 0.6, -0.8, 0.5], [0.3, 0.38, 0.42]);
  }
  const mouth = new THREE.Object3D(); mouth.position.set(0, -0.25, -1.5); head.add(mouth);
  const tail = []; let parent = body;
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Group(); seg.position.set(0, 0, i ? 0.65 : 1.1); parent.add(seg);
    const r = 0.58 - i * 0.12; add(seg, geo, side, [0, 0, 0.3], [r, r, 0.55]); tail.push(seg); parent = seg;
  }
  add(parent, cone, back, [0, 0, 1.0], [0.42, 0.8, 0.14], Math.PI / 2);
  const wg = new THREE.BufferGeometry();
  wg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.5, 3.4, 0.5, -0.4, 2.3, 0.1, 0.8, 0, 0, -0.5, 2.3, 0.1, 0.8, 1.2, 0, 1.4, 0, 0, -0.5, 1.2, 0, 1.4, 0, 0, 1], 3));
  wg.computeVertexNormals();
  const wings = [-1, 1].map(sx => {
    const holder = new THREE.Group(); holder.position.set(sx * 0.75, 0.5, 0); holder.scale.x = sx; body.add(holder);
    const w = new THREE.Mesh(wg, mem); holder.add(w); return w;
  });
  mini.userData = { body, head, tail, wings, mouth, cheer: -9 };
  return mini;
}

/* ---------------- İstanbul Boğazı ---------------- */
function buildWorld(scene, renderer) {
  const world = new THREE.Group(); scene.add(world);
  const bridgeCols = []; // Köprü çarpışma bilgisi (dünya z'si [-P, 0))
  const avoid = [];  // Önemli yapıların çevresine bina koyma

  // Malzemeler
  const stone = new THREE.MeshStandardMaterial({ color: '#d8d2c4', roughness: 0.8 });
  const lead = new THREE.MeshStandardMaterial({ color: '#7f8a93', roughness: 0.45, metalness: 0.5 });
  const white = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.6 });
  const darkStone = new THREE.MeshStandardMaterial({ color: '#a39782', roughness: 0.9 });
  const steel = new THREE.MeshStandardMaterial({ color: '#c9ced3', roughness: 0.45, metalness: 0.6 });

  // Arazi (iki yaka)
  const terrain = new THREE.Group(); world.add(terrain);
  const terrMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: false });
  for (const side of [-1, 1]) {
    const NZ = 240, NU = 46, pos = [], col = [], idx = [], c = new THREE.Color();
    for (let i = 0; i <= NZ; i++) {
      const z = -i * P / NZ;
      for (let j = 0; j <= NU; j++) {
        const u = 2600 * Math.pow(j / NU, 1.7) - 20;
        const x = side * (shoreX(side, z) + u), y = hillY(side, u, z);
        pos.push(x, y, z);
        const city = smooth(1100, 300, u), green = 0.5 + 0.5 * Math.sin(K * z * 9 + u * 0.004 + side);
        if (u < 18) c.set('#8f8676');
        else c.set('#5f7a3c').lerp(new THREE.Color('#3f5a2a'), green * 0.6).lerp(new THREE.Color('#b9ab94'), city * 0.75);
        c.offsetHSL(0, 0, (Math.sin(u * 0.05 + z * 0.01) * 0.03));
        col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < NZ; i++) for (let j = 0; j < NU; j++) {
      const a = i * (NU + 1) + j, b = a + NU + 1;
      if (side < 0) idx.push(a, b, a + 1, b, b + 1, a + 1); else idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    terrain.add(new THREE.Mesh(g, terrMat));
  }

  const place = (obj, side, u, z, ry = 0) => {
    const x = side * (shoreX(side, z) + u);
    obj.position.set(x, hillY(side, u, z), z); obj.rotation.y = ry; world.add(obj);
    avoid.push({ x, z, r: 90 });
    return obj;
  };

  // Cami
  function mosque(minarets = 4, s = 1) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(46, 18, 46), stone); base.position.y = 6; g.add(base);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 6, 32), stone); drum.position.y = 18; g.add(drum);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(14, 32, 16, 0, TAU, 0, Math.PI / 2), lead); dome.position.y = 21; g.add(dome);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.6, 5, 8), new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.9, roughness: 0.25 })); fin.position.y = 37; g.add(fin);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const sd = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 12, 0, TAU, 0, Math.PI / 2), lead); sd.position.set(dx * 15, 15, dz * 15); g.add(sd);
    }
    for (const [dx, dz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const sd = new THREE.Mesh(new THREE.SphereGeometry(5, 16, 8, 0, TAU, 0, Math.PI / 2), lead); sd.position.set(dx * 17, 15, dz * 17); g.add(sd);
    }
    const mpos = minarets === 6 ? [[1, 1], [-1, 1], [1, -1], [-1, -1], [1.7, 0], [-1.7, 0]] : minarets === 2 ? [[1, 1], [-1, 1]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (const [dx, dz] of mpos) {
      const m = new THREE.Group(); m.position.set(dx * 28, 0, dz * 28);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.6, 62, 12), white); shaft.position.y = 31; m.add(shaft);
      for (const hy of [40, 52]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.0, 1.4, 12), white); b.position.y = hy; m.add(b); }
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.5, 11, 12), lead); cap.position.y = 67.5; m.add(cap);
      g.add(m);
    }
    g.scale.setScalar(s);
    return g;
  }

  // Galata Kulesi
  function galata() {
    const g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 52, 24), darkStone); t.position.y = 26; g.add(t);
    const gal = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 4, 24), stone); gal.position.y = 54; g.add(gal);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(10.8, 20, 24), lead); roof.position.y = 66; g.add(roof);
    return g;
  }

  // Kız Kulesi (deniz üzerinde)
  function maidenTower() {
    const g = new THREE.Group();
    const rock = new THREE.Mesh(new THREE.CylinderGeometry(30, 34, 8, 20), new THREE.MeshStandardMaterial({ color: '#7d7466', roughness: 1 })); rock.position.y = -2; g.add(rock);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(30, 9, 18), white); hall.position.y = 6.5; g.add(hall);
    const t = new THREE.Mesh(new THREE.BoxGeometry(8, 26, 8), white); t.position.set(6, 13, 0); g.add(t);
    const oct = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 6, 8), white); oct.position.set(6, 29, 0); g.add(oct);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 9, 8), lead); roof.position.set(6, 36.5, 0); g.add(roof);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshStandardMaterial({ color: '#e30a17', side: THREE.DoubleSide })); flag.position.set(7.5, 42, 0); g.add(flag);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4), steel); pole.position.set(6, 41.5, 0); g.add(pole);
    return g;
  }

  // Rumeli Hisarı
  function fortress() {
    const g = new THREE.Group();
    for (const [x, z, r, h] of [[0, 0, 14, 42], [90, -60, 12, 34], [-80, -90, 11, 30]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, h, 20), darkStone); t.position.set(x, h / 2, z); g.add(t);
      for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3, 2.5), darkStone); const a = i / 12 * TAU; m.position.set(x + Math.cos(a) * r, h + 1.5, z + Math.sin(a) * r); g.add(m); }
      if (r > 12) { const roof = new THREE.Mesh(new THREE.ConeGeometry(r * 1.05, 14, 20), lead); roof.position.set(x, h + 8, z); g.add(roof); }
    }
    const wallMat = darkStone;
    for (const [a, b] of [[[0, 0], [90, -60]], [[0, 0], [-80, -90]], [[90, -60], [-80, -90]]]) {
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      const w = new THREE.Mesh(new THREE.BoxGeometry(len, 16, 4), wallMat);
      w.position.set((a[0] + b[0]) / 2, 8, (a[1] + b[1]) / 2); w.rotation.y = -Math.atan2(dz, dx); g.add(w);
    }
    return g;
  }

  // Asma köprü
  function bridge(z, deckY = 64, towerH = 165) {
    const g = new THREE.Group(); g.position.z = z; world.add(g);
    const xl = -(shoreX(-1, z) - 30), xr = shoreX(1, z) - 30;
    bridgeCols.push({ z, xl, xr, deckY, towerH });
    const deckMat = new THREE.MeshStandardMaterial({ color: '#8d949b', roughness: 0.6, metalness: 0.4 });
    const towerMat = new THREE.MeshStandardMaterial({ color: '#b9bdc0', roughness: 0.7, metalness: 0.2 });
    const span = xr - xl;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(span + 400, 3.5, 30), deckMat); deck.position.set((xl + xr) / 2, deckY, 0); g.add(deck);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(span + 400, 2.5, 29), new THREE.MeshStandardMaterial({ color: '#d9534f', roughness: 0.5 })); rail.position.set((xl + xr) / 2, deckY + 2.5, 0); rail.scale.z = 1.02; g.add(rail);
    for (const tx of [xl, xr]) {
      const gy = Math.min(hillY(tx < 0 ? -1 : 1, 30, z), 10);
      for (const tz of [-14, 14]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(7, towerH - gy, 7), towerMat); leg.position.set(tx, gy + (towerH - gy) / 2, tz); g.add(leg);
      }
      for (const by of [deckY - 10, deckY + 45, towerH - 6]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(5, 6, 30), towerMat); beam.position.set(tx, by, 0); g.add(beam); }
    }
    const cableMat = new THREE.MeshStandardMaterial({ color: '#5b6066', roughness: 0.4, metalness: 0.7 });
    const hangerPos = [];
    for (const cz of [-14, 14]) {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40, x = xl + span * t, y = deckY + 6 + (towerH - deckY - 6) * Math.pow(2 * t - 1, 2);
        pts.push(new THREE.Vector3(x, y, cz));
        if (i > 0 && i < 40) hangerPos.push(x, y, cz, x, deckY + 1, cz);
      }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.9, 6), cableMat));
    }
    for (const cz of [-14, 14]) for (const [tx, ax] of [[xl, xl - 260], [xr, xr + 260]]) {
      const curve = new THREE.LineCurve3(new THREE.Vector3(tx, towerH, cz), new THREE.Vector3(ax, deckY + 4, cz));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 4, 0.9, 6), cableMat));
    }
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hangerPos, 3));
    g.add(new THREE.LineSegments(hg, new THREE.LineBasicMaterial({ color: '#4a4f55' })));
    avoid.push({ x: xl, z, r: 140 }, { x: xr, z, r: 140 });
    return g;
  }

  // Önemli yapılar
  const mt = maidenTower(); mt.position.set(shoreX(1, -520) - 150, 0, -520); world.add(mt);
  place(mosque(6, 1.1), -1, 260, -380, 0.3);
  place(mosque(4, 0.9), -1, 480, -900, 0.1);
  place(galata(), -1, 210, -1500);
  place(mosque(2, 0.8), 1, 90, -2050, -0.4);
  place(mosque(2, 0.55), -1, 25, -2620, 0.2); // Ortaköy gibi kıyıda
  place(mosque(4, 0.9), 1, 420, -3300, 0);
  place(fortress(), -1, 120, -4300, 0.3);
  place(mosque(2, 0.7), 1, 150, -5000, 0.2);
  const BRIDGES = [-2750, -5350];
  BRIDGES.forEach(z => bridge(z));

  // Binalar (InstancedMesh: tek çizimde binlerce yapı)
  const palette = ['#efe6d8', '#e8d3b5', '#d9c2a7', '#f2efe9', '#c9b8a6', '#e3c9a8', '#cfc6bb', '#f0dcc0', '#bfae98', '#e9e2d6'];
  const roofCols = ['#a4492f', '#b5553a', '#8f3f2a', '#7e868c'];
  const N = IS_MOBILE ? 1500 : 2300;
  const boxGeo = new THREE.BoxGeometry(1, 1, 1); boxGeo.translate(0, 0.5, 0);
  const roofGeo = new THREE.ConeGeometry(0.75, 1, 4); roofGeo.rotateY(Math.PI / 4); roofGeo.translate(0, 0.5, 0);
  const houses = new THREE.InstancedMesh(boxGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), N * 2);
  const roofs = new THREE.InstancedMesh(roofGeo, new THREE.MeshStandardMaterial({ roughness: 0.7 }), N * 2);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  let hi = 0, ri = 0;
  for (const side of [-1, 1]) for (let n = 0; n < N; n++) {
    const z = rnd(-P, 0), u = 20 + 1100 * Math.pow(Math.random(), 1.8);
    const x = side * (shoreX(side, z) + u);
    if (avoid.some(a => Math.hypot(a.x - x, a.z - z) < a.r)) continue;
    const y = hillY(side, u, z) - 2;
    const w = rnd(9, 22), d = rnd(9, 20), h = rnd(8, u < 200 ? 26 : 38) * (Math.random() < 0.06 ? 2.2 : 1);
    e.set(0, rnd(-0.25, 0.25) + (side < 0 ? 0 : Math.PI), 0); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(w, h, d));
    houses.setMatrixAt(hi, m4); houses.setColorAt(hi, c.set(palette[(Math.random() * palette.length) | 0])); hi++;
    if (Math.random() < 0.55) {
      m4.compose(new THREE.Vector3(x, y + h, z), q, new THREE.Vector3(w * 1.05, rnd(3, 6), d * 1.05));
      roofs.setMatrixAt(ri, m4); roofs.setColorAt(ri, c.set(roofCols[(Math.random() * roofCols.length) | 0])); ri++;
    }
  }
  houses.count = hi; roofs.count = ri;
  world.add(houses, roofs);

  // Ağaçlar
  const NT = IS_MOBILE ? 900 : 1600;
  const trees = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), NT * 2);
  let ti = 0;
  for (const side of [-1, 1]) for (let n = 0; n < NT; n++) {
    const z = rnd(-P, 0), u = rnd(250, 2000), x = side * (shoreX(side, z) + u);
    const s = rnd(6, 13);
    m4.compose(new THREE.Vector3(x, hillY(side, u, z) + s * 0.5, z), q.identity(), new THREE.Vector3(s, s * 1.3, s));
    trees.setMatrixAt(ti, m4); trees.setColorAt(ti, c.set('#3d5a2a').offsetHSL(rnd(-0.03, 0.03), 0, rnd(-0.06, 0.05))); ti++;
  }
  trees.count = ti; world.add(trees);

  // Dünyanın ikinci kopyası (kesintisiz tekrar için)
  const copy = world.clone(); copy.position.z = -P; scene.add(copy);

  // Vapurlar
  const ferries = [];
  for (let i = 0; i < 7; i++) {
    const f = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(9, 4, 34), white); hull.position.y = 2; f.add(hull);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(9.1, 1.2, 34.1), new THREE.MeshStandardMaterial({ color: '#1f3c66' })); stripe.position.y = 0.6; f.add(stripe);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 24), white); cabin.position.y = 6; f.add(cabin);
    const top = new THREE.Mesh(new THREE.BoxGeometry(7, 3, 14), white); top.position.y = 9.5; f.add(top);
    const chim = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 5, 12), new THREE.MeshStandardMaterial({ color: '#f5f5f5' })); chim.position.y = 13; f.add(chim);
    const chimTop = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 1.5, 12), new THREE.MeshStandardMaterial({ color: '#111' })); chimTop.position.y = 15.5; f.add(chimTop);
    const dir = Math.random() < 0.5 ? 1 : -1;
    f.userData = { z: rnd(-P, 0), x: rnd(-200, 200), v: rnd(5, 9) * dir };
    f.rotation.y = dir > 0 ? 0 : Math.PI;
    scene.add(f); ferries.push(f);
  }

  // Martılar
  const gulls = [];
  const gullGeo = new THREE.BufferGeometry();
  gullGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -1.6, 0.3, 0.4, 0, 0, 0.6, 0, 0, 0, 1.6, 0.3, 0.4, 0, 0, 0.6], 3));
  gullGeo.computeVertexNormals();
  const gullMat = new THREE.MeshStandardMaterial({ color: '#f4f4f4', side: THREE.DoubleSide });
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(gullGeo, gullMat); m.scale.setScalar(rnd(1.2, 1.8));
    m.userData = { ox: rnd(-250, 250), oy: rnd(30, 120), oz: rnd(-P, 0), ph: rnd(0, TAU), r: rnd(20, 60) };
    scene.add(m); gulls.push(m);
  }

  // Yelkenliler (yüksek direkler: çarpılabilir)
  const sailboats = [];
  const sailMat = new THREE.MeshStandardMaterial({ color: '#fbfaf5', side: THREE.DoubleSide, roughness: 0.8 });
  const hullMat = new THREE.MeshStandardMaterial({ color: '#7a4a24', roughness: 0.7 });
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 20), hullMat); hull.position.y = 1.5; b.add(hull);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 44, 8), steel); mast.position.y = 23; b.add(mast);
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute([0, 6, -8, 0, 44, 0, 0, 6, 7], 3)); sg.computeVertexNormals();
    b.add(new THREE.Mesh(sg, sailMat));
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.6), new THREE.MeshStandardMaterial({ color: '#e30a17', side: THREE.DoubleSide })); flag.position.set(0, 44, 2.2); flag.rotation.y = Math.PI / 2; b.add(flag);
    b.userData = { z: rnd(-P, 0), x: rnd(-190, 190), v: rnd(-4, 4) };
    scene.add(b); sailboats.push(b);
  }

  return { world, copy, ferries, gulls, sailboats, BRIDGES, bridgeCols };
}

/* ---------------- Oyun ---------------- */
// Seçili kahraman ejderhanın sırtında (SVG çizimi → doku → sprite)
function heroNow() { try { return heroOf(App.S.avatar); } catch (e) { return null; } }
function buildRider(h) {
  const cv = document.createElement('canvas'); cv.width = 420; cv.height = 524;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false, fog: false, depthWrite: false });
  const spr = new THREE.Sprite(mat);
  spr.center.set(0.5, 0.12);
  spr.scale.set(4.8, 6.0, 1);
  spr.renderOrder = 2;
  if (h && typeof heroSVG === 'function') {
    const svg = heroSVG(h).replace('<svg ', '<svg width="420" height="524" ');
    const img = new Image();
    img.onload = () => { cv.getContext('2d').drawImage(img, 0, 0, 420, 524); tex.needsUpdate = true; URL.revokeObjectURL(img.src); };
    img.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  }
  spr.userData = { cheer: -9, base: 3.2 };
  return spr;
}
function heroChip(h, cls = '') {
  if (!h || typeof heroSVG !== 'function') return '';
  return `<span class="dg-hero ${cls} r-${h.r}">${heroSVG(h, true)}</span>`;
}

export function start({ onExit }) {
  const HERO = heroNow();
  const root = document.createElement('div');
  root.id = 'dg';
  root.innerHTML = `
    <canvas class="dg-c"></canvas>
    <div class="dg-hud">
      <button class="dg-x" aria-label="Çık">✕</button>
      <button class="dg-target"><span class="dg-spk">🔊</span><span class="dg-tname">…</span><small class="dg-tidx"></small></button>
      <div class="dg-score">${HERO ? `<span class="dg-me">${heroChip(HERO, 'sm')}<b>${HERO.n}</b></span>` : ''}<span>⭐ <b class="dg-pts">0</b></span><span class="dg-lives"></span><span class="dg-duelsc"></span><span class="dg-combo"></span></div>
    </div>
    <div class="dg-prog"></div>
    <div class="dg-pop"></div>
    <div class="dg-keys">
      <div class="dg-arrows">
        <span></span><button class="dg-k" data-k="up">▲</button><span></span>
        <button class="dg-k" data-k="left">◀</button><button class="dg-k" data-k="down">▼</button><button class="dg-k" data-k="right">▶</button>
      </div>
      <div class="dg-act">
        <button class="dg-k wide" data-k="say">🔊 Harf</button>
        <button class="dg-k wide" data-k="boost">💨 HIZ</button>
        <button class="dg-k wide fire dg-shoot" data-k="shoot">🔥 ATEŞ</button>
      </div>
    </div>
    <div class="dg-screen">
      <div class="dg-panel">
        ${HERO ? `<div class="dg-duo">${heroChip(HERO, 'big')}<span class="dg-emoji">🐉</span></div><div class="dg-rider"><b>${HERO.n}</b> ejderhasına bindi!</div>` : '<div class="dg-emoji">🐉</div>'}
        <h1>Boğaz'da Ejderha Uçuşu</h1>
        <p>İstanbul Boğazı'nın üzerinde uç! Sesli söylenen harfin halkasından geç: <b>+${PTS_TARGET}</b> puan. Yanlış halkadan geçersen <b>${PTS_OTHER}</b> puan ve serin bozulur.</p>
        <p class="dg-help">⬅️ ➡️ ⬆️ ⬇️ ok tuşları / alttaki klavye / ekranı sürükle · 💨 Boşluk: hızlan · 🔥 F: ateş (düello)</p>
        <div class="dg-stable dg-main"></div>
        <div class="dg-stable dg-helpers"></div>
        <div class="dg-load">Boğaz hazırlanıyor…</div>
        <div class="dg-modes"><button class="btn ok big dg-go" disabled>🐉 Serbest Uçuş</button><button class="btn yel big dg-duel" disabled>⚔️ Düello</button></div>
        <p class="dg-help">Köprülerin <b>altından</b> ya da <b>üstünden</b> geç, askı halatlarına ve gemilere çarpma! 3 canın var.</p>
        <button class="btn ghost dg-quit">Geri dön</button>
      </div>
    </div>`;
  document.body.appendChild(root);
  document.body.classList.add('dg-on');
  const $ = s => root.querySelector(s);
  const canvas = $('.dg-c');

  // ---- Oluşturucu ----
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !IS_MOBILE, powerPreference: 'high-performance' });
  } catch (err) {
    root.remove(); document.body.classList.remove('dg-on');
    onExit({ score: 0, coins: 0, error: 'Bu cihaz 3D grafikleri (WebGL) desteklemiyor.' });
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_MOBILE ? 1.3 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.5;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.5, 20000);
  scene.fog = new THREE.Fog('#c4b6a8', 900, 5200);

  // Gökyüzü ve güneş (gün batımı)
  const sky = new Sky(); sky.scale.setScalar(10000);
  const su = sky.material.uniforms;
  su.turbidity.value = 4.5; su.rayleigh.value = 3; su.mieCoefficient.value = 0.005; su.mieDirectionalG.value = 0.86;
  const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(82), THREE.MathUtils.degToRad(160));
  su.sunPosition.value.copy(sun);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.add(sky);
  const envRT = pmrem.fromScene(envScene);
  scene.add(sky);
  scene.environment = envRT.texture;

  const sunLight = new THREE.DirectionalLight('#ffd7a8', 2.6); sunLight.position.copy(sun).multiplyScalar(1000); scene.add(sunLight);
  scene.add(new THREE.HemisphereLight('#bcd4ff', '#6b5a43', 0.7));

  // Deniz
  const water = new Water(new THREE.PlaneGeometry(9000, 9000), {
    textureWidth: IS_MOBILE ? 256 : 512, textureHeight: IS_MOBILE ? 256 : 512,
    waterNormals: waterNormals(), sunDirection: sun.clone(), sunColor: 0xffe2b8,
    waterColor: 0x0d3b57, distortionScale: 3.2, fog: true
  });
  water.rotation.x = -Math.PI / 2;
  water.material.uniforms.size.value = 6;
  scene.add(water);

  const W = buildWorld(scene, renderer);

  // Ejderha
  const AS = App.S;
  if (!AS.dragons || !AS.dragons.includes('ember')) AS.dragons = ['ember', ...(AS.dragons || [])];
  let DEF = dragonById(AS.dragon);
  let dragon = buildDragon(envRT.texture, DEF.col);
  dragon.position.set(0, 55, -60);
  dragon.scale.setScalar(1.3);
  scene.add(dragon);
  let D = dragon.userData;
  const rider = buildRider(HERO);
  rider.position.set(0, 1.35, -0.9);
  D.body.add(rider);
  function setDragon(def) {
    const pos = dragon.position.clone();
    scene.remove(dragon);
    dragon.traverse(o => { if (o !== rider) o.geometry?.dispose?.(); });
    DEF = def;
    dragon = buildDragon(envRT.texture, def.col);
    dragon.position.copy(pos); dragon.scale.setScalar(1.3); scene.add(dragon);
    D = dragon.userData; D.body.add(rider);
  }
  // Yardımcı yavru ejderhalar
  AS.minis = [...new Set([...MINIS.filter(m => !m.p).map(m => m.id), ...(AS.minis || [])])].filter(miniById);
  AS.miniSel = [...new Set(AS.miniSel || [])].filter(id => AS.minis.includes(id)).slice(0, MINI_MAX);
  let minis = [];
  const hasMini = id => AS.miniSel.includes(id);
  function setMinis() {
    minis.forEach(m => { scene.remove(m); m.traverse(o => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); });
    minis = AS.miniSel.map((id, i) => {
      const m = buildMini(miniById(id).col);
      m.userData.id = id; m.userData.side = i ? 1 : -1;
      m.position.copy(dragon.position); m.scale.setScalar(1.15); scene.add(m);
      return m;
    });
  }
  setMinis();
  function stepMinis(dt) {
    const p = dragon.position, narrow = camera.aspect < 1;
    minis.forEach((m, i) => {
      const u = m.userData, t = S.t + i * 1.7, k = 1 - Math.exp(-dt * 3.2), c = S.t - u.cheer;
      const ox = m.position.x, tx = p.x + u.side * (narrow ? 7 : 13) + Math.sin(t * 0.9) * 1.2;
      m.position.x += (tx - m.position.x) * k;
      m.position.y += (p.y + 8.5 + Math.sin(t * 1.7) * 0.9 - m.position.y) * k;
      m.position.z = p.z + 6 + Math.sin(t * 0.6) * 1.5;
      const vx = dt ? (m.position.x - ox) / dt : 0;
      // Doğru halkada sevinç taklası
      const spin = c < 0.9 ? smooth(0, 0.9, c) * TAU * u.side : 0;
      u.roll = THREE.MathUtils.lerp(u.roll || 0, clamp(-vx * 0.015, -0.6, 0.6), Math.min(1, dt * 5));
      m.rotation.z = u.roll + spin;
      const f = Math.sin(t * 13);
      u.wings.forEach(w => { w.rotation.z = 0.2 + f * 0.7; });
      u.body.position.y = -f * 0.12;
      u.tail.forEach((s, j) => { s.rotation.y = Math.sin(t * 4 - j * 0.7) * 0.22; });
      u.head.rotation.y = Math.sin(t * 1.1) * 0.25;
    });
    // Kıvılcım: düelloda önündeki rakibe kendiliğinden ateş eder
    const sp = minis.find(m => m.userData.id === 'spark');
    if (sp && rival && S.running && !S.over && S.t - S.miniFireT > 8 && rival.position.z < S.z - 15 && rival.userData.stun <= 0) {
      S.miniFireT = S.t; shoot(sp, sp.userData, rival, false);
    }
  }
  // Ejderhanın gücü oyuna yansır
  const pw = () => ({
    speed: 0.85 + DEF.st.spd * 0.03, agi: 0.75 + DEF.st.agi * 0.06, shield: DEF.st.shield + (hasMini('guard') ? 1 : 0),
    catchR: RING_R * 1.15 * (1 + DEF.st.mag * 0.12), fireCd: Math.max(0.5, 1.7 - DEF.st.fire * 0.12)
  });

  // Ateş ve kıvılcım parçacıkları
  const PN = 160;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PN * 3), pCol = new Float32Array(PN * 3);
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const parts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 3.2, map: glowTexture(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  parts.frustumCulled = false; scene.add(parts);
  const pv = Array.from({ length: PN }, () => ({ life: 0, max: 1, v: new THREE.Vector3(), c: new THREE.Color() }));
  let pNext = 0;
  const emit = (pos, vel, color, life) => {
    const i = pNext, p = pv[i]; pNext = (pNext + 1) % PN;
    p.life = p.max = life; p.v.copy(vel); p.c.set(color);
    pPos[i * 3] = pos.x; pPos[i * 3 + 1] = pos.y; pPos[i * 3 + 2] = pos.z;
  };
  for (let i = 0; i < PN; i++) pPos[i * 3 + 1] = -9999;

  // ---- Oyun durumu ----
  // Yalnızca tanışılmış harfler sorulur (sırayla)
  const L = (typeof learnedLetters === 'function' ? learnedLetters() : LETTERS).slice();
  const S = { idx: 0, score: 0, combo: 0, misses: 0, running: false, paused: false, over: false, z: -60, t: 0, hits: 0, others: 0,
    lives: 3, shield: 0, inv: 0, slow: 0, shake: 0, stun: 0, duel: false, rivalScore: 0, fireT: 0, crashes: 0, miniFireT: 0, shooT: -9 };
  const vel = new THREE.Vector2(), input = { x: 0, y: 0, boost: false };
  const keys = new Set();
  let set = null; // Aktif halka seti

  const ringGeo = new THREE.TorusGeometry(RING_R, 1.1, 20, 64);
  const discGeo = new THREE.CircleGeometry(RING_R * 0.93, 48);
  const ringCols = ['#ffd34d', '#5ee7ff', '#ff7ad9', '#9dff6a'];

  function makeRing(letter, color) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.3, fog: false });
    const torus = new THREE.Mesh(ringGeo, mat); g.add(torus);
    const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ map: letterTexture(letter.ch), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    g.add(disc);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,240,170,0.9)', 'rgba(255,200,80,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.28, fog: false }));
    halo.scale.set(RING_R * 3.6, RING_R * 3.6, 1); g.add(halo);
    g.userData = { letter, mat, halo, born: S.t };
    g.scale.setScalar(0.01);
    return g;
  }

  function spawnSet() {
    if (set) set.rings.forEach(r => scene.remove(r));
    let z = S.z - SET_GAP;
    // Köprü güvertesine denk gelmesin
    for (const bz of W.BRIDGES) { const d = wrap(z) - bz; if (Math.abs(d) < 70) z -= 140 - Math.abs(d); }
    const target = L[S.idx];
    const pool = L.filter(l => l.id !== target.id);
    const count = S.idx < 3 ? 2 : 3;
    const letters = [target, ...shuffle(pool).slice(0, count - 1)];
    const xs = shuffle(count === 2 ? [-80, 80] : [-140, 0, 140]);
    const rings = shuffle(letters).map((lt, i) => {
      const r = makeRing(lt, ringCols[(S.idx + i) % ringCols.length]);
      r.position.set(xs[i] + rnd(-20, 20), rnd(30, 95), z);
      scene.add(r); return r;
    });
    set = { z, rings, target, spoke2: false, hint: S.misses >= (hasMini('light') ? 1 : 2) };
    updateHud();
    sayTarget();
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function sayTarget() { if (set) Voice.ar(set.target.arName); }

  function popText(txt, cls = '') {
    const p = $('.dg-pop'); p.textContent = txt; p.className = 'dg-pop show ' + cls;
    clearTimeout(popText.t); popText.t = setTimeout(() => { p.className = 'dg-pop'; }, 1100);
  }

  function burst(pos, color, n = 50, speed = 30) {
    for (let i = 0; i < n; i++) emit(pos, new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(rnd(speed * 0.4, speed)), color, rnd(0.6, 1.2));
  }

  function checkSet(prevZ, z) {
    if (!set || !(prevZ > set.z && z <= set.z)) return;
    const p = dragon.position;
    let passed = null;
    const cr = pw().catchR;
    for (const r of set.rings) if (Math.hypot(p.x - r.position.x, p.y - r.position.y) < cr) passed = r;
    if (passed && passed.userData.letter.id === set.target.id) {
      S.combo++; const pts = PTS_TARGET + (S.combo - 1) * 2 + (hasMini('spark') ? 3 : 0);
      S.score += pts; S.hits++; S.idx++; S.misses = 0;
      Sound.play('ok'); burst(passed.position, '#ffd34d', 70, 40); rider.userData.cheer = S.t; minis.forEach(m => { m.userData.cheer = S.t; });
      const healed = hasMini('heal') && S.hits % 5 === 0 && S.lives > 0 && S.lives < 3;
      if (healed) S.lives++;
      popText(`+${pts} ${['Harika!', 'Süper!', 'Aferin!', 'Muhteşem!'][Math.random() * 4 | 0]}${healed ? ' 💚 +1 can' : ''}`, 'good');
      if (S.idx >= L.length) { setTimeout(() => finish(true), 600); return; }
    } else if (passed) {
      S.combo = 0; S.score = Math.max(0, S.score + PTS_OTHER); S.others++; S.misses++;
      Sound.play('coin'); burst(passed.position, '#9fd8ff', 25, 20);
      popText(`${PTS_OTHER} · Bu ${passed.userData.letter.name}! Aradığın: ${set.target.name}`, 'meh');
    } else {
      S.combo = 0; S.misses++;
      popText(`Kaçtı! Aradığın: ${set.target.name}`, 'meh');
    }
    $('.dg-pts').textContent = S.score;
    spawnSet();
  }

  // ---- Çarpışma ----
  function hit(kind) {
    if (S.inv > 0 || S.over) return;
    S.inv = 2; S.shake = 0.6; S.slow = 1; S.combo = 0; S.crashes++;
    vel.multiplyScalar(-0.5);
    burst(dragon.position, kind === 'gull' ? '#ffffff' : '#ffb02e', 40, 25);
    if (kind === 'gull') { Sound.play('pop'); popText('🪶 Martıya çarptın! Yavaşladın', 'meh'); S.inv = 1; updateHud(); return; }
    Sound.play('no');
    if (S.shield > 0) { S.shield--; popText('🛡️ Zırhın seni korudu!', 'meh'); }
    else { S.lives--; popText(S.lives > 0 ? `💥 Dikkat! Çarptın! ${S.lives} canın kaldı` : '💥 Canın bitti!', 'bad'); }
    updateHud();
    if (S.lives <= 0) setTimeout(() => finish(false, 'crash'), 700);
  }
  function collide(prevZ, dt) {
    const p = dragon.position, wz = wrap(p.z), R = 4.5;
    // Köprüler: güverte ve askı halatları (güvertenin altı ve ana kablonun üstü serbest)
    for (const b of W.bridgeCols) {
      if (Math.abs(wz - b.z) > 16 + R) continue;
      const t = clamp((p.x - b.xl) / (b.xr - b.xl), 0, 1);
      const cableY = b.deckY + 6 + (b.towerH - b.deckY - 6) * Math.pow(2 * t - 1, 2);
      if (p.y > b.deckY - 4 - R && p.y < cableY + R) {
        hit('bridge');
        p.y = p.y < b.deckY + 3 ? b.deckY - 10 : cableY + 10; // en yakın serbest yere it
        return;
      }
    }
    for (const f of W.ferries) {
      const fp = f.position;
      if (Math.abs(p.x - fp.x) < 5 + R && Math.abs(p.z - fp.z) < 17 + R && p.y < 17 + R) { hit('ship'); p.y = 30; return; }
    }
    for (const b of W.sailboats) {
      const bp = b.position;
      if (Math.hypot(p.x - bp.x, p.z - bp.z) < 3 + R && p.y < 46) { hit('ship'); return; }
    }
    for (const g of W.gulls) if (g.position.distanceTo(p) < 3.5 + R) {
      if (!hasMini('cloud')) { hit('gull'); return; }
      if (S.t - S.shooT > 2) { S.shooT = S.t; burst(g.position, '#ffffff', 15, 18); popText('🪶 Pamuk martıyı kovaladı!', 'meh'); }
    }
  }

  // ---- Düello: rakip ejderha ----
  let rival = null;
  const fireballs = [];
  const fbGeo = new THREE.SphereGeometry(1.6, 12, 10);
  function makeRival() {
    const others = DRAGONS.filter(d => d.id !== DEF.id);
    const rd = others[Math.random() * others.length | 0];
    rival = buildDragon(envRT.texture, rd.col);
    rival.scale.setScalar(1.25);
    rival.position.set(rnd(-60, 60), 60, S.z - 60);
    rival.userData.def = rd; rival.userData.vx = 0; rival.userData.stun = 0; rival.userData.fireT = 0; rival.userData.ahead = -60;
    scene.add(rival);
  }
  function rivalStep(dt, sp) {
    if (!rival) return;
    const u = rival.userData, rp = rival.position;
    u.stun = Math.max(0, u.stun - dt);
    // Hedef halkaya yönel (biraz gecikmeli, insan gibi hatalı)
    let tx = 0, ty = 60;
    if (set) { const tr = set.rings.find(r => r.userData.letter.id === set.target.id); if (tr) { tx = tr.position.x + Math.sin(S.t * 0.7) * 6; ty = tr.position.y; } }
    // Köprü yakınında güvertenin altına in
    for (const b of W.bridgeCols) if (Math.abs(wrap(rp.z) - b.z) < 120) ty = Math.min(ty, b.deckY - 16);
    const k = u.stun > 0 ? 0.2 : 1;
    u.vx += ((tx - rp.x) * 0.9 - u.vx) * Math.min(1, dt * 1.6) * k;
    const vy = (ty - rp.y) * 0.9 * k;
    rp.x = clamp(rp.x + u.vx * dt, -230, 230); rp.y = clamp(rp.y + vy * dt, 12, 150);
    // Oyuncunun önünde/arkasında dalgalanarak uçar
    if (Math.random() < dt * 0.15) u.ahead = rnd(-80, 35);
    const want = S.z + (u.stun > 0 ? 60 : u.ahead);
    const prevZ = rp.z;
    rp.z += (want - rp.z) * Math.min(1, dt * 0.8) - (u.stun > 0 ? sp * 0.3 * dt : 0);
    rival.rotation.z = THREE.MathUtils.lerp(rival.rotation.z, -u.vx * 0.014 + (u.stun > 0 ? Math.sin(S.t * 20) * 0.6 : 0), Math.min(1, dt * 4));
    // Rakip hedef halkadan önce geçerse turu kazanır
    if (set && prevZ > set.z && rp.z <= set.z && S.z > set.z) {
      const tr = set.rings.find(r => r.userData.letter.id === set.target.id);
      if (tr && Math.hypot(rp.x - tr.position.x, rp.y - tr.position.y) < RING_R * 1.15) {
        S.rivalScore++; S.combo = 0; Sound.play('no');
        burst(tr.position, '#c0c0ff', 40, 30);
        popText(`⚔️ Rakip önce geçti! Harf: ${set.target.name}`, 'bad');
        updateHud(); spawnSet();
      }
    }
    // Arkadaysa oyuncuya ateş eder
    if (rp.z > S.z + 10 && S.t - u.fireT > 3.2 && u.stun <= 0) { u.fireT = S.t; shoot(rival, rival.userData, dragon, true); }
  }
  function shoot(from, FD, target, enemy) {
    const pos = new THREE.Vector3();
    FD.mouth.getWorldPosition(pos);
    const m = new THREE.Mesh(fbGeo, new THREE.MeshBasicMaterial({ color: enemy ? '#b197fc' : '#ffb02e' }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(enemy ? 'rgba(200,170,255,1)' : 'rgba(255,200,90,1)', 'rgba(255,120,0,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    glow.scale.set(9, 9, 1); m.add(glow);
    m.position.copy(pos); scene.add(m);
    const v = new THREE.Vector3(0, 0, -1);
    if (target) { const tp = target.position.clone(); v.copy(tp).sub(pos); if (!enemy) v.z = Math.min(v.z, -20); v.normalize(); }
    v.multiplyScalar(enemy ? 120 : 190);
    if (!enemy) v.z -= SPEED * pw().speed;
    fireballs.push({ m, v, life: 2.2, enemy });
    Sound.play(enemy ? 'tap' : 'pop');
  }
  function stepFireballs(dt) {
    for (let i = fireballs.length - 1; i >= 0; i--) {
      const f = fireballs[i];
      f.life -= dt; f.m.position.addScaledVector(f.v, dt);
      if (Math.random() < 0.6) emit(f.m.position, new THREE.Vector3(rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)), f.enemy ? '#9775fa' : '#ff6b1f', 0.3);
      let gone = f.life <= 0;
      if (!gone && f.enemy && f.m.position.distanceTo(dragon.position) < 6 && S.inv <= 0) {
        gone = true; burst(dragon.position, '#b197fc', 30, 20);
        if (S.shield > 0) { S.shield--; popText('🛡️ Zırh ateş topunu durdurdu!', 'meh'); }
        else { S.stun = 1.3; S.combo = 0; S.shake = 0.4; popText('😵 Rakibin ateşi seni sersemletti!', 'meh'); }
        updateHud();
      }
      if (!gone && !f.enemy && rival && f.m.position.distanceTo(rival.position) < 8) {
        gone = true; rival.userData.stun = 2.2; burst(rival.position, '#ffd34d', 50, 30); Sound.play('ok');
        popText('🔥 Rakibi vurdun! Sersemledi!', 'good');
      }
      if (gone) { scene.remove(f.m); f.m.material.dispose(); f.m.children[0].material.dispose(); fireballs.splice(i, 1); }
    }
  }
  function animDragon(dg, U, t, vx, vy, boost) {
    const fa = Math.sin(t * 2.3 * TAU / 2);
    U.wings.forEach(w => { w.rotation.z = 0.15 + fa * 0.62; w.rotation.x = fa * 0.12; });
    U.body.position.y = -fa * 0.35;
    U.tail.forEach((s2, i) => { s2.rotation.y = Math.sin(t * 2.2 - i * 0.55) * 0.12; });
    U.jaw.rotation.x = 0.06 + Math.sin(t * 2) * 0.04;
  }

  function updateHud() {
    const t = L[Math.min(S.idx, L.length - 1)];
    $('.dg-tname').textContent = t.name;
    $('.dg-tidx').textContent = `${Math.min(S.idx + 1, L.length)}/${L.length}`;
    $('.dg-combo').textContent = S.combo > 1 ? `🔥 x${S.combo}` : '';
    $('.dg-lives').innerHTML = '❤️'.repeat(Math.max(0, S.lives)) + '<i>🖤</i>'.repeat(Math.max(0, 3 - S.lives)) + (S.shield ? ' ' + '🛡️'.repeat(S.shield) : '');
    $('.dg-duelsc').textContent = S.duel ? `⚔️ Sen ${S.hits} – ${S.rivalScore} Rakip` : '';
    $('.dg-prog').innerHTML = L.map((l, i) => `<i class="${i < S.idx ? 'ok' : i === S.idx ? 'cur' : ''}">${i < S.idx ? l.ch : ''}</i>`).join('');
  }

  // ---- Kontroller ----
  const onKey = (e, down) => {
    const map = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'boost', ShiftLeft: 'boost', KeyF: 'shoot', Enter: 'shoot' };
    const k = map[e.code];
    if (!k) return;
    e.preventDefault();
    down ? keys.add(k) : keys.delete(k);
    root.querySelector(`.dg-k[data-k="${k}"]`)?.classList.toggle('on', down);
  };
  const kd = e => onKey(e, true), ku = e => onKey(e, false);
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);

  root.querySelectorAll('.dg-k').forEach(b => {
    const k = b.dataset.k;
    const on = e => { e.preventDefault(); if (k === 'say') { sayTarget(); return; } keys.add(k); b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (er) { /* yok */ } };
    const off = () => { keys.delete(k); b.classList.remove('on'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
    b.addEventListener('contextmenu', e => e.preventDefault());
  });

  // Ekranı sürükleyerek yön verme
  let drag = null;
  canvas.addEventListener('pointerdown', e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* yok */ } });
  canvas.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) { drag.dx = clamp((e.clientX - drag.x) / 70, -1, 1); drag.dy = clamp(-(e.clientY - drag.y) / 70, -1, 1); } });
  const endDrag = () => { drag = null; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  $('.dg-target').onclick = sayTarget;
  $('.dg-x').onclick = () => finish(false);
  $('.dg-quit').onclick = () => exit();

  const onVis = () => { S.paused = document.hidden; last = performance.now(); };
  document.addEventListener('visibilitychange', onVis);

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 78 : 60;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  // ---- Döngü ----
  let last = performance.now(), raf = 0;
  const camPos = new THREE.Vector3(0, 70, 0), look = new THREE.Vector3(), tmpV = new THREE.Vector3(), mouthW = new THREE.Vector3();

  function frame(now) {
    raf = requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (S.paused) dt = 0;
    S.t += dt;

    // Giriş
    input.x = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0) + (drag ? drag.dx : 0);
    input.y = (keys.has('up') ? 1 : 0) - (keys.has('down') ? 1 : 0) + (drag ? drag.dy : 0);
    input.x = clamp(input.x, -1, 1); input.y = clamp(input.y, -1, 1);
    input.boost = keys.has('boost');

    const p = dragon.position;
    if (S.running && !S.over) {
      const PW = pw();
      S.inv = Math.max(0, S.inv - dt); S.slow = Math.max(0, S.slow - dt); S.stun = Math.max(0, S.stun - dt); S.shake = Math.max(0, S.shake - dt);
      const sp = (input.boost ? BOOST : SPEED) * PW.speed * (S.slow > 0 ? 0.45 : 1);
      const ctl = S.stun > 0 ? 0.25 : 1;
      vel.x += (input.x * 48 * PW.agi * ctl - vel.x) * Math.min(1, dt * 3 * PW.agi);
      vel.y += (input.y * 34 * PW.agi * ctl - vel.y) * Math.min(1, dt * 3 * PW.agi);
      p.x = clamp(p.x + vel.x * dt, -230, 230);
      p.y = clamp(p.y + vel.y * dt, 12, 150);
      const prevZ = S.z;
      S.z -= sp * dt;
      p.z = S.z;
      checkSet(prevZ, S.z);
      collide(prevZ, dt);
      if (S.duel) { rivalStep(dt, sp); }
      if (keys.has('shoot') && S.duel && S.t - S.fireT > PW.fireCd) { S.fireT = S.t; shoot(dragon, D, rival, false); }
      // Hedef yaklaşınca harfi bir kez daha söyle
      if (set && !set.spoke2 && S.z - set.z < 170) { set.spoke2 = true; sayTarget(); }
      if (input.boost) {
        D.mouth.getWorldPosition(mouthW);
        for (let i = 0; i < 3; i++) emit(mouthW, new THREE.Vector3(rnd(-4, 4), rnd(-4, 2), -sp - rnd(30, 60)), Math.random() < 0.5 ? '#ffb02e' : '#ff4b1f', rnd(0.3, 0.6));
      }
    } else {
      S.z -= 14 * dt; p.z = S.z; // Başlangıç ekranında yavaş süzülme
    }

    // Dünyayı tekrar et (periyodik)
    if (S.z < -P) {
      const sh = P;
      S.z += sh; p.z += sh; camPos.z += sh;
      if (rival) rival.position.z += sh;
      fireballs.forEach(f => { f.m.position.z += sh; });
      if (set) { set.z += sh; set.rings.forEach(r => { r.position.z += sh; }); }
      for (let i = 0; i < PN; i++) pPos[i * 3 + 2] += sh;
    }

    // Ejderha animasyonu
    const flap = input.y > 0.2 ? 3.4 : input.boost ? 3.0 : 2.1;
    const fa = Math.sin(S.t * flap * TAU / 2);
    D.wings.forEach(w => { w.rotation.z = 0.15 + fa * 0.62; w.rotation.x = fa * 0.12; });
    D.body.position.y = -fa * 0.35;
    { // Binici: hafif sallanma, doğru halkada sevinç zıplaması
      const c = S.t - rider.userData.cheer, j = c < 0.7 ? Math.sin(c / 0.7 * Math.PI) : 0;
      rider.position.y = 1.35 + fa * 0.12 + j * 1.4;
      rider.material.rotation = -vel.x * 0.006 + Math.sin(S.t * 2.1) * 0.04 + (c < 0.7 ? Math.sin(c * 18) * 0.15 : 0);
      const sc = 1 + j * 0.15; rider.scale.set(4.8 * sc, 6.0 * sc, 1);
    }
    D.tail.forEach((s, i) => { s.rotation.y = Math.sin(S.t * 2.2 - i * 0.55) * 0.12; s.rotation.x = Math.sin(S.t * 1.6 - i * 0.4) * 0.05 + 0.02; });
    D.neck.rotation.y = Math.sin(S.t * 0.9) * 0.08 - vel.x * 0.004;
    D.head.rotation.x = Math.sin(S.t * 1.3) * 0.06 - vel.y * 0.004;
    D.jaw.rotation.x = input.boost ? 0.35 : 0.06 + Math.sin(S.t * 2) * 0.04;
    dragon.rotation.z = THREE.MathUtils.lerp(dragon.rotation.z, -vel.x * 0.014, Math.min(1, dt * 4));
    dragon.rotation.x = THREE.MathUtils.lerp(dragon.rotation.x, vel.y * 0.009, Math.min(1, dt * 4));
    dragon.rotation.y = THREE.MathUtils.lerp(dragon.rotation.y, -vel.x * 0.005, Math.min(1, dt * 4));

    // Halkalar
    if (set) for (const r of set.rings) {
      const age = S.t - r.userData.born;
      r.scale.setScalar(Math.min(1, age * 1.6) * (1 + 0.04 * Math.sin(S.t * 3 + r.position.x)));
      r.rotation.z = Math.sin(S.t * 0.8 + r.position.x) * 0.15;
      const isT = r.userData.letter.id === set.target.id;
      if (set.hint && isT) { r.userData.halo.material.opacity = 0.55 + 0.35 * Math.sin(S.t * 5); r.userData.mat.emissiveIntensity = 0.9 + 0.5 * Math.sin(S.t * 5); }
    }

    // Parçacıklar
    for (let i = 0; i < PN; i++) {
      const q = pv[i];
      if (q.life <= 0) { pPos[i * 3 + 1] = -9999; continue; }
      q.life -= dt;
      pPos[i * 3] += q.v.x * dt; pPos[i * 3 + 1] += q.v.y * dt; pPos[i * 3 + 2] += q.v.z * dt;
      const k = Math.max(0, q.life / q.max);
      pCol[i * 3] = q.c.r * k; pCol[i * 3 + 1] = q.c.g * k; pCol[i * 3 + 2] = q.c.b * k;
    }
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;

    // Vapurlar ve martılar
    for (const f of W.ferries) {
      const u = f.userData; u.z += u.v * dt;
      f.position.set(u.x, Math.sin(S.t + u.x) * 0.3, S.z + 600 + wrap(u.z - S.z - 600));
    }
    for (const b of W.sailboats) {
      const u = b.userData; u.z += u.v * dt;
      b.position.set(u.x, Math.sin(S.t * 1.3 + u.x) * 0.4, S.z + 600 + wrap(u.z - S.z - 600));
      b.rotation.z = Math.sin(S.t * 0.9 + u.x) * 0.05;
    }
    stepMinis(dt);
    stepFireballs(dt);
    if (rival) animDragon(rival, rival.userData, S.t * 1.1 + 1, rival.userData.vx || 0, 0, false);
    for (const g of W.gulls) {
      const u = g.userData, a = S.t * 0.5 + u.ph;
      g.position.set(u.ox + Math.cos(a) * u.r, u.oy + Math.sin(a * 2) * 4, S.z + 300 + wrap(u.oz - S.z - 300) + Math.sin(a) * u.r);
      g.rotation.y = -a; g.rotation.z = Math.sin(S.t * 8 + u.ph) * 0.35;
    }

    // Deniz ejderhayı takip etsin
    water.position.x = Math.round(p.x / 100) * 100; water.position.z = Math.round(p.z / 100) * 100;
    water.material.uniforms.time.value += dt * 0.6;

    // Kamera
    const back = camera.aspect < 1 ? 26 : 19;
    tmpV.set(p.x * 0.88 - vel.x * 0.1, p.y + 7.5 - vel.y * 0.06, p.z + back);
    camPos.lerp(tmpV, 1 - Math.exp(-dt * 3.5));
    camera.position.copy(camPos);
    look.set(p.x, p.y + 3.5, p.z - 45);
    camera.lookAt(look);
    camera.rotation.z += -vel.x * 0.0018;
    if (S.shake > 0) { camera.position.x += rnd(-1, 1) * S.shake * 2; camera.position.y += rnd(-1, 1) * S.shake * 2; }
    dragon.visible = !(S.inv > 0 && Math.floor(S.t * 12) % 2 === 0);

    if (!NO_RENDER) renderer.render(scene, camera);
  }

  // ---- Başlat / bitir ----
  (async () => {
    try { await document.fonts.load('700 100px "Noto Naskh Arabic"', 'ابت'); } catch (e) { /* yok */ }
    $('.dg-load').textContent = 'Hazır!';
    renderStable(); renderMinis();
    const go = $('.dg-go'); go.disabled = false;
    const duel = $('.dg-duel'); duel.disabled = false;
    duel.onclick = () => { S.duel = true; go.onclick(); };
    go.onclick = () => {
      Sound.ensure(); Voice.unlock();
      S.shield = pw().shield; S.lives = 3;
      root.classList.toggle('duel', S.duel);
      if (S.duel) makeRival();
      updateHud();
      try { (root.requestFullscreen || root.webkitRequestFullscreen)?.call(root)?.catch?.(() => {}); } catch (e) { /* yok */ }
      try { screen.orientation?.lock?.('landscape')?.catch?.(() => {}); } catch (e) { /* yok */ }
      $('.dg-screen').classList.add('hide');
      S.running = true; S.z = dragon.position.z; last = performance.now();
      Voice.instruct(S.duel ? 'Düello başlıyor! Rakibinden önce doğru halkadan geç!' : 'Ejderhayı uçur! Söylediğim harfin halkasından geç!');
      setTimeout(() => { if (!S.over) spawnSet(); }, 400);
    };
  })();
  // Ejderha ahırı: seç, satın al
  function renderStable() {
    const box = $('.dg-main');
    if (!box) return;
    const bar = (v, mx = 10) => `<i style="width:${Math.round(v / mx * 100)}%"></i>`;
    const sl = box.querySelector('.dg-drs')?.scrollLeft || 0;
    box.innerHTML = `<h3>🐲 Ejderha Ahırı <small>🪙 ${App.S.coins}</small></h3><div class="dg-drs">${DRAGONS.map(d => {
      const own = App.S.dragons.includes(d.id), cur = DEF.id === d.id;
      return `<button class="dg-dr ${cur ? 'cur' : ''} ${own ? '' : 'lock'}" data-d="${d.id}" style="--a:${d.col.side};--b:${d.col.back};--c:${d.col.belly}">
        <span class="dg-sw"></span><b>${d.n}</b><small>${d.d}</small>
        <span class="dg-st"><em>Hız</em>${bar(d.st.spd)}<em>Çeviklik</em>${bar(d.st.agi)}<em>Ateş</em>${bar(d.st.fire)}<em>Zırh</em>${bar(d.st.shield, 3)}<em>Mıknatıs</em>${bar(d.st.mag, 3)}</span>
        <span class="dg-pr">${cur ? 'Seçili ✓' : own ? 'Seç' : '🪙 ' + d.p}</span></button>`;
    }).join('')}</div>`;
    box.querySelector('.dg-drs').scrollLeft = sl;
    box.querySelectorAll('.dg-dr').forEach(b => b.onclick = () => {
      const d = dragonById(b.dataset.d);
      if (!App.S.dragons.includes(d.id)) {
        if (App.S.coins < d.p) { Sound.play('no'); popText(`🪙 ${d.p - App.S.coins} altın daha lazım`, 'meh'); return; }
        App.S.coins -= d.p; App.S.dragons.push(d.id); Sound.play('coin');
      } else Sound.play('tap');
      App.S.dragon = d.id; App.save();
      setDragon(d); renderStable(); renderMinis();
    });
  }
  // Yardımcı ejderhalar: seç / bırak, satın al (yer doluysa ilk seçilen çıkar)
  function renderMinis() {
    const box = $('.dg-helpers');
    if (!box) return;
    const A = App.S, sl = box.querySelector('.dg-drs')?.scrollLeft || 0;
    box.innerHTML = `<h3>🐣 Yardımcı Ejderhalar <small>${A.miniSel.length}/${MINI_MAX} seçili</small></h3><div class="dg-drs">${MINIS.map(m => {
      const own = A.minis.includes(m.id), cur = A.miniSel.includes(m.id);
      return `<button class="dg-dr ${cur ? 'cur' : ''} ${own ? '' : 'lock'}" data-m="${m.id}" aria-pressed="${cur}">
        ${miniSVG(m.col)}<b>${m.i} ${m.n}</b><small>${m.d}</small>
        <span class="dg-pr">${cur ? 'Seçili ✓' : own ? 'Seç' : '🪙 ' + m.p}</span></button>`;
    }).join('')}</div>`;
    box.querySelector('.dg-drs').scrollLeft = sl;
    box.querySelectorAll('.dg-dr').forEach(b => b.onclick = () => {
      const m = miniById(b.dataset.m);
      if (!A.minis.includes(m.id)) {
        if (A.coins < m.p) { Sound.play('no'); popText(`🪙 ${m.p - A.coins} altın daha lazım`, 'meh'); return; }
        A.coins -= m.p; A.minis.push(m.id); Sound.play('coin');
      } else Sound.play('tap');
      if (A.miniSel.includes(m.id)) A.miniSel = A.miniSel.filter(x => x !== m.id);
      else A.miniSel = [...A.miniSel, m.id].slice(-MINI_MAX);
      App.save(); setMinis(); renderStable(); renderMinis();
    });
  }

  updateHud();
  raf = requestAnimationFrame(frame);
  if (/[?&]dgdebug/.test(location.search)) window.__dg = { S, W, keys, hit, get dragon() { return dragon; }, get rival() { return rival; }, get set() { return set; }, get fb() { return fireballs.length; }, get def() { return DEF; }, get minis() { return minis; }, pw, checkSet, collide, finish };

  function finish(win, why) {
    if (S.over) return;
    S.over = true; S.running = false;
    if (set) set.rings.forEach(r => scene.remove(r));
    set = null;
    const duelWin = S.duel && S.hits > S.rivalScore;
    const coins = Math.floor(S.score / 4 * (hasMini('coin') ? 1.25 : 1)) + (duelWin ? 10 : 0);
    Sound.play('win');
    if (win) { burst(dragon.position, '#ffd34d', 120, 50); Voice.tr('Tebrikler! Bütün harfleri buldun!'); }
    const scr = $('.dg-screen');
    scr.innerHTML = `<div class="dg-panel">
      ${HERO ? `<div class="dg-duo">${heroChip(HERO, 'big win')}<span class="dg-emoji">${win ? '🏆' : '🐉'}</span></div><div class="dg-rider"><b>${HERO.n}</b>: ${win ? 'Bütün Boğaz bizim!' : 'Harika uçtuk!'}</div>` : `<div class="dg-emoji">${win ? '🏆' : '🐉'}</div>`}
      <h1>${win ? 'Bütün harfleri buldun!' : why === 'crash' ? 'Ejderhan yoruldu!' : 'Uçuş bitti!'}</h1>
      ${S.duel ? `<p class="dg-duelres">${duelWin ? '🏆 Düelloyu kazandın! +10 altın' : S.hits === S.rivalScore ? '🤝 Berabere!' : '⚔️ Rakip kazandı, tekrar dene!'} (Sen ${S.hits} – ${S.rivalScore} Rakip)</p>` : ''}
      <div class="dg-res"><span>⭐ ${S.score} puan</span><span>🎯 ${S.hits} doğru halka</span><span>💥 ${S.crashes} çarpma</span><span>🪙 +${coins} altın</span></div>
      ${AS.miniSel.length ? `<div class="dg-team">${AS.miniSel.map(id => `<span>${miniSVG(miniById(id).col)}${miniById(id).n}</span>`).join('')}</div>` : ''}
      <div class="dg-learned" dir="rtl">${L.slice(0, S.idx).map(l => `<span>${l.ch}</span>`).join('')}</div>
      <button class="btn ok big dg-again">Tekrar uç 🔁</button>
      <button class="btn ghost dg-out">Oyun Parkına dön</button>
    </div>`;
    scr.classList.remove('hide');
    scr.querySelector('.dg-again').onclick = () => { exit(true); };
    scr.querySelector('.dg-out').onclick = () => exit(false);
    S.coins = coins;
  }

  let exited = false;
  function exit(again = false) {
    if (exited) return; exited = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVis);
    Voice.stop();
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* yok */ }
    scene.traverse(o => { o.geometry?.dispose?.(); });
    renderer.dispose(); renderer.forceContextLoss();
    root.remove(); document.body.classList.remove('dg-on');
    onExit({ score: S.score, coins: S.coins || 0, hits: S.hits, again });
  }
}
