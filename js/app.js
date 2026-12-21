'use strict';
/* =========================================================
   Elif – Uygulama: durum, ekranlar, ders akışı ve ödüller
   ========================================================= */

const STORE_KEY = 'elif-progress-v1';     // anahtar hiç değişmez: yeni sürümler eski kaydı okur
const BACKUP_KEY = 'elif-progress-prev';   // son sağlam kaydın kopyası
const SAVE_VER = 2;
const DEF = () => ({
  ver: SAVE_VER,
  name: '', avatar: '🤺', coins: 0, coinsTotal: 0, stars: {}, stickers: [],
  avatars: AVATARS.filter(a => !a.p).map(a => a.e), badges: [],
  streak: { count: 0, last: '' }, traced: 0, unlockAll: false,
  mastery: {}, opened: [], pages: [], acc: [], custom: null, dragons: ['ember'], dragon: 'ember',
  settings: { sfx: true, voiceTr: true, rate: 0.8 }
});

/* v1 kayıtlarındaki ders sırası (yeni dersler araya girmeden önceki hali) */
const V1_ORDER = ['s1l1', 's1l2', 's1l3', 's1l4', 's1l5', 's1l6', 's1l7', 's1r', 's2l1', 's2l2', 's2l3', 's2l4',
  's3l1', 's3l2', 's3l3', 's3l4', 's3l5', 's4l1', 's4l2', 's4l3', 's4l4', 's4l5', 's5l1', 's5l2', 's5l3', 's6l1', 's6l2'];

function migrate(S) {
  if ((S.ver || 1) < 2) {
    // Eskiden açık olan dersler açık kalır
    const open = new Set();
    V1_ORDER.forEach((id, i) => { if (i === 0 || S.stars[id] || S.stars[V1_ORDER[i - 1]]) open.add(id); });
    S.opened = [...new Set([...(S.opened || []), ...open])];
    // Bitirilmiş harf derslerinin harfleri "tekrar edilecek" olarak başlar (silinmez)
    STAGES[0].lessons.filter(l => l.type === 'letters' && S.stars[l.id]).forEach(l => l.letters.forEach(id => {
      if (!S.mastery[id]) S.mastery[id] = { p: 60, d: [], t: Date.now() };
    }));
    S.ver = 2;
  }
  return S;
}

const App = {
  S: null,
  load() {
    let txt = null;
    try { txt = localStorage.getItem(STORE_KEY); } catch (e) { /* yok say */ }
    let raw = null;
    try { raw = JSON.parse(txt || 'null'); } catch (e) {
      // Bozuk kayıt silinmez: ayrı bir anahtara saklanır, son sağlam kopyaya dönülür
      try { localStorage.setItem('elif-progress-broken-' + Date.now(), txt); } catch (er) { /* yok say */ }
      try { raw = JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null'); } catch (er) { raw = null; }
    }
    if (!raw) { try { raw = JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null'); } catch (e) { raw = null; } }
    try {
      const d = DEF();
      this.S = Object.assign(d, raw || {});
      this.S.settings = Object.assign(DEF().settings, (raw && raw.settings) || {});
      ['stars', 'mastery'].forEach(k => { if (!this.S[k] || typeof this.S[k] !== 'object') this.S[k] = {}; });
      ['stickers', 'avatars', 'badges', 'opened', 'pages', 'acc', 'dragons'].forEach(k => { if (!Array.isArray(this.S[k])) this.S[k] = []; });
      // Yeni sürümle gelen ücretsiz kahramanlar herkese açık
      AVATARS.filter(h => !h.p).forEach(h => { if (!this.S.avatars.includes(h.e)) this.S.avatars.push(h.e); });
      if (raw) { this.S.ver = raw.ver || 1; migrate(this.S); } else this.S.ver = SAVE_VER;
      // Eski karakterleri yeni kahramanlara taşı
      const valid = new Set([...HEROES.map(h => h.e), ...(this.S.custom ? ['custom'] : [])]);
      this.S.avatars = [...new Set([...HEROES.filter(h => !h.p).map(h => h.e), ...this.S.avatars.filter(e => valid.has(e))])];
      if (!this.S.avatars.includes(this.S.avatar)) this.S.avatar = this.S.avatars[0];
      if (raw && raw.name) { try { localStorage.setItem(BACKUP_KEY, JSON.stringify(raw)); } catch (e) { /* yok say */ } }
    } catch (e) { this.S = DEF(); }
  },
  save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.S)); } catch (e) { /* yok say */ } }
};

/* Yedek kodu: kaydı kopyalanabilir bir metne çevirir (cihaz değişirse geri yüklemek için) */
const Backup = {
  code() { return 'ELIF2:' + btoa(unescape(encodeURIComponent(JSON.stringify(App.S)))); },
  read(code) {
    const m = String(code || '').trim().match(/^ELIF\d:([A-Za-z0-9+/=\s]+)$/);
    if (!m) return null;
    try {
      const o = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/\s/g, '')))));
      return o && typeof o === 'object' && o.stars && typeof o.coins === 'number' ? o : null;
    } catch (e) { return null; }
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const appEl = () => document.getElementById('app');
const esc = U.esc;

/* ---------- Yardımcılar ---------- */
const starsOf = id => App.S.stars[id] || 0;
const totalStars = () => Object.values(App.S.stars).reduce((a, b) => a + b, 0);
/* ---------- Ustalık: bir harf, iki farklı günde ve %80 ile öğrenilmiş sayılır ---------- */
const MASTER_P = 80, MASTER_DAYS = 2, GAIN = 12, LOSS = 20;
const Mastery = {
  get(id) { return App.S.mastery[id] || null; },
  // Unutma eğrisi: 2 günden uzun ara verilirse her gün 4 puan düşer
  eff(id) {
    const m = this.get(id); if (!m) return 0;
    const days = Math.floor((Date.now() - (m.t || 0)) / 864e5);
    return Math.max(0, Math.round(m.p - Math.max(0, days - 2) * 4));
  },
  hit(id) {
    const m = App.S.mastery[id] || (App.S.mastery[id] = { p: 0, d: [], t: 0 });
    m.p = Math.min(100, this.eff(id) + GAIN);
    const t = dayStr(new Date());
    if (!m.d.includes(t)) m.d = m.d.concat(t).slice(-4);
    m.t = Date.now();
  },
  miss(id) {
    const m = App.S.mastery[id] || (App.S.mastery[id] = { p: 0, d: [], t: 0 });
    m.p = Math.max(0, this.eff(id) - LOSS);
    m.t = Date.now();
  },
  ok(id) { const m = this.get(id); return !!m && this.eff(id) >= MASTER_P && m.d.length >= MASTER_DAYS; },
  // Tanışılmış ama henüz öğrenilmemiş ya da unutulmaya başlanmış harfler
  weak() { return LETTERS.filter(L => this.get(L.id) && !this.ok(L.id)); },
  known() { return LETTERS.filter(L => this.get(L.id)); }
};

/* Bu dersten önce öğrenilmiş olması gereken harfler */
function lettersBefore(l) {
  if (l.stage !== STAGES[0]) return [];
  const out = [];
  for (const x of STAGES[0].lessons) { if (x === l) break; if (x.type === 'letters') out.push(...x.letters); }
  return out;
}
function lockReason(l) {
  if (App.S.unlockAll || App.S.opened.includes(l.id) || l.idx === 0) return null;
  const prev = ALL[l.idx - 1];
  if (!starsOf(prev.id)) return { kind: 'prev', prev };
  const weak = lettersBefore(l).filter(id => !Mastery.ok(id)).map(id => LBY[id]);
  if (weak.length) return { kind: 'mastery', weak };
  return null;
}
const isUnlocked = l => !lockReason(l);
const stageDone = st => st.lessons.every(l => starsOf(l.id) > 0);
const lessonById = id => ALL.find(l => l.id === id);

function learnedLetters() {
  if (App.S.unlockAll) return LETTERS.slice();
  const known = Mastery.known();
  const ups = STAGES[0].lessons.filter(l => l.type === 'letters' && starsOf(l.id) > 0).map(l => l.upto);
  const byStars = LETTERS.slice(0, Math.max(0, ...ups));
  const set = new Set([...known, ...byStars].map(L => L.id));
  const out = LETTERS.filter(L => set.has(L.id));
  return out.length >= 4 ? out : LETTERS.slice(0, 4);
}

/* Günlük tekrar dersi: zayıf harfler önce */
function reviewLesson(only) {
  const weak = (only || Mastery.weak()).slice().sort((a, b) => Mastery.eff(a.id) - Mastery.eff(b.id)).slice(0, 5);
  return { id: 'review', type: 'review', name: 'Günlük Tekrar', letters: weak.map(L => L.id), pool: learnedLetters(), review: true };
}

const dayStr = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function streakNow() {
  const s = App.S.streak, t = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
  return (s.last === dayStr(t) || s.last === dayStr(y)) ? s.count : 0;
}
function bumpStreak() {
  const s = App.S.streak, t = dayStr(new Date());
  if (s.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  s.count = s.last === dayStr(y) ? s.count + 1 : 1;
  s.last = t;
}

function addCoins(n) { App.S.coins += n; App.S.coinsTotal += n; }

function grantSticker() {
  const avail = STICKERS.filter(s => !App.S.stickers.includes(s));
  if (!avail.length) return null;
  const s = U.pick(avail);
  App.S.stickers.push(s);
  // Tamamlanan albüm sayfası ödülü
  STICKER_PAGES.forEach((p, i) => {
    if (!App.S.pages.includes(i) && p.s.every(x => App.S.stickers.includes(x))) { App.S.pages.push(i); addCoins(PAGE_BONUS); toast(`📒 "${p.t}" sayfası tamam! +${PAGE_BONUS} altın`); }
  });
  return s;
}

const BADGES = [
  { id: 'first', icon: '🎉', name: 'İlk Adım', desc: 'İlk dersini bitir', test: () => Object.keys(App.S.stars).length >= 1 },
  ...STAGES.map(st => ({
    id: 'stage-' + st.id, icon: st.icon, name: st.badge,
    desc: `"${st.title}" aşamasını bitir`, test: () => stageDone(st)
  })),
  { id: 'master8', icon: '🧠', name: 'Sağlam Hafıza', desc: '8 harfi tam öğren', test: () => LETTERS.filter(L => Mastery.ok(L.id)).length >= 8 },
  { id: 'master28', icon: '👑', name: 'Alfabe Ustası', desc: '28 harfin hepsini tam öğren', test: () => LETTERS.every(L => Mastery.ok(L.id)) },
  { id: 'star30', icon: '⭐', name: 'Yıldız Toplayıcı', desc: '30 yıldız topla', test: () => totalStars() >= 30 },
  { id: 'star75', icon: '🌟', name: 'Süper Yıldız', desc: '75 yıldız topla', test: () => totalStars() >= 75 },
  { id: 'streak3', icon: '🔥', name: 'Ateşli Öğrenci', desc: '3 gün üst üste çalış', test: () => App.S.streak.count >= 3 },
  { id: 'streak7', icon: '🏅', name: 'Haftanın Yıldızı', desc: '7 gün üst üste çalış', test: () => App.S.streak.count >= 7 },
  { id: 'coins', icon: '💰', name: 'Hazine Avcısı', desc: 'Toplam 300 altın kazan', test: () => App.S.coinsTotal >= 300 },
  { id: 'writer', icon: '✍️', name: 'Küçük Hattat', desc: '10 harf yaz', test: () => App.S.traced >= 10 },
  { id: 'sticker', icon: '📒', name: 'Koleksiyoncu', desc: '20 çıkartma topla', test: () => App.S.stickers.length >= 20 },
  { id: 'sticker100', icon: '📚', name: 'Albüm Şampiyonu', desc: '100 çıkartmanın hepsini topla', test: () => App.S.stickers.length >= STICKERS.length }
];

function checkBadges() {
  const out = [];
  BADGES.forEach(b => { if (!App.S.badges.includes(b.id) && b.test()) { App.S.badges.push(b.id); out.push(b); } });
  return out;
}

/* ---------- Kahraman kartları ---------- */
function heroBadge(e, size = 'md', extra = '') {
  const h = heroOf(e);
  return `<span class="hb hb-${size} r-${h.r} ${extra}" style="--h1:${h.c[0]};--h2:${h.c[1]}">
    <span class="hb-bg"></span>${heroSVG(h, size === 'sm')}${size === 'sm' ? '' : '<span class="hb-shine"></span>'}
    ${h.r === 'legend' && size !== 'sm' ? '<span class="hb-spark">✨</span><span class="hb-spark s2">✦</span>' : ''}
  </span>`;
}
function heroStats(h) {
  return `<span class="hstats" style="--h1:${h.c[0]};--h2:${h.c[1]}">${[['💪', 'Güç'], ['⚡', 'Hız'], ['🧠', 'Zekâ']].map(([i, n], k) =>
    `<span class="hs" title="${n}"><em>${i}</em><span class="bar"><i style="width:${h.s[k] * 10}%"></i></span></span>`).join('')}</span>`;
}
function heroCard(h, state) {
  const R = RARITY[h.r];
  return `<button class="hcard r-${h.r} ${state}" data-av="${h.e}" style="--h1:${h.c[0]};--h2:${h.c[1]}">
    <span class="rar">${R.icon} ${R.name}</span>
    ${heroBadge(h.e, 'md')}
    <b class="hn">${h.n}</b><small class="ht">${h.t}</small>
    <span class="hpow">⚡ ${h.s.reduce((x, y) => x + y, 0) * 10} GÜÇ</span>
    ${heroStats(h)}
    <span class="hprice">${state.includes('cur') ? 'Seçili ✓' : state.includes('own') ? 'Seç' : '🪙 ' + h.p}</span>
  </button>`;
}

/* ---------- Arayüz parçaları ---------- */
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2300);
}

function flash(text, cls = '') {
  let p = $('#praise');
  if (!p) { p = document.createElement('div'); p.id = 'praise'; document.body.appendChild(p); }
  p.className = 'praise ' + cls;
  p.textContent = text;
  void p.offsetWidth;
  p.classList.add('show');
  clearTimeout(flash.t);
  flash.t = setTimeout(() => p.classList.remove('show'), 900);
}
const praise = () => flash(U.pick(PRAISE));
const oops = () => flash(U.pick(OOPS), 'bad');

function confetti() {
  const fx = $('#fx'), items = ['🎉', '⭐', '🌟', '🎈', '✨', '🍬', '💫'];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.textContent = U.pick(items);
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = (18 + Math.random() * 22) + 'px';
    s.style.animationDuration = (2.2 + Math.random() * 2) + 's';
    s.style.animationDelay = Math.random() * 0.7 + 's';
    fx.appendChild(s);
    setTimeout(() => s.remove(), 5500);
  }
}

const Modal = {
  el: null,
  open(html, bind) {
    this.close();
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal" role="dialog">${html}</div>`;
    bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('[data-close]')) this.close(); });
    document.body.appendChild(bg);
    this.el = bg;
    if (bind) bind(bg);
  },
  close() { if (this.el) { this.el.remove(); this.el = null; Memo.stop(); Voice.stop(); } }
};

function parentGate(cb) {
  const a = 3 + ((Math.random() * 7) | 0), b = 4 + ((Math.random() * 6) | 0);
  Modal.open(`<h2>👨‍👩‍👧 Ebeveyn Kontrolü</h2><p>Devam etmek için soruyu cevaplayın:</p>
    <p class="gate">${a} × ${b} = ?</p><input class="inp" id="pg" inputmode="numeric" autocomplete="off">
    <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn" id="pgo">Tamam</button></div>`, m => {
    const inp = $('#pg', m); inp.focus();
    const ok = () => {
      if (+inp.value === a * b) { Modal.close(); cb(); }
      else { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); inp.value = ''; }
    };
    $('#pgo', m).onclick = ok;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
  });
}

function topbar() {
  const S = App.S;
  return `<header class="topbar">
    <button class="me" data-go="oduller">${heroBadge(S.avatar, 'sm')}<span class="nm">${esc(S.name)}</span></button>
    <div class="chips"><span class="chip" title="Yıldız">⭐ ${totalStars()}</span><span class="chip" title="Altın">🪙 ${S.coins}</span><span class="chip" title="Gün serisi">🔥 ${streakNow()}</span></div>
  </header>`;
}
function subbar(title) {
  return `<header class="topbar"><button class="x" data-go="" aria-label="Geri">⬅</button><h1 class="ptitle">${title}</h1><span class="chip">🪙 ${App.S.coins}</span></header>`;
}

/* ---------- Yönlendirme ---------- */
function go(h) {
  const target = '#/' + h;
  if (location.hash === target || (h === '' && (location.hash === '' || location.hash === '#/'))) route();
  else location.hash = target;
}

function route() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  Modal.close();
  if (h !== 'ders') { Runner.stop(); Runner.r = null; }
  if (!App.S.name) { renderWelcome(); return; }
  switch (h) {
    case 'alfabe': renderAlphabet(); break;
    case 'park': renderPark(); break;
    case 'oduller': renderRewards(); break;
    case 'ayarlar': renderSettings(); break;
    case 'karakter': renderCreator(); break;
    case 'ders': Runner.mount(); break;
    default: renderHome();
  }
  if (h !== 'ders') window.scrollTo(0, 0);
}

/* ---------- Karşılama ---------- */
function renderWelcome() {
  let av = App.S.avatar;
  const free = HEROES.filter(a => !a.p);
  appEl().innerHTML = `<main class="welcome">
    <div class="logo">${arHtml('أ ب ت', 'xxl')}</div>
    <h1>Elif’e Hoş Geldin!</h1>
    <div class="hero-mini"><span class="mascot">🦉</span><p class="bubble">Ben Bilge Baykuş! Arapça harfleri oyunlarla öğrenip birlikte okumaya başlayacağız.</p></div>
    <div class="panel">
      <label class="lbl" for="nm">Adın ne?</label>
      <input id="nm" class="inp" maxlength="20" placeholder="Adını yaz" autocomplete="off">
      <label class="lbl">⚔️ Kahramanını seç</label>
      <div class="hgrid">${free.map(h => heroCard(h, 'own' + (h.e === av ? ' cur' : ''))).join('')}</div>
      <button class="btn ok big" id="start">Başlayalım! 🚀</button>
    </div>
  </main>`;
  $$('.hcard').forEach(b => b.onclick = () => {
    av = b.dataset.av; Sound.play('coin');
    $$('.hcard').forEach(x => { x.classList.toggle('cur', x === b); x.querySelector('.hprice').textContent = x === b ? 'Seçili ✓' : 'Seç'; });
  });
  $('#start').onclick = () => {
    const name = $('#nm').value.trim() || 'Minik Öğrenci';
    App.S.name = name.slice(0, 20); App.S.avatar = av; App.save();
    Sound.play('win'); Voice.tr(`Merhaba ${App.S.name}! Hadi başlayalım!`);
    go('');
  };
}

/* ---------- Ana sayfa (harita) ---------- */
function stageHtml(st, cur) {
  const done = st.lessons.filter(l => starsOf(l.id)).length;
  return `<section class="stage" style="--c:${st.color}">
    <div class="stage-head"><span class="ic">${st.icon}</span><div class="st-t"><h2>${st.title}</h2><p>${st.desc}</p></div><span class="sp">${done}/${st.lessons.length}</span></div>
    <div class="path">${st.lessons.map(l => {
      const un = isUnlocked(l), s = starsOf(l.id);
      const cls = !un ? 'locked' : (l === cur ? 'current' : (s ? 'done' : ''));
      return `<button class="node ${cls}" data-lesson="${l.id}" aria-label="${esc(l.name)}">
        <span class="disc">${un ? l.label : '🔒'}${s ? '<i class="ck">✓</i>' : ''}</span>
        <span class="st">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span>
        <span class="nt">${l.short}</span></button>`;
    }).join('')}</div>
  </section>`;
}

function masteryBar() {
  const known = Mastery.known();
  if (!known.length) return '';
  const done = LETTERS.filter(L => Mastery.ok(L.id)).length;
  return `<section class="mbar"><h3>🧠 Harf ustalığı <small>${done}/28 harf tam öğrenildi</small></h3>
    <div class="mgrid2" dir="rtl">${LETTERS.map(L => {
      const m = Mastery.get(L.id), e = Mastery.eff(L.id), ok = Mastery.ok(L.id);
      return `<span class="ml ${m ? (ok ? 'ok' : 'w') : 'off'}" title="${L.name}: %${e}">${arHtml(L.ch)}<i style="--p:${m ? e : 0}%"></i></span>`;
    }).join('')}</div></section>`;
}
function reviewCard() {
  const weak = Mastery.weak();
  if (!weak.length) return '';
  return `<section class="review-card"><div><b>🔁 Günlük Tekrar</b><small>Öğrenmen gereken harfler: ${weak.slice(0, 6).map(L => L.name).join(', ')}${weak.length > 6 ? '…' : ''}</small></div>
    <button class="btn ok" id="rev">Tekrar et ▶</button></section>`;
}
function startLesson(l) {
  const why = lockReason(l);
  if (why) {
    Sound.play('no');
    if (why.kind === 'prev') { toast('🔒 Önce "' + why.prev.name + '" dersini bitir!'); return; }
    Modal.open(`<div class="mascot">🦉</div><h2>Önce bu harfleri öğrenelim!</h2>
      <p>Yeni harflere geçmek için önceki harfleri <b>iki farklı günde</b> ve <b>%${MASTER_P}</b> doğrulukla bilmelisin.</p>
      <div class="wk" dir="rtl">${why.weak.map(L => `<span>${arHtml(L.ch, 'lg')}<small>${L.name} · %${Mastery.eff(L.id)}${Mastery.get(L.id) && Mastery.get(L.id).d.length < MASTER_DAYS && Mastery.eff(L.id) >= MASTER_P ? ' · yarın tekrar' : ''}</small></span>`).join('')}</div>
      <div class="row"><button class="btn ghost" data-close>Kapat</button><button class="btn ok" id="rv">🔁 Tekrar et</button></div>`, m => {
      $('#rv', m).onclick = () => { Modal.close(); Runner.start(reviewLesson(why.weak)); };
    });
    return;
  }
  if (!App.S.opened.includes(l.id)) { App.S.opened.push(l.id); App.save(); }
  Sound.play('tap');
  Runner.start(l);
}

function renderHome() {
  const S = App.S;
  const cur = ALL.find(l => isUnlocked(l) && !starsOf(l.id));
  const next = cur || ALL[ALL.length - 1];
  const greet = U.pick([`Merhaba ${S.name}! Bugün ne öğrenelim?`, `Hoş geldin ${S.name}! Hadi başlayalım!`, `Seni gördüğüme çok sevindim ${S.name}!`]);
  appEl().innerHTML = topbar() + `<main>
    <section class="hero">
      <button class="hero-me" data-go="oduller">${heroBadge(S.avatar, 'lg', 'float')}<span class="hero-tag">${heroOf(S.avatar).n}</span></button>
      <div class="hero-r"><div class="bubble">${esc(greet)}</div>
      <button class="btn yel" data-lesson="${next.id}">▶ ${cur ? 'Devam et' : 'Tekrar et'}: ${esc(next.name)}</button></div>
    </section>
    <nav class="quick">
      <button class="qbtn" data-go="alfabe"><span>🔤</span>Alfabe</button>
      <button class="qbtn" data-go="park"><span>🎮</span>Oyun Parkı</button>
      <button class="qbtn" data-go="oduller"><span>🏆</span>Ödüllerim</button>
      <button class="qbtn" data-go="ayarlar"><span>⚙️</span>Ayarlar</button>
    </nav>
    ${reviewCard()}
    ${masteryBar()}
    ${STAGES.map(st => stageHtml(st, cur)).join('')}
    <footer class="foot">🦉 Elif · Çocuklar için Arapça okuma · İlerlemen bu cihazda saklanır</footer>
  </main>`;
  $$('[data-lesson]').forEach(b => b.onclick = () => startLesson(lessonById(b.dataset.lesson)));
  const rv = $('#rev'); if (rv) rv.onclick = () => { Sound.play('tap'); Runner.start(reviewLesson()); };
  const c = $('.node.current');
  if (c && c.getBoundingClientRect().top > window.innerHeight) setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
}

/* ---------- Ders akışı ---------- */
const Runner = {
  r: null, cleanup: null,

  start(lesson, opts = {}) {
    this.stop();
    const plan = opts.make ? opts.make() : Lessons.build(lesson);
    this.r = {
      lesson, opts, intro: plan.intro || [], ex: plan.ex || [],
      phase: (plan.intro && plan.intro.length) ? 'intro' : 'ex',
      i: 0, mistakes: 0, coins: 0, park: !!opts.park, finished: false, result: null,
      hearts: opts.hearts || (lesson.exam ? 2 : 3), maxHearts: opts.hearts || (lesson.exam ? 2 : 3),
      exMiss: 0, requeued: 0, failed: false
    };
    go('ders');
  },

  stop() {
    if (this.cleanup) { this.cleanup(); this.cleanup = null; }
    Memo.stop();
    Voice.stop();
  },

  mount() {
    if (!this.r) { go(''); return; }
    if (this.r.finished) { this.showResult(); return; }
    appEl().innerHTML = `<div class="lesson">
      <div class="lbar"><button class="x" id="lx" aria-label="Çık">✕</button><div class="progress"><i id="lp"></i></div><span class="hearts" id="lh">${this.heartsHtml()}</span><span class="chip" id="lc">🪙 ${this.r.coins}</span></div>
      <div class="area" id="la"></div></div>`;
    $('#lx').onclick = () => this.askQuit();
    this.step();
  },

  heartsHtml() {
    const r = this.r;
    return Array.from({ length: r.maxHearts }, (_, i) => `<i class="${i < r.hearts ? '' : 'off'}">❤️</i>`).join('');
  },

  progress() {
    const r = this.r, total = r.intro.length + r.ex.length;
    const done = r.phase === 'intro' ? r.i : r.intro.length + r.i;
    const p = $('#lp'); if (p) p.style.width = (100 * done / Math.max(1, total)) + '%';
  },

  step() {
    if (this.cleanup) { this.cleanup(); this.cleanup = null; }
    const r = this.r, area = $('#la');
    if (!r || !area) return;
    this.progress();
    window.scrollTo(0, 0);
    if (r.phase === 'intro') {
      Cards.render(r.intro[r.i], area);
      const nav = document.createElement('div');
      nav.className = 'navbar';
      const last = r.i === r.intro.length - 1;
      nav.innerHTML = `${r.i > 0 ? '<button class="btn ghost" id="pv">◀ Geri</button>' : '<span></span>'}<button class="btn ok" id="nx">${last ? 'Hadi oynayalım! 🎮' : 'İleri ▶'}</button>`;
      area.appendChild(nav);
      $('#nx').onclick = () => {
        Sound.play('tap');
        r.i++;
        if (r.i >= r.intro.length) { r.phase = 'ex'; r.i = 0; }
        this.step();
      };
      const pv = $('#pv'); if (pv) pv.onclick = () => { r.i--; this.step(); };
      return;
    }
    if (r.i >= r.ex.length) { this.finish(); return; }
    const myI = r.i, ex = r.ex[r.i];
    r.exMiss = 0;
    const ctx = {
      correct: quiet => this.correct(quiet),
      wrong: opt => this.wrong(opt || ex),
      praise,
      done: () => {
        if (this.r !== r || r.i !== myI || r.finished) return;
        // İlk denemede, hatasız çözülen alıştırma harfin ustalığını artırır
        if (!r.exMiss && ex.letters) ex.letters.forEach(id => Mastery.hit(id));
        r.i++; this.step();
      }
    };
    this.cleanup = Games.render(r.ex[r.i], area, ctx) || null;
  },

  correct(quiet) {
    const r = this.r; if (!r) return;
    // Altın yalnızca hatasız (ilk denemede) doğruya verilir
    if (!r.exMiss) r.coins++;
    const c = $('#lc');
    if (c) { c.textContent = '🪙 ' + r.coins; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
    Sound.play('ok');
    if (!quiet) praise();
  },

  wrong(ex) {
    const r = this.r;
    if (!r || r.failed) return;
    r.mistakes++;
    Sound.play('no');
    oops();
    const cur = r.ex[r.i];
    if (cur && cur.letters) cur.letters.forEach(id => Mastery.miss(id));
    // Yanlış bilinen soru dersin sonuna tekrar eklenir (doğru bilinmeden ders bitmez)
    if (!r.exMiss && cur && cur.kind === 'choice' && r.requeued < 8) {
      r.requeued++;
      r.ex.push({ ...cur, options: U.shuffle(cur.options), retry: true });
    }
    r.exMiss++;
    if (ex && ex.noHeart) return;
    r.hearts--;
    const h = $('#lh'); if (h) { h.innerHTML = this.heartsHtml(); h.classList.remove('hit'); void h.offsetWidth; h.classList.add('hit'); }
    if (r.hearts <= 0) setTimeout(() => this.fail(), 900);
  },

  fail() {
    const r = this.r;
    if (!r || r.failed || r.finished) return;
    r.failed = true;
    this.stop();
    App.save();
    Sound.play('no');
    const gs = r.lesson.letters ? r.lesson.letters.map(id => LBY[id]).filter(Boolean) : [];
    appEl().innerHTML = `<main class="result fail">
      <div class="broken">💔</div>
      <h1>Kalplerin bitti!</h1>
      <p class="lead">${esc(r.lesson.name)}</p>
      <p>Tahmin etmek yerine dikkatlice dinle ve bak. ${gs.length ? 'Bu harflere bir daha göz atalım:' : 'Bu dersi baştan deneyelim.'}</p>
      ${gs.length ? `<div class="wk" dir="rtl">${gs.map(L => `<button class="say-l" data-say="${L.arName}">${arHtml(L.ch, 'lg')}<small>${L.name}</small></button>`).join('')}</div>` : ''}
      <div class="row wrap">
        <button class="btn ghost" data-go="${r.park ? 'park' : ''}">${r.park ? '🎮 Park' : '🗺️ Harita'}</button>
        <button class="btn ok" id="again">🔁 Baştan dene</button>
      </div></main>`;
    bindSay(appEl());
    setTimeout(() => Voice.tr('Kalplerin bitti. Dikkatlice dinleyip baştan deneyelim.'), 400);
    $('#again').onclick = () => this.start(r.lesson, r.opts);
  },

  askQuit() {
    Modal.open(`<div class="mascot">🦉</div><h2>Çıkmak istiyor musun?</h2><p>Bu dersi bitirmezsen yıldız kazanamazsın.</p>
      <div class="row"><button class="btn ok" data-close>Devam et</button><button class="btn ghost" id="qy">Çık</button></div>`, m => {
      $('#qy', m).onclick = () => { Modal.close(); go(''); };
    });
  },

  finish() {
    const r = this.r, S = App.S;
    this.stop();
    // Yıldızlar doğruluğa göre: hatasız 3, bir hata 2, daha fazlası 1
    const stars = r.mistakes === 0 ? 3 : r.mistakes === 1 ? 2 : 1;
    const res = { stars, coins: r.coins, bonus: 0, sticker: null, badges: [], first: false, park: r.park, improved: false, review: !!r.lesson.review };
    if (r.lesson.review) {
      res.bonus = r.mistakes ? 0 : 5;
      if (!r.mistakes && Math.random() < 0.5) res.sticker = grantSticker();
    } else if (!r.park) {
      const prev = starsOf(r.lesson.id);
      res.first = !prev;
      res.improved = stars > prev;
      res.bonus = res.improved ? stars * 3 + (res.first ? 10 : 0) : 0;
      if (stars > prev) S.stars[r.lesson.id] = stars;
      if (res.first || (stars === 3 && res.improved)) res.sticker = grantSticker();
    } else {
      res.bonus = r.mistakes ? 0 : 3;
      if (!r.mistakes && Math.random() < 0.35) res.sticker = grantSticker();
    }
    addCoins(r.coins + res.bonus);
    bumpStreak();
    res.badges = checkBadges();
    App.save();
    r.finished = true;
    r.result = res;
    this.showResult();
  },

  showResult() {
    const r = this.r, res = r.result;
    const next = !res.park && !res.review && ALL[r.lesson.idx + 1];
    const title = res.park ? 'Harika oynadın!' : U.pick(['Tebrikler!', 'Muhteşem!', 'Süpersin!', 'Aferin sana!']);
    appEl().innerHTML = `<main class="result">
      <div class="victory"><span class="rays"></span>${heroBadge(App.S.avatar, 'xl', 'win')}</div>
      <h1>${title}</h1>
      <p class="lead">${esc(r.lesson.name)}</p>
      ${res.park || res.review ? '' : `<div class="stars">${[1, 2, 3].map(i => `<span class="${i <= res.stars ? 'on' : ''}" style="animation-delay:${i * 0.25}s">★</span>`).join('')}</div>`}
      <div class="earn"><span class="chip big">🪙 +${res.coins + res.bonus}</span>${streakNow() ? `<span class="chip big">🔥 ${streakNow()} gün</span>` : ''}</div>
      ${res.sticker ? `<div class="newsticker"><p>Yeni çıkartma kazandın!</p><div class="stk">${res.sticker}</div></div>` : ''}
      ${r.lesson.letters && !res.park ? `<div class="mrow" dir="rtl">${r.lesson.letters.map(id => LBY[id]).filter(Boolean).map(L => `<span class="${Mastery.ok(L.id) ? 'ok' : ''}">${arHtml(L.ch, 'md')}<i style="--p:${Mastery.eff(L.id)}%"></i><small>%${Mastery.eff(L.id)}</small></span>`).join('')}</div>
      <p class="note">${r.lesson.letters.every(id => Mastery.ok(id)) ? '🧠 Bu harfleri tam öğrendin!' : `🧠 Harfi tam öğrenmek için iki farklı günde %${MASTER_P} olmalı. Yarın tekrar et!`}</p>` : ''}
      ${res.badges.map(b => `<div class="newbadge"><span>${b.icon}</span><div><b>Yeni rozet: ${b.name}</b><small>${b.desc}</small></div></div>`).join('')}
      <div class="row wrap">
        <button class="btn ghost" data-go="${res.park ? 'park' : ''}">${res.park ? '🎮 Park' : '🗺️ Harita'}</button>
        <button class="btn yel" id="again">🔁 Tekrar</button>
        ${next ? `<button class="btn ok" id="nextL">${isUnlocked(next) ? 'Sonraki ▶' : '🔒 Sonraki'}</button>` : ''}
      </div>
    </main>`;
    confetti();
    Sound.play('win');
    setTimeout(() => Voice.tr(res.park ? 'Harika oynadın!' : 'Tebrikler! Çok güzel çalıştın.'), 500);
    $('#again').onclick = () => this.start(r.lesson, r.opts);
    const n = $('#nextL'); if (n) n.onclick = () => startLesson(next);
  }
};

/* ---------- Alfabe ---------- */
function renderAlphabet() {
  appEl().innerHTML = subbar('Alfabe') + `<main class="pad">
    <p class="lead">Bir harfe dokun: dinle, şekillerini gör ve yaz! (Arapça sağdan sola okunur.)</p>
    <div class="abc" dir="rtl">${LETTERS.map(L => `<button class="abc-t" data-l="${L.id}">${arHtml(L.ch, 'xl')}<small>${L.name}</small></button>`).join('')}</div>
  </main>`;
  $$('.abc-t').forEach(b => b.onclick = () => letterModal(LBY[b.dataset.l]));
}

function letterModal(L) {
  const f = letterForms(L);
  Modal.open(`<button class="mclose" data-close aria-label="Kapat">✕</button>
    ${Memo.html(L)}
    <div class="forms">${['iso', 'ini', 'med', 'fin'].map(p => `<div class="form"><small>${POS_NAMES[p]}</small>${arHtml(f[p], 'lg')}</div>`).join('')}</div>
    <div class="chips-ar">${HAREKE.map(h => { const s = syl(L, h); return `<button data-say="${s.say}">${arHtml(s.ar, 'lg')}<small>${s.lat}</small></button>`; }).join('')}</div>
    <button class="example" data-say="${L.word}"><span class="emo">${L.emoji}</span>${arHtml(L.word, 'lg')}<span class="tr">${L.wordTr}</span></button>
    <div class="row"><button class="btn" id="wr">✍️ Yaz</button></div>`, m => {
    bindSay(m);
    Memo.mount(m, L);
    $('#wr', m).onclick = () => { Modal.close(); startPark('trace', L); };
  });
}

/* ---------- Oyun parkı ---------- */
const PARK_GAMES = [
  { id: 'dragon', icon: '🐉', name: 'Boğaz’da Ejderha', desc: 'İstanbul’un üstünde uç, söylenen harfin halkasından geç!', big: true },
  { id: 'sniper', icon: '🎯', name: 'Keskin Nişancı', desc: 'Dürbünle nişan al, söylenen harfin hedefini vur!', big: true },
  { id: 'pop', icon: '🎈', name: 'Balon Patlat', desc: 'Doğru harfin balonlarını patlat!' },
  { id: 'memory', icon: '🃏', name: 'Hafıza Kartları', desc: 'Kartları çevir, harfi ve resmini bul.' },
  { id: 'listen', icon: '👂', name: 'Dinle ve Bul', desc: 'Duyduğun harfi seç.' },
  { id: 'dots', icon: '🔴', name: 'Nokta Dedektifi', desc: 'Noktaları say, kardeş harfleri ayırt et.' },
  { id: 'trace', icon: '✍️', name: 'Harf Yazma', desc: 'Parmağınla harfleri yaz.' },
  { id: 'syll', icon: '🎵', name: 'Hece Avı', desc: 'Harekeli heceleri dinle ve bul.', need: 's3l3' },
  { id: 'words', icon: '🧩', name: 'Kelime Kur', desc: 'Heceleri birleştirip kelime yap.', need: 's5l1' }
];

function parkLocked(g) { return g.need && !App.S.unlockAll && !starsOf(g.need); }

function renderPark() {
  appEl().innerHTML = subbar('Oyun Parkı') + `<main class="pad">
    <p class="lead">Öğrendiğin harflerle oyna, altın ve çıkartma kazan! 🎁</p>
    <div class="park">${PARK_GAMES.map(g => {
      const lk = parkLocked(g);
      return `<button class="pgame ${lk ? 'locked' : ''} ${g.big ? 'big' : ''}" data-g="${g.id}"><span class="pi">${lk ? '🔒' : g.icon}</span><b>${g.name}</b><small>${lk ? `"${lessonById(g.need).name}" dersinden sonra açılır` : g.desc}</small></button>`;
    }).join('')}</div>
  </main>`;
  $$('.pgame').forEach(b => b.onclick = () => {
    const g = PARK_GAMES.find(x => x.id === b.dataset.g);
    if (parkLocked(g)) { Sound.play('no'); toast('🔒 Bu oyun için önce ilgili dersi bitir!'); return; }
    Sound.play('tap');
    startPark(g.id);
  });
}

async function startDragon() {
  Sound.ensure(); Voice.unlock();
  toast('🐉 Ejderha uyanıyor…');
  let mod;
  try { mod = await import('./dragon.js'); } catch (e) {
    console.error(e); toast('Oyun yüklenemedi. İnternet bağlantını kontrol et.'); return;
  }
  mod.start({
    onExit: res => {
      if (res.error) { toast('⚠️ ' + res.error); return; }
      if (res.coins) {
        addCoins(res.coins); bumpStreak();
        const b = checkBadges(); App.save();
        toast(`🪙 +${res.coins} altın kazandın!` + (b.length ? ` 🏅 ${b[0].name}` : ''));
      }
      if (res.again) startDragon(); else go('park');
      if (!res.again && location.hash === '#/park') renderPark();
    }
  });
}

function startSniper() {
  Sound.ensure(); Voice.unlock();
  Sniper.start({
    onExit: res => {
      if (res.coins) {
        addCoins(res.coins); bumpStreak();
        const b = checkBadges(); App.save();
        toast(`🪙 +${res.coins} altın kazandın!` + (b.length ? ` 🏅 ${b[0].name}` : ''));
      }
      if (res.again) startSniper(); else { go('park'); if (location.hash === '#/park') renderPark(); }
    }
  });
}

function startPark(id, L) {
  if (id === 'dragon') { startDragon(); return; }
  if (id === 'sniper') { startSniper(); return; }
  const pool = learnedLetters();
  const g = PARK_GAMES.find(x => x.id === id);
  let make;
  switch (id) {
    case 'pop':
      make = () => ({ ex: [0, 1, 2].map(() => Ex.pop(U.pick(pool), U.sample(pool, 7), 6)) });
      break;
    case 'memory':
      make = () => ({ ex: [{ ...Ex.letterMatch(U.sample(pool, Math.min(6, pool.length))), flip: true, prompt: 'Kartları çevir, eşlerini bul!' }] });
      break;
    case 'listen':
      make = () => ({ ex: U.shuffle(pool).concat(U.shuffle(pool)).slice(0, 8).map(t => Ex.letterListen(t, pool)) });
      break;
    case 'dots': {
      const fam = pool.filter(t => familyOf(t.id));
      make = () => ({ ex: U.shuffle([...U.sample(pool, 4).map(t => Ex.dotCount(t)), ...U.sample(fam.length ? fam : LETTERS.slice(1, 4), 4).map(t => Ex.familyPick(t))]) });
      break;
    }
    case 'trace':
      make = () => ({ ex: (L ? [L, L] : U.sample(pool, 3)).map(t => Ex.trace(t)) });
      break;
    case 'syll':
      make = () => ({ ex: Array.from({ length: 8 }, () => Ex.sylListenMix(U.pick(pool))) });
      break;
    case 'words': {
      const lessons = STAGES[4].lessons.filter(l => App.S.unlockAll || starsOf(l.id));
      const ws = lessons.flatMap(l => l.words.map(i => WORDS[i]));
      make = () => ({ ex: U.sample(ws, 4).map(w => Ex.build(w)) });
      break;
    }
  }
  const name = L ? `${L.name} harfini yaz` : g.name;
  Runner.start({ id: 'park-' + id, name }, { park: true, make });
}

/* ---------- Ödüller ---------- */
let heroTab = 'war';
function renderRewards() {
  const S = App.S;
  const list = HEROES.filter(h => h.g === heroTab);
  appEl().innerHTML = subbar('Ödüllerim') + `<main class="pad">
    <div class="sumrow"><span class="chip big">⭐ ${totalStars()}</span><span class="chip big">🪙 ${S.coins}</span><span class="chip big">🔥 ${streakNow()}</span></div>
    <div class="champ">${heroBadge(S.avatar, 'xl', 'float')}<div><small>Kahramanın</small><b>${heroOf(S.avatar).n}</b><span>${RARITY[heroOf(S.avatar).r].icon} ${heroOf(S.avatar).t}</span>${heroStats(heroOf(S.avatar))}</div></div>
    <h2 class="sec">⚔️ Kahraman Arenası <small>${S.avatars.filter(e => e !== 'custom').length}/${HEROES.length}</small></h2>
    <button class="maker" data-go="karakter"><span>🎨</span><div><b>Kendi kahramanını yap!</b><small>Başlık, silah, pelerin… aksesuar satın al ve kuşan</small></div>${heroBadge('custom', 'md')}</button>
    <nav class="tabs">${HERO_GROUPS.map(g => `<button class="tab ${g.id === heroTab ? 'on' : ''}" data-ht="${g.id}">${g.icon} ${g.name}</button>`).join('')}</nav>
    <p class="lead">Altınlarınla güçlü kahramanların kilidini aç!</p>
    <div class="hgrid">${list.map(h => {
      const own = S.avatars.includes(h.e), cur = S.avatar === h.e;
      return heroCard(h, (own ? 'own' : 'locked') + (cur ? ' cur' : ''));
    }).join('')}</div>
    <h2 class="sec">🏅 Rozetler <small>${S.badges.length}/${BADGES.length}</small></h2>
    <div class="badges">${BADGES.map(b => {
      const has = S.badges.includes(b.id);
      return `<div class="badge ${has ? '' : 'off'}"><span>${has ? b.icon : '🔒'}</span><b>${b.name}</b><small>${b.desc}</small></div>`;
    }).join('')}</div>
    <h2 class="sec">🌈 Çıkartma Albümü <small>${S.stickers.length}/${STICKERS.length}</small></h2>
    <p class="lead">Yeni dersleri bitir, hatasız oyna, çıkartma kazan! Bir sayfayı tamamlarsan +${PAGE_BONUS} altın.</p>
    ${STICKER_PAGES.map((p, i) => {
      const got = p.s.filter(x => S.stickers.includes(x)).length;
      return `<div class="apage ${S.pages.includes(i) ? 'full' : ''}"><h4>${p.i} ${p.t} <small>${got}/${p.s.length}${S.pages.includes(i) ? ' ✓' : ''}</small></h4>
        <div class="album">${p.s.map(s => `<div class="stk ${S.stickers.includes(s) ? '' : 'off'}">${S.stickers.includes(s) ? s : '?'}</div>`).join('')}</div></div>`;
    }).join('')}
  </main>`;
  $$('[data-ht]').forEach(b => b.onclick = () => { heroTab = b.dataset.ht; Sound.play('tap'); renderRewards(); });
  $$('.hcard').forEach(b => b.onclick = () => {
    const a = heroOf(b.dataset.av);
    if (S.avatars.includes(a.e)) { S.avatar = a.e; App.save(); Sound.play('tap'); renderRewards(); return; }
    if (S.coins < a.p) { Sound.play('no'); toast(`🪙 ${a.p - S.coins} altın daha lazım. Ders yaparak altın kazan!`); return; }
    Modal.open(`<div class="victory sm"><span class="rays"></span>${heroBadge(a.e, 'xl')}</div><span class="rar r-${a.r}">${RARITY[a.r].icon} ${RARITY[a.r].name}</span><h2>${a.n}</h2><p class="ht">${a.t}</p>${heroStats(a)}<p>🪙 ${a.p} altın harcanacak.</p>
      <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn ok" id="buy">Satın al</button></div>`, m => {
      $('#buy', m).onclick = () => {
        S.coins -= a.p; S.avatars.push(a.e); S.avatar = a.e; App.save();
        Modal.close(); Sound.play('coin'); confetti(); renderRewards();
      };
    });
  });
}

/* ---------- Ayarlar ---------- */
function renderSettings() {
  const S = App.S, st = S.settings, vs = Voice.status();
  appEl().innerHTML = subbar('Ayarlar') + `<main class="pad">
    <div class="panel">
      <label class="lbl" for="nm">Adın</label>
      <input id="nm" class="inp" maxlength="20" value="${esc(S.name)}" autocomplete="off">
      <label class="lbl">⚔️ Kahramanın</label>
      <div class="hgrid">${S.avatars.map(e => heroCard(heroOf(e), 'own' + (e === S.avatar ? ' cur' : ''))).join('')}</div>
    </div>
    <div class="panel">
      <label class="tog"><span>🔔 Efekt sesleri</span><input type="checkbox" id="sfx" ${st.sfx ? 'checked' : ''}></label>
      <label class="tog"><span>🗣️ Türkçe sesli yönerge</span><input type="checkbox" id="vtr" ${st.voiceTr ? 'checked' : ''}></label>
      <label class="lbl" for="rate">Arapça okuma hızı: 🐢 ⟷ 🐇</label>
      <div class="rate-row"><input type="range" id="rate" min="0.5" max="1.1" step="0.05" value="${st.rate}"><button class="btn yel sm" id="test">🔊 Dene</button></div>
      <p class="note ${vs.ok ? '' : 'warn'}">${vs.text}</p>
    </div>
    <div class="panel parent">
      <h3>👨‍👩‍👧 Ebeveyn Alanı</h3>
      <label class="tog"><span>🔓 Tüm dersleri aç</span><input type="checkbox" id="ua" ${S.unlockAll ? 'checked' : ''}></label>
      <button class="btn ghost" id="bk">💾 Yedek kodu al / yedekten yükle</button>
      <button class="btn ghost" id="reset">🗑️ İlerlemeyi sıfırla</button>
      <p class="note">Elif; harfleri, harekeleri, okuma işaretlerini, kelimeleri ve kısa cümleleri aşama aşama öğretir. Sesler, açık kaynak Piper ile önceden üretilmiş erkek seslerdir (Arapça: ClArTTS, CC BY 4.0 · Türkçe: DFKI, CC BY-NC-SA 4.0). Kaydı olmayan metinler cihazın metin okuma motoruyla okunur. İlerleme yalnızca bu cihazda (tarayıcıda) saklanır; hiçbir veri dışarı gönderilmez. Yeni sürümler ilerlemeyi silmez; cihaz değişikliği için yedek kodunu kullanın.</p>
    </div>
  </main>`;
  $('#nm').addEventListener('change', e => { S.name = e.target.value.trim().slice(0, 20) || S.name; App.save(); });
  $$('.hcard').forEach(b => b.onclick = () => { S.avatar = b.dataset.av; App.save(); Sound.play('coin'); renderSettings(); });
  $('#sfx').onchange = e => { st.sfx = e.target.checked; App.save(); Sound.play('tap'); };
  $('#vtr').onchange = e => { st.voiceTr = e.target.checked; App.save(); if (st.voiceTr) Voice.tr('Sesli yönerge açık.'); };
  $('#rate').oninput = e => { st.rate = +e.target.value; App.save(); };
  $('#test').onclick = () => Voice.ar('أَ بَ تَ');
  $('#ua').onchange = e => {
    if (e.target.checked) {
      e.target.checked = false;
      parentGate(() => { S.unlockAll = true; App.save(); toast('🔓 Tüm dersler açıldı'); renderSettings(); });
    } else { S.unlockAll = false; App.save(); }
  };
  $('#bk').onclick = () => parentGate(() => {
    Modal.open(`<h2>💾 Yedek</h2>
      <p>Bu kodu bir yere kaydedin. Cihaz değişirse ya da tarayıcı verisi silinirse buraya yapıştırıp ilerlemeyi geri yükleyebilirsiniz.</p>
      <textarea class="inp code" id="bkc" readonly rows="4">${Backup.code()}</textarea>
      <div class="row"><button class="btn yel" id="bcp">📋 Kopyala</button></div>
      <label class="lbl" for="bki">Yedekten yükle</label>
      <textarea class="inp code" id="bki" rows="3" placeholder="ELIF2:..."></textarea>
      <div class="row"><button class="btn ghost" data-close>Kapat</button><button class="btn ok" id="bld">Yükle</button></div>`, m => {
      $('#bcp', m).onclick = () => {
        const t = $('#bkc', m); t.select();
        (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('📋 Kopyalandı'), () => { document.execCommand('copy'); toast('📋 Kopyalandı'); });
      };
      $('#bld', m).onclick = () => {
        const o = Backup.read($('#bki', m).value);
        if (!o) { Sound.play('no'); toast('⚠️ Kod geçersiz'); return; }
        try { localStorage.setItem(BACKUP_KEY, JSON.stringify(App.S)); } catch (e) { /* yok say */ }
        localStorage.setItem(STORE_KEY, JSON.stringify(o));
        App.load(); App.save(); Modal.close(); toast('✅ İlerleme geri yüklendi'); go('');
      };
    });
  });
  $('#reset').onclick = () => parentGate(() => {
    Modal.open(`<h2>Emin misiniz?</h2><p>Tüm yıldızlar, altınlar ve çıkartmalar silinecek.</p>
      <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn" id="rs">Sıfırla</button></div>`, m => {
      $('#rs', m).onclick = () => {
        // Sıfırlamadan önce son durum yedeklenir
        try { localStorage.setItem('elif-progress-reset-' + Date.now(), JSON.stringify(App.S)); } catch (e) { /* yok say */ }
        localStorage.removeItem(STORE_KEY); localStorage.removeItem(BACKUP_KEY); App.load(); Modal.close(); go('');
      };
    });
  });
  if (!Voice.checked) setTimeout(() => { if (location.hash === '#/ayarlar') { const n = $('.panel .note'); const v = Voice.status(); if (n) { n.textContent = v.text; n.classList.toggle('warn', !v.ok); } } }, 2200);
}

/* ---------- Başlat ---------- */
function init() {
  App.load();
  Voice.init();
  window.addEventListener('hashchange', route);
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { Sound.play('tap'); go(g.dataset.go); }
  });
  const unlock = () => { Sound.ensure(); Voice.unlock(); };
  document.addEventListener('pointerdown', unlock, { once: true });
  document.addEventListener('keydown', unlock, { once: true });
  route();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
}
init();
