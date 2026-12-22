'use strict';
/* =========================================================
   Elif – Karakter oluşturucu: kendi kahramanını ya da robotunu yap,
   aksesuarları altınla satın al ve kuşan. Her seçenek, kahramanın
   üzerinde nasıl duracağını gösteren küçük bir çizimle sunulur.
   ========================================================= */

const SKINS = ['#fde3cf', '#f8d7c0', '#f5c9a0', '#e9b48a', '#d9a77c', '#b9805a', '#8d5a3b', '#6b4226'];
const HAIRS = ['#2b1d12', '#5b3a1e', '#8b5a2b', '#e2b13c', '#f4e3a1', '#c0392b', '#e8590c', '#495057', '#f8f9fa', '#4dabf7', '#f783ac', '#69db7c'];
const EYES = ['#1b1530', '#5b3a1e', '#1c7ed6', '#2f9e44', '#7048e8', '#868e96'];
const CLOTHES = ['#5b7cfa', '#1c7ed6', '#15aabf', '#0ca678', '#2f9e44', '#94d82d', '#fab005', '#f08c00', '#e03131', '#e64980', '#be4bdb', '#7048e8', '#212529', '#868e96', '#f8f9fa', '#8d5524'];
const METALS = ['#adb5bd', '#ced4da', '#fab005', '#f59f00', '#e03131', '#f06595', '#7048e8', '#4263eb', '#1c7ed6', '#12b886', '#5c940d', '#343a40'];
const LIGHTS = ['#3ee6ff', '#66d9e8', '#69db7c', '#ffd43b', '#ff922b', '#ff6b6b', '#f783ac', '#b197fc'];
/* Kart arka planları (üst, alt renk) */
const BGS = [['#4facfe', '#1e3c72'], ['#ff512f', '#b3122e'], ['#56ab2f', '#134e1a'], ['#f7971e', '#a83d00'], ['#8e2de2', '#2b0a5c'],
  ['#f953c6', '#7b1fa2'], ['#00c6ff', '#003d73'], ['#434343', '#0f0f1a'], ['#ffd200', '#8a5a00'], ['#ff9a9e', '#7f00ff'], ['#a8e063', '#1f5c10'], ['#bdc3c7', '#2c3e50']];

/* Aksesuar kataloğu – p: fiyat (0 = bedava) */
const ACC = {
  hairStyle: [
    { id: 'classic', n: 'Kısa', p: 0 }, { id: 'spiky', n: 'Diken diken', p: 0 }, { id: 'long', n: 'Uzun', p: 0 },
    { id: 'curly', n: 'Kıvırcık', p: 10 }, { id: 'bun', n: 'Topuz', p: 10 }, { id: 'bald', n: 'Kel', p: 0 }
  ],
  mouth: [
    { id: 'grin', n: 'Kararlı', p: 0 }, { id: 'smile', n: 'Gülümseme', p: 0 }, { id: 'smirk', n: 'Kurnaz', p: 0 }, { id: 'roar', n: 'Savaş çığlığı', p: 10 }
  ],
  top: [
    { id: 'hair', n: 'Başlıksız', p: 0 },
    { id: 'cap', n: 'Şapka', p: 15 },
    { id: 'helmet', n: 'Şövalye miğferi', p: 20 },
    { id: 'mask', n: 'Kahraman maskesi', p: 20 },
    { id: 'hood', n: 'Okçu kapüşonu', p: 20 },
    { id: 'ninja', n: 'Ninja maskesi', p: 25 },
    { id: 'pirate', n: 'Korsan bandanası', p: 25 },
    { id: 'leaf', n: 'Yaprak tacı', p: 25 },
    { id: 'wizard', n: 'Büyücü şapkası', p: 35 },
    { id: 'viking', n: 'Viking miğferi', p: 40 },
    { id: 'shark', n: 'Köpekbalığı başlığı', p: 45 },
    { id: 'dino', n: 'Dinozor başlığı', p: 45 },
    { id: 'samurai', n: 'Samuray miğferi', p: 50 },
    { id: 'crown', n: 'Altın taç', p: 60 },
    { id: 'astronaut', n: 'Uzay kaskı', p: 60 },
    { id: 'dragon', n: 'Ejderha başlığı', p: 70 },
    { id: 'unicorn', n: 'Tek boynuz', p: 70 }
  ],
  face: [
    { id: 'none', n: 'Yok', p: 0 },
    { id: 'glasses', n: 'Gözlük', p: 10 },
    { id: 'paint', n: 'Savaş boyası', p: 15 },
    { id: 'eyepatch', n: 'Göz bandı', p: 15 },
    { id: 'mustache', n: 'Bıyık', p: 15 },
    { id: 'sunglasses', n: 'Güneş gözlüğü', p: 20 },
    { id: 'beard', n: 'Sakal', p: 20 }
  ],
  prop: [
    { id: 'sword', n: 'Kılıç', p: 0 },
    { id: 'shield', n: 'Kalkan', p: 15 },
    { id: 'club', n: 'Sopa', p: 15 },
    { id: 'bow', n: 'Yay', p: 20 },
    { id: 'wand', n: 'Yıldız asa', p: 20 },
    { id: 'spear', n: 'Mızrak', p: 25 },
    { id: 'sai', n: 'Sai', p: 25 },
    { id: 'bo', n: 'Bo sopası', p: 25 },
    { id: 'shuriken', n: 'Yıldız bıçak', p: 25 },
    { id: 'fan', n: 'Rüzgâr yelpazesi', p: 30 },
    { id: 'scimitar', n: 'Pala', p: 30 },
    { id: 'hammer', n: 'Çekiç', p: 30 },
    { id: 'bolt', n: 'Şimşek', p: 30 },
    { id: 'claw', n: 'Pençe', p: 30 },
    { id: 'axe', n: 'Balta', p: 35 },
    { id: 'trident', n: 'Üç dişli mızrak', p: 35 },
    { id: 'orbstaff', n: 'Kristal asa', p: 35 },
    { id: 'katana', n: 'Katana', p: 45 },
    { id: 'starshield', n: 'Yıldız kalkanı', p: 50 },
    { id: 'blaster', n: 'Lazer tabancası', p: 55 },
    { id: 'firesword', n: 'Ateş kılıcı', p: 60 }
  ],
  cape: [
    { id: 'none', n: 'Pelerinsiz', p: 0 },
    { id: 'cape', n: 'Pelerin', p: 25 }
  ],
  emblem: [
    { id: 'none', n: 'Amblemsiz', p: 0 },
    { id: 'star', n: 'Yıldız', p: 10 }, { id: 'heart', n: 'Kalp', p: 10 }, { id: 'shield', n: 'Kalkan', p: 10 },
    { id: 'flame', n: 'Ateş', p: 15 }, { id: 'snow', n: 'Buz', p: 15 }, { id: 'bolt', n: 'Şimşek', p: 15 },
    { id: 'drop', n: 'Su', p: 15 }, { id: 'swirl', n: 'Rüzgâr', p: 15 }, { id: 'rock', n: 'Toprak', p: 15 },
    { id: 'moon', n: 'Ay', p: 15 }, { id: 'sun', n: 'Güneş', p: 15 },
    { id: 'letter', n: 'Harf amblemi', p: 20 }
  ],
  // Robot parçaları
  head: [
    { id: 'box', n: 'Kutu kafa', p: 0 }, { id: 'round', n: 'Yuvarlak kafa', p: 0 }, { id: 'dome', n: 'Kubbe kafa', p: 15 },
    { id: 'tv', n: 'Ekran kafa', p: 25 }, { id: 'pilot', n: 'Pilot kokpiti', p: 40 }
  ],
  eyes: [
    { id: 'dual', n: 'İki göz', p: 0 }, { id: 'mono', n: 'Tek göz', p: 10 }, { id: 'visor', n: 'Vizör', p: 15 }, { id: 'screen', n: 'Gülen ekran', p: 20 }
  ],
  ant: [
    { id: 'none', n: 'Antensiz', p: 0 }, { id: 'ball', n: 'Anten', p: 0 }, { id: 'double', n: 'Çift anten', p: 10 }, { id: 'dish', n: 'Çanak anten', p: 15 }
  ],
  legs: [
    { id: 'legs', n: 'Robot bacak', p: 0 }, { id: 'tracks', n: 'Tank paleti', p: 30 }, { id: 'jet', n: 'Jet motoru', p: 45 }
  ],
  arm: [
    { id: 'claw', n: 'Kıskaç', p: 0 }, { id: 'hammer', n: 'Çekiç kol', p: 20 }, { id: 'cannon', n: 'Lazer topu', p: 30 },
    { id: 'drill', n: 'Matkap', p: 30 }, { id: 'saw', n: 'Testere', p: 35 }, { id: 'magnet', n: 'Mıknatıs', p: 35 }, { id: 'rocket', n: 'Roketatar', p: 50 }
  ],
  crown: [
    { id: 'no', n: 'Taçsız', p: 0 }, { id: 'yes', n: 'Robot tacı', p: 40 }
  ]
};

const TABS = {
  human: [
    { k: 'look', n: 'Görünüş', i: '🙂' }, { k: 'top', n: 'Başlık', i: '⛑️' }, { k: 'face', n: 'Yüz', i: '🕶️' },
    { k: 'clothes', n: 'Kıyafet', i: '👕' }, { k: 'prop', n: 'Silah', i: '🗡️' }, { k: 'cape', n: 'Pelerin', i: '🦸' }, { k: 'bg', n: 'Arka plan', i: '🎨' }
  ],
  robot: [
    { k: 'rcolor', n: 'Renkler', i: '🎨' }, { k: 'head', n: 'Kafa', i: '🤖' }, { k: 'legs', n: 'Bacaklar', i: '🦿' },
    { k: 'arm', n: 'Silah', i: '🦾' }, { k: 'remblem', n: 'Amblem', i: '⭐' }, { k: 'bg', n: 'Arka plan', i: '🖼️' }
  ]
};

const CUSTOM_DEF = () => ({
  type: 'human', name: '', bg: 0,
  skin: SKINS[2], hair: HAIRS[1], hairStyle: 'classic', eyeC: EYES[0], mouth: 'grin', top: 'hair', face: 'none',
  outfit: CLOTHES[0], outfit2: '#ffd23f', shoe: '#3a2d4f', prop: 'sword', cape: 'none', capeC: '#e03131', emblem: 'none', letter: 'ba',
  rbody: METALS[0], racc: LIGHTS[0], head: 'box', eyes: 'dual', ant: 'ball', legs: 'legs', arm: 'claw', crown: 'no', remblem: 'none'
});
function customCfg() { return Object.assign(CUSTOM_DEF(), (App.S && App.S.custom) || {}); }

function emblemKind(id, c) {
  if (!id || id === 'none') return null;
  if (id === 'letter') return 'ar:' + ((typeof LBY !== 'undefined' && LBY[c.letter]) ? LBY[c.letter].ch : 'ب');
  return id;
}

/* Ayarlardan çizim ayarları (heroart.js) */
function artFromCfg(c) {
  if (c.type === 'robot') {
    return { kind: 'robot', body: c.rbody, acc: c.racc, head: c.head, eyes: c.eyes, ant: c.ant, legs: c.legs, arm: c.arm,
      skin: c.skin, hair: c.hair, crown: c.crown === 'yes', chest: emblemKind(c.remblem, c) };
  }
  const a = { skin: c.skin, hair: c.hair, hairStyle: c.hairStyle, eyeC: c.eyeC, mouth: c.mouth, top: c.top, face: c.face === 'none' ? null : c.face,
    outfit: c.outfit, outfit2: c.outfit2, shoe: c.shoe, prop: c.prop, mask: c.outfit2, hood: c.outfit, hat: c.outfit, mane: c.hair, plume: c.outfit2, bandana: c.outfit2 };
  if (c.cape === 'cape') a.cape = c.capeC;
  const em = emblemKind(c.emblem, c);
  if (em) { if (c.top === 'ninja') a.emblem = em; else a.chest = em; }
  if (c.top === 'wizard' && c.face !== 'beard') a.beard = '#f2f2f2';
  return a;
}
/* heroart.js bu fonksiyonla özel kahramanın çizim ayarlarını alır */
function customArt() { return artFromCfg(customCfg()); }

function customHero() {
  const c = customCfg(), n = (App.S && App.S.acc ? App.S.acc.length : 0);
  const bg = BGS[c.bg] || BGS[0];
  return { e: 'custom', g: 'custom', n: c.name || (c.type === 'robot' ? 'Benim Robotum' : 'Benim Kahramanım'), t: 'Kendi Tasarımın',
    r: n >= 10 ? 'legend' : n >= 5 ? 'epic' : n >= 1 ? 'rare' : 'common',
    p: 0, c: bg, s: [Math.min(10, 5 + (n >> 1)), Math.min(10, 6 + (n >> 2)), Math.min(10, 6 + (n >> 2))] };
}
const owns = (cat, id) => { const it = (ACC[cat] || []).find(x => x.id === id); return !it || !it.p || (App.S.acc || []).includes(cat + ':' + id); };
// Bazı kategoriler aynı ayara yazılır (robot amblemi → remblem, ama satın alma 'emblem' ile ortak)
const CAT_KEY = { remblem: 'remblem' };
const BUY_CAT = { remblem: 'emblem' };
const LIST_OF = { remblem: 'emblem' };

let crTab = null;
function renderCreator(tab) {
  const S = App.S;
  if (!S.acc) S.acc = [];
  const c = customCfg();
  const tabs = TABS[c.type] || TABS.human;
  if (!tab || !tabs.some(t => t.k === tab)) tab = (crTab && tabs.some(t => t.k === crTab)) ? crTab : tabs[0].k;
  crTab = tab;

  const thumb = (cfg, crop) => heroSVG({ e: 'thumb', art: artFromCfg(cfg) }, crop);
  const sw = (key, list, label) => `<label class="lbl">${label}</label><div class="swatches">${list.map(col =>
    `<button class="sw ${c[key] === col ? 'on' : ''}" data-k="${key}" data-v="${col}" style="--c:${col}" aria-label="${label}"></button>`).join('')}</div>`;
  const grid = (cat, label, crop = true) => {
    const list = ACC[LIST_OF[cat] || cat], key = CAT_KEY[cat] || cat, buy = BUY_CAT[cat] || cat;
    return `${label ? `<label class="lbl">${label}</label>` : ''}<div class="accgrid">${list.map(it => {
      const own = owns(buy, it.id), on = c[key] === it.id;
      return `<button class="acc ${on ? 'on' : ''} ${own ? '' : 'lock'}" data-cat="${cat}" data-id="${it.id}">
        <span class="at">${thumb(Object.assign({}, c, { [key]: it.id }), crop)}</span>${own ? '' : '<span class="lk">🔒</span>'}
        <b>${it.n}</b><small>${on ? 'Kuşanıldı ✓' : own ? 'Kuşan' : '🪙 ' + it.p}</small></button>`;
    }).join('')}</div>`;
  };
  const letterRow = key => (c[key] === 'letter') ? `<label class="lbl">Amblemdeki harf</label><div class="ltrrow" dir="rtl">${LETTERS.map(L =>
    `<button class="ltr ${c.letter === L.id ? 'on' : ''}" data-letter="${L.id}">${arHtml(L.ch, 'md')}</button>`).join('')}</div>` : '';

  let body = '';
  switch (tab) {
    case 'look':
      body = sw('skin', SKINS, 'Ten rengi') + sw('hair', HAIRS, 'Saç rengi') + grid('hairStyle', 'Saç modeli') + sw('eyeC', EYES, 'Göz rengi') + grid('mouth', 'Yüz ifadesi') +
        `<label class="lbl" for="cn">Kahramanının adı</label><input id="cn" class="inp" maxlength="16" value="${esc(c.name)}" placeholder="Benim Kahramanım">`;
      break;
    case 'top': body = grid('top'); break;
    case 'face': body = grid('face'); break;
    case 'clothes':
      body = sw('outfit', CLOTHES, 'Kıyafet rengi') + sw('outfit2', ['#ffd23f', ...CLOTHES], 'Kemer ve süs rengi') + sw('shoe', ['#3a2d4f', '#212529', '#5c3310', '#868e96', '#e03131', '#1c7ed6', '#f8f9fa'], 'Ayakkabı rengi') +
        grid('emblem', c.top === 'ninja' ? 'Amblem (ninja alnında)' : 'Göğüs amblemi', c.top === 'ninja') + letterRow('emblem');
      break;
    case 'prop': body = grid('prop', '', false); break;
    case 'cape': body = grid('cape', '', false) + (c.cape === 'cape' ? sw('capeC', CLOTHES, 'Pelerin rengi') : ''); break;
    case 'rcolor':
      body = sw('rbody', METALS, 'Gövde rengi') + sw('racc', LIGHTS, 'Işık ve parça rengi') +
        `<label class="lbl" for="cn">Robotunun adı</label><input id="cn" class="inp" maxlength="16" value="${esc(c.name)}" placeholder="Benim Robotum">`;
      break;
    case 'head':
      body = grid('head', 'Kafa') + (c.head === 'pilot' ? sw('skin', SKINS, 'Pilotun ten rengi') + sw('hair', HAIRS, 'Pilotun saç rengi') : grid('eyes', 'Gözler')) + grid('ant', 'Anten') + grid('crown', 'Taç');
      break;
    case 'legs': body = grid('legs', '', false); break;
    case 'arm': body = grid('arm', '', false); break;
    case 'remblem': body = grid('remblem', 'Göğüs amblemi', false) + letterRow('remblem'); break;
    case 'bg':
      body = `<label class="lbl">Kart arka planı</label><div class="bggrid">${BGS.map((b, i) =>
        `<button class="bgo ${c.bg === i ? 'on' : ''}" data-bg="${i}" style="--h1:${b[0]};--h2:${b[1]}"></button>`).join('')}</div>`;
      break;
  }

  const h = customHero();
  const accN = (S.acc || []).length;
  appEl().innerHTML = subbar(c.type === 'robot' ? 'Robotunu Yap' : 'Kahramanını Yap') + `<main class="pad creator">
    <div class="cr-wrap">
      <section class="cr-stage" style="--h1:${h.c[0]};--h2:${h.c[1]}">
        <span class="cr-rays"></span>
        <div class="cr-big live">${heroSVG(h)}</div>
        <div class="cr-info">
          <b class="hn">${esc(h.n)}</b>
          <span class="rar r-${h.r}">${RARITY[h.r].icon} ${RARITY[h.r].name}</span>
          <span class="hpow">⚡ ${h.s.reduce((x, y) => x + y, 0) * 10} GÜÇ</span>
        </div>
        <small class="cr-tip">${accN} aksesuar · 5 aksesuarla Epik, 10 aksesuarla Efsanevi!</small>
      </section>
      <section class="cr-side">
        <div class="cr-type">
          <button class="${c.type === 'human' ? 'on' : ''}" data-type="human">🧒 Kahraman</button>
          <button class="${c.type === 'robot' ? 'on' : ''}" data-type="robot">🤖 Robot</button>
        </div>
        <div class="cr-acts">
          <button class="btn yel" id="crand">🎲 Rastgele</button>
          <button class="btn ok" id="cuse">${S.avatar === 'custom' ? '✓ Kahramanım bu' : '⚔️ Bunu kullan'}</button>
        </div>
        <nav class="tabs">${tabs.map(t => `<button class="tab ${t.k === tab ? 'on' : ''}" data-tab="${t.k}">${t.i} ${t.n}</button>`).join('')}</nav>
        <div class="panel">${body}</div>
      </section>
    </div>
  </main>`;

  const save = patch => { S.custom = Object.assign(customCfg(), patch); App.save(); };
  const set = (k, v) => { save({ [k]: v }); Sound.play('tap'); renderCreator(tab); };
  $$('.tab').forEach(b => b.onclick = () => { Sound.play('tap'); renderCreator(b.dataset.tab); });
  $$('.sw').forEach(b => b.onclick = () => set(b.dataset.k, b.dataset.v));
  $$('.bgo').forEach(b => b.onclick = () => set('bg', +b.dataset.bg));
  $$('.ltr').forEach(b => b.onclick = () => { Voice.ar(LBY[b.dataset.letter].arName); set('letter', b.dataset.letter); });
  $$('[data-type]').forEach(b => b.onclick = () => { if (c.type === b.dataset.type) return; save({ type: b.dataset.type }); Sound.play('pop'); crTab = null; renderCreator(); });
  const cn = $('#cn'); if (cn) cn.onchange = e => { save({ name: e.target.value.trim().slice(0, 16) }); renderCreator(tab); };
  $$('.acc').forEach(b => b.onclick = () => {
    const cat = b.dataset.cat, key = CAT_KEY[cat] || cat, buy = BUY_CAT[cat] || cat;
    const it = ACC[LIST_OF[cat] || cat].find(x => x.id === b.dataset.id);
    if (owns(buy, it.id)) { set(key, it.id); return; }
    if (S.coins < it.p) { Sound.play('no'); toast(`🪙 ${it.p - S.coins} altın daha lazım. Ders yaparak altın kazan!`); return; }
    const prev = Object.assign({}, c, { [key]: it.id });
    Modal.open(`<div class="acc-big">${heroSVG({ e: 'thumb', art: artFromCfg(prev) })}</div><h2>${it.n}</h2><p>🪙 ${it.p} altın harcanacak.</p>
      <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn ok" id="abuy">Satın al</button></div>`, m => {
      $('#abuy', m).onclick = () => {
        S.coins -= it.p; S.acc.push(buy + ':' + it.id); App.save(); Modal.close(); Sound.play('coin'); confetti(); set(key, it.id);
      };
    });
  });
  // Rastgele: yalnızca sahip olunan parçalar ve serbest renkler
  $('#crand').onclick = () => {
    const pick = a => a[Math.random() * a.length | 0];
    const ownIds = cat => ACC[cat].filter(it => owns(cat, it.id)).map(it => it.id);
    const r = c.type === 'robot'
      ? { rbody: pick(METALS), racc: pick(LIGHTS), head: pick(ownIds('head')), eyes: pick(ownIds('eyes')), ant: pick(ownIds('ant')), legs: pick(ownIds('legs')), arm: pick(ownIds('arm')), remblem: pick(ownIds('emblem')), skin: pick(SKINS), hair: pick(HAIRS), bg: Math.random() * BGS.length | 0 }
      : { skin: pick(SKINS), hair: pick(HAIRS), hairStyle: pick(ownIds('hairStyle')), eyeC: pick(EYES), mouth: pick(ownIds('mouth')), top: pick(ownIds('top')), face: pick(ownIds('face')),
        outfit: pick(CLOTHES), outfit2: pick(['#ffd23f', ...CLOTHES]), prop: pick(ownIds('prop')), emblem: pick(ownIds('emblem')), capeC: pick(CLOTHES), bg: Math.random() * BGS.length | 0 };
    if (r.remblem === 'letter' || r.emblem === 'letter') r.letter = pick(LETTERS).id;
    save(r); Sound.play('pop'); renderCreator(tab);
  };
  $('#cuse').onclick = () => {
    S.custom = customCfg();
    if (!S.avatars.includes('custom')) S.avatars.push('custom');
    S.avatar = 'custom'; App.save(); Sound.play('win'); toast(c.type === 'robot' ? '🤖 Robotun hazır!' : '⚔️ Kahramanın hazır!'); renderCreator(tab);
  };
}
