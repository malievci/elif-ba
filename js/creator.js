'use strict';
/* =========================================================
   Elif – Karakter oluşturucu: kendi kahramanını yap,
   aksesuarları altınla satın al ve kuşan.
   ========================================================= */

const SKINS = ['#f8d7c0', '#f5c9a0', '#e9b48a', '#d9a77c', '#b9805a', '#8d5a3b'];
const HAIRS = ['#2b1d12', '#5b3a1e', '#8b5a2b', '#e2b13c', '#f4e3a1', '#c0392b', '#7a2e12', '#495057'];
const CLOTHES = ['#5b7cfa', '#e03131', '#2f9e44', '#7048e8', '#f08c00', '#1c7ed6', '#e64980', '#212529', '#0ca678', '#f8f9fa'];

/* Aksesuar kataloğu – p: fiyat (0 = bedava) */
const ACC = {
  top: [
    { id: 'hair', n: 'Saç', i: '💇', p: 0 },
    { id: 'helmet', n: 'Şövalye miğferi', i: '⛑️', p: 20 },
    { id: 'ninja', n: 'Ninja maskesi', i: '🥷', p: 25 },
    { id: 'mask', n: 'Kahraman maskesi', i: '🦸', p: 20 },
    { id: 'hood', n: 'Okçu kapüşonu', i: '🧝', p: 20 },
    { id: 'leaf', n: 'Yaprak tacı', i: '🌿', p: 25 },
    { id: 'wizard', n: 'Büyücü şapkası', i: '🧙', p: 35 },
    { id: 'crown', n: 'Altın taç', i: '👑', p: 60 },
    { id: 'shark', n: 'Köpekbalığı başlığı', i: '🦈', p: 45 },
    { id: 'dino', n: 'Dinozor başlığı', i: '🦖', p: 45 },
    { id: 'dragon', n: 'Ejderha başlığı', i: '🐉', p: 70 },
    { id: 'unicorn', n: 'Tek boynuz', i: '🦄', p: 70 }
  ],
  prop: [
    { id: 'sword', n: 'Kılıç', i: '🗡️', p: 0 },
    { id: 'shield', n: 'Kalkan', i: '🛡️', p: 15 },
    { id: 'club', n: 'Sopa', i: '🏏', p: 15 },
    { id: 'bow', n: 'Yay', i: '🏹', p: 20 },
    { id: 'wand', n: 'Yıldız asa', i: '🪄', p: 20 },
    { id: 'spear', n: 'Mızrak', i: '🔱', p: 25 },
    { id: 'sai', n: 'Sai', i: '🥢', p: 25 },
    { id: 'bo', n: 'Bo sopası', i: '🥋', p: 25 },
    { id: 'shuriken', n: 'Yıldız bıçak', i: '✴️', p: 25 },
    { id: 'fan', n: 'Rüzgâr yelpazesi', i: '🪭', p: 30 },
    { id: 'hammer', n: 'Çekiç', i: '🔨', p: 30 },
    { id: 'bolt', n: 'Şimşek', i: '⚡', p: 30 },
    { id: 'claw', n: 'Pençe', i: '🐾', p: 30 },
    { id: 'trident', n: 'Üç dişli mızrak', i: '🔱', p: 35 },
    { id: 'orbstaff', n: 'Kristal asa', i: '🔮', p: 35 },
    { id: 'starshield', n: 'Yıldız kalkanı', i: '⭐', p: 50 },
    { id: 'firesword', n: 'Ateş kılıcı', i: '🔥', p: 60 }
  ],
  cape: [
    { id: 'none', n: 'Pelerinsiz', i: '🚫', p: 0 },
    { id: 'cape', n: 'Pelerin', i: '🧣', p: 25 }
  ],
  emblem: [
    { id: 'none', n: 'Amblemsiz', i: '⚪', p: 0 },
    { id: 'flame', n: 'Ateş amblemi', i: '🔥', p: 15 },
    { id: 'snow', n: 'Buz amblemi', i: '❄️', p: 15 },
    { id: 'bolt', n: 'Şimşek amblemi', i: '⚡', p: 15 },
    { id: 'drop', n: 'Su amblemi', i: '💧', p: 15 },
    { id: 'swirl', n: 'Rüzgâr amblemi', i: '🌀', p: 15 }
  ]
};
const ACC_TABS = [
  { k: 'look', n: 'Görünüş', i: '🙂' }, { k: 'top', n: 'Başlık', i: '⛑️' }, { k: 'clothes', n: 'Kıyafet', i: '👕' },
  { k: 'prop', n: 'Silah', i: '🗡️' }, { k: 'cape', n: 'Pelerin', i: '🧣' }
];

const CUSTOM_DEF = () => ({ name: '', skin: SKINS[1], hair: HAIRS[1], top: 'hair', outfit: CLOTHES[0], outfit2: '#ffd23f', prop: 'sword', cape: 'none', capeC: '#e03131', emblem: 'none' });
function customCfg() { return Object.assign(CUSTOM_DEF(), (App.S && App.S.custom) || {}); }

/* heroart.js bu fonksiyonla özel kahramanın çizim ayarlarını alır */
function customArt() {
  const c = customCfg();
  const a = { skin: c.skin, hair: c.hair, top: c.top, outfit: c.outfit, outfit2: c.outfit2, prop: c.prop, mask: c.outfit2, hood: c.outfit, hat: c.outfit, mane: c.hair, plume: c.outfit2 };
  if (c.cape === 'cape') a.cape = c.capeC;
  if (c.top === 'ninja' && c.emblem !== 'none') a.emblem = c.emblem;
  if (c.top === 'wizard') a.beard = '#f2f2f2';
  return a;
}
function customHero() {
  const c = customCfg(), n = (App.S && App.S.acc ? App.S.acc.length : 0);
  return { e: 'custom', g: 'custom', n: c.name || 'Benim Kahramanım', t: 'Kendi Tasarımın', r: n >= 8 ? 'legend' : n >= 4 ? 'epic' : n >= 1 ? 'rare' : 'common',
    p: 0, c: [c.outfit, shade(c.outfit, -0.4)], s: [Math.min(10, 5 + (n >> 1)), Math.min(10, 6 + (n >> 2)), Math.min(10, 6 + (n >> 2))] };
}
const owns = (cat, id) => { const it = ACC[cat].find(x => x.id === id); return !it || !it.p || (App.S.acc || []).includes(cat + ':' + id); };

function renderCreator(tab = 'look') {
  const S = App.S;
  if (!S.acc) S.acc = [];
  const c = customCfg();
  const sw = (key, list) => `<div class="swatches">${list.map(col => `<button class="sw ${c[key] === col ? 'on' : ''}" data-k="${key}" data-v="${col}" style="background:${col}" aria-label="${col}"></button>`).join('')}</div>`;
  const grid = cat => `<div class="accgrid">${ACC[cat].map(it => {
    const own = owns(cat, it.id), on = c[cat] === it.id;
    return `<button class="acc ${on ? 'on' : ''} ${own ? '' : 'lock'}" data-cat="${cat}" data-id="${it.id}"><span class="ai">${it.i}</span><b>${it.n}</b><small>${on ? 'Kuşanıldı ✓' : own ? 'Kuşan' : '🪙 ' + it.p}</small></button>`;
  }).join('')}</div>`;
  let body = '';
  if (tab === 'look') body = `<label class="lbl">Ten rengi</label>${sw('skin', SKINS)}<label class="lbl">Saç rengi</label>${sw('hair', HAIRS)}
    <label class="lbl" for="cn">Kahramanının adı</label><input id="cn" class="inp" maxlength="16" value="${esc(c.name)}" placeholder="Benim Kahramanım">`;
  if (tab === 'top') body = grid('top') + (c.top === 'ninja' ? `<label class="lbl">Ninja amblemi</label>${grid('emblem')}` : '');
  if (tab === 'clothes') body = `<label class="lbl">Kıyafet rengi</label>${sw('outfit', CLOTHES)}<label class="lbl">Kemer ve süs rengi</label>${sw('outfit2', ['#ffd23f', ...CLOTHES])}`;
  if (tab === 'prop') body = grid('prop');
  if (tab === 'cape') body = grid('cape') + (c.cape === 'cape' ? `<label class="lbl">Pelerin rengi</label>${sw('capeC', CLOTHES)}` : '');
  const h = customHero();
  appEl().innerHTML = subbar('Kahramanını Yap') + `<main class="pad creator">
    <div class="cr-top">
      <div class="cr-prev">${heroBadge('custom', 'xl', 'float')}<b class="hn">${esc(h.n)}</b><span class="rar r-${h.r}">${RARITY[h.r].icon} ${RARITY[h.r].name}</span></div>
      <div class="cr-side"><p class="lead">Aksesuar topladıkça kahramanın güçlenir! (${(S.acc || []).length} aksesuar)</p>
        <button class="btn ok" id="cuse">${S.avatar === 'custom' ? '✓ Kahramanım bu' : '⚔️ Bu kahramanı kullan'}</button></div>
    </div>
    <nav class="tabs">${ACC_TABS.map(t => `<button class="tab ${t.k === tab ? 'on' : ''}" data-tab="${t.k}">${t.i} ${t.n}</button>`).join('')}</nav>
    <div class="panel">${body}</div>
  </main>`;
  const set = (k, v) => { S.custom = Object.assign(customCfg(), { [k]: v }); App.save(); Sound.play('tap'); renderCreator(tab); };
  $$('.tab').forEach(b => b.onclick = () => { Sound.play('tap'); renderCreator(b.dataset.tab); });
  $$('.sw').forEach(b => b.onclick = () => set(b.dataset.k, b.dataset.v));
  const cn = $('#cn'); if (cn) cn.onchange = e => { S.custom = Object.assign(customCfg(), { name: e.target.value.trim().slice(0, 16) }); App.save(); renderCreator(tab); };
  $$('.acc').forEach(b => b.onclick = () => {
    const cat = b.dataset.cat, it = ACC[cat].find(x => x.id === b.dataset.id);
    if (owns(cat, it.id)) { set(cat, it.id); return; }
    if (S.coins < it.p) { Sound.play('no'); toast(`🪙 ${it.p - S.coins} altın daha lazım. Ders yaparak altın kazan!`); return; }
    Modal.open(`<div class="acc-big">${it.i}</div><h2>${it.n}</h2><p>🪙 ${it.p} altın harcanacak.</p>
      <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn ok" id="abuy">Satın al</button></div>`, m => {
      $('#abuy', m).onclick = () => {
        S.coins -= it.p; S.acc.push(cat + ':' + it.id); App.save(); Modal.close(); Sound.play('coin'); confetti(); set(cat, it.id);
      };
    });
  });
  $('#cuse').onclick = () => {
    S.custom = customCfg();
    if (!S.avatars.includes('custom')) S.avatars.push('custom');
    S.avatar = 'custom'; App.save(); Sound.play('win'); toast('⚔️ Kahramanın hazır!'); renderCreator(tab);
  };
}
