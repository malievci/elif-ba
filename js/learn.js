'use strict';
/* =========================================================
   Elif – Seviye yoklaması, veli ödevi ve gelişim raporu
   ========================================================= */

/* ---------- Seviye yoklaması ----------
   Daha önce çalışılmış her harf iki farklı yolla sorulur:
   1) sesini duy → harfi bul (benzer harfler şık olarak çıkar)
   2) harfi gör → adını bul
   İkisini de bilen harf "biliyor" sayılır (ertesi gün yeniden kontrol edilir),
   ilkini bilemeyen harf ikinci soruya geçmeden "çalışılacak" olur.
   Can kaybı, altın cezası yoktur; yarıda bırakılırsa kaldığı yerden sürer. */
const Placement = {
  cleanup: null,

  letters() {
    const S = App.S, set = new Set(Object.keys(S.mastery));
    STAGES[0].lessons.filter(l => l.type === 'letters' && S.stars[l.id]).forEach(l => l.letters.forEach(id => set.add(id)));
    return LETTERS.filter(L => set.has(L.id));
  },
  opts(t, n) {
    const fam = (familyOf(t.id) || []).filter(id => id !== t.id).map(id => LBY[id]);
    const rest = U.shuffle(LETTERS.filter(L => L !== t && !fam.includes(L)));
    return U.shuffle([t, ...fam.slice(0, n - 1), ...rest.slice(0, Math.max(0, n - 1 - fam.length))]);
  },
  ex(id, round) {
    const t = LBY[id];
    if (round === 1) return { kind: 'choice', prompt: 'Dinle! Hangi harf?', say: t.arName, answer: t.id, letters: [t.id],
      options: this.opts(t, 4).map(l => ({ v: l.id, html: arHtml(l.ch, 'xl') })) };
    return { kind: 'choice', prompt: 'Bu harfin adı ne?', show: arHtml(t.ch, 'xxl'), answer: t.id, after: t.arName, letters: [t.id],
      options: this.opts(t, 4).map(l => ({ v: l.id, html: `<span class="nm">${l.name}</span>` })) };
  },

  // Kayıttan ya da yedekten gelen yarım yoklama kullanılabilir mi? (değilse baştan kurulur)
  valid(P) {
    return Array.isArray(P.q) && P.q.every(x => Array.isArray(x) && LETTERS.some(L => L.id === x[0]) && (x[1] === 1 || x[1] === 2)) &&
      Number.isInteger(P.i) && P.i >= 0 && P.i <= P.q.length && !!P.res && typeof P.res === 'object';
  },
  state() {
    const S = App.S;
    if (!S.place) S.place = { need: true };
    const P = S.place;
    if (!this.valid(P)) {
      const ls = this.letters();
      P.q = ls.map(L => [L.id, 1]);
      P.i = 0; P.res = {};
      App.save();
    }
    return P;
  },

  stop() { if (this.cleanup) { this.cleanup(); this.cleanup = null; } },

  mount() {
    const P = App.S.place;
    if (!P || !P.need) { go(''); return; }
    this.state();
    appEl().innerHTML = `<div class="lesson place">
      <div class="lbar"><button class="x" id="px" aria-label="Çık">✕</button><div class="progress"><i id="lp"></i></div><span class="chip">🧭 Yoklama</span></div>
      <div class="area" id="la"></div></div>`;
    $('#px').onclick = () => Modal.open(`<div class="mascot">🧭</div><h2>Ara vermek ister misin?</h2><p>Yoklama kaydedildi. Sonra kaldığın yerden devam edersin.</p>
      <div class="row"><button class="btn ok" data-close>Devam et</button><button class="btn ghost" id="py">Sonra devam et</button></div>`, m => {
      $('#py', m).onclick = () => { Modal.close(); go(''); };
    });
    if (P.i === 0) {
      const n = P.q.length;
      $('#la').innerHTML = `<div class="place-intro"><div class="mascot">🦉</div><h2>Seviye Yoklaması</h2>
        <p>Daha önce çalıştığın <b>${n} harfi</b> soracağım. Can kaybı yok, puan da yok: sadece <b>dikkatle dinle</b> ve bildiğini seç.</p>
        <p class="note">Tahmin etme! Bilmiyorsan sorun değil, o harfi birlikte yeniden öğreneceğiz.</p>
        <button class="btn ok big" id="pgo">Başla ▶</button></div>`;
      Voice.tr('Seviye yoklaması. Dikkatle dinle ve bildiğini seç. Tahmin etme!');
      $('#pgo').onclick = () => { Sound.play('tap'); this.step(); };
      return;
    }
    this.step();
  },

  step() {
    this.stop();
    const P = App.S.place, area = $('#la');
    if (!area) return;
    if (P.i >= P.q.length) { this.finish(); return; }
    const p = $('#lp'); if (p) p.style.width = (100 * P.i / P.q.length) + '%';
    window.scrollTo(0, 0);
    const [id, round] = P.q[P.i], ex = this.ex(id, round), myI = P.i;
    let ok = true, fin = false;
    const ctx = {
      correct: () => { Sound.play('ok'); heroReact('win'); },
      wrong: (_, picked) => { ok = false; logConfusion(ex, picked); Sound.play('no'); heroReact('sad'); },
      praise: () => {},
      done: () => {
        if (fin || App.S.place !== P || P.i !== myI) return;
        fin = true;
        if (round === 1 && ok) {
          P.res[id] = 1;
          // İkinci soru biraz sonra, araya başka harfler girerek gelir
          const at = Math.min(P.q.length, P.i + 3 + Math.floor(Math.random() * 4));
          P.q.splice(at, 0, [id, 2]);
        } else P.res[id] = (round === 2 && ok) ? 2 : 0;
        const lg = dayLog(); lg.q++; if (ok) lg.ok++;
        P.i++; App.save(); this.step();
      }
    };
    this.cleanup = Games.render(ex, area, ctx) || null;
  },

  finish() {
    const S = App.S, P = S.place, now = Date.now(), today = dayStr(new Date());
    const ids = Object.keys(P.res);
    const known = ids.filter(id => P.res[id] === 2), miss = ids.filter(id => P.res[id] !== 2);
    known.forEach(id => { S.mastery[id] = { p: 90, d: [today], t: now, lv: 1, due: dayStart(now) + DAY, lu: today, ok: true }; });
    miss.forEach(id => { S.mastery[id] = { p: 20, d: [], t: now, lv: 0, due: 0, ok: false }; });
    S.place = { need: false, at: now, known: known.length, total: ids.length, miss };
    Redo.check();
    recomputeOpened();
    addCoins(10);
    App.save();
    const ks = LETTERS.filter(L => known.includes(L.id)), ms = LETTERS.filter(L => miss.includes(L.id));
    appEl().innerHTML = `<main class="result">
      <div class="victory"><span class="rays"></span>${heroBadge(S.avatar, 'xl', 'win live ha-win')}</div>
      <h1>Yoklama bitti!</h1>
      <p class="lead"><b>${ids.length}</b> harften <b>${known.length}</b> tanesini biliyorsun.</p>
      ${ks.length ? `<h3 class="pl-h">✅ Bildiğin harfler</h3><div class="wk ok" dir="rtl">${ks.map(L => `<button class="say-l" data-say="${L.arName}">${arHtml(L.ch, 'lg')}<small>${L.name}</small></button>`).join('')}</div>` : ''}
      ${ms.length ? `<h3 class="pl-h">📖 Birlikte çalışacağımız harfler</h3><div class="wk" dir="rtl">${ms.map(L => `<button class="say-l" data-say="${L.arName}">${arHtml(L.ch, 'lg')}<small>${L.name}</small></button>`).join('')}</div>
        <p class="note">Bu harfleri öğrenene kadar sonraki dersler bekleyecek. Yıldızların ve ödüllerin yerinde duruyor.</p>` : '<p class="note">Harika! Bildiğin harfleri yarın bir kez daha soracağım.</p>'}
      <div class="earn"><span class="chip big">🪙 +10</span></div>
      <div class="row wrap"><button class="btn ok" data-go="">🗺️ Haritaya dön</button></div>
    </main>`;
    bindSay(appEl());
    confetti(); Sound.play('win');
    setTimeout(() => Voice.tr(ms.length ? 'Yoklama bitti. Bilmediğin harfleri birlikte öğreneceğiz.' : 'Yoklama bitti. Harika, hepsini biliyorsun!'), 500);
  },

  restart() { App.S.place = { need: true }; App.save(); go('yoklama'); }
};

/* ---------- Veli ödevi ("Tekrar çalıştır") ----------
   Veli, anlaşılmadığını düşündüğü harfleri ve konuları seçer; çocuk önce onları bitirir.
   Harf %80'e ulaşınca, konu en fazla 1 hatayla bitirilince ödevden çıkar ve geri eklenmez.
   Hepsi bitince App.S.redoDone kutlama gösterilene kadar kayıtta durur.
   App.S.redo = { at, letters: [harf id], lessons: [ders id] } ya da null */
const REDO_P = 20, REDO_N = 4;   // başlangıç puanı, bir derste en çok harf
const Redo = {
  // Kayıttan ya da yedekten gelen değer: bilinmeyen ve yinelenen id'ler atılır
  clean(r) {
    if (!r || typeof r !== 'object') return null;
    const only = (a, ids) => Array.isArray(a) ? ids.filter(id => a.includes(id)) : [];
    const letters = only(r.letters, LETTERS.map(L => L.id)), lessons = only(r.lessons, ALL.map(l => l.id));
    return letters.length || lessons.length ? { at: Number.isFinite(r.at) ? r.at : Date.now(), letters, lessons } : null;
  },
  active() { return !!App.S.redo; },
  has(id) { const R = App.S.redo; return !!R && (R.letters.includes(id) || R.lessons.includes(id)); },
  countOf(n, k) { return [n ? n + ' harf' : '', k ? k + ' konu' : ''].filter(Boolean).join(', '); },
  count() { const R = App.S.redo; return R ? this.countOf(R.letters.length, R.lessons.length) : ''; },

  // Veli yalnızca çocuğun çalıştığı harfleri ve bitirdiği konuları seçebilir
  letters() { return Placement.letters(); },
  lessons(st) { return st.lessons.filter(l => l.type !== 'letters' && starsOf(l.id)); },

  assign(letters, lessons) {
    const S = App.S, now = Date.now(), old = S.redo || { letters: [], lessons: [] };
    const fresh = letters.filter(id => !old.letters.includes(id));
    // O an açık olan dersler, puanlar düşmeden önce kalıcı açılır: ödev bitince çocuk kaldığı yerden sürdürür
    ALL.forEach(l => { if (!S.opened.includes(l.id) && !baseLock(l)) S.opened.push(l.id); });
    this.reask(fresh);
    fresh.forEach(id => { S.mastery[id] = { p: REDO_P, d: [], t: now, lv: 0, due: 0, ok: false }; });
    S.redo = this.clean({ at: now, letters: old.letters.concat(letters), lessons: old.lessons.concat(lessons) });
    S.redoDone = false;
    App.save();
  },
  cancel() { App.S.redo = null; App.save(); },
  // Yarım kalmış yoklamada bu harflerin ödevden önceki cevapları sayılmaz: 1. turdan yeniden sorulur
  reask(ids) {
    const P = App.S.place;
    if (!P || !P.need || !Placement.valid(P)) return;
    ids.forEach(id => {
      P.i -= P.q.slice(0, P.i).filter(x => x[0] === id).length;
      P.q = P.q.filter(x => x[0] !== id).concat([[id, 1]]);
      delete P.res[id];
    });
  },

  // Tamamlananları çıkarır; doneLesson: az önce başarıyla bitirilen ders
  check(doneLesson) {
    const R = App.S.redo; if (!R) return;
    const letters = R.letters.filter(id => Mastery.eff(id) < MASTER_P), lessons = R.lessons.filter(id => id !== doneLesson);
    if (letters.length === R.letters.length && lessons.length === R.lessons.length) return;
    if (letters.length || lessons.length) App.S.redo = { at: R.at, letters, lessons };
    else { App.S.redo = null; App.S.redoDone = true; }
    App.save();
  },

  // Sıradaki ödev dersi: önce harfler (tanıtım kartları + alıştırma), sonra konular
  next() {
    const R = App.S.redo, ls = R.letters.slice(0, REDO_N);
    if (!ls.length) { const l = lessonById(R.lessons[0]); return { title: l.name, lesson: l }; }
    const title = ls.map(id => LBY[id].name).join(', ');
    return { title, lesson: { id: 'redo', type: 'letters', name: 'Ödev: ' + title, letters: ls, pool: learnedLetters(), review: true, redo: true } };
  },
  // Kilit denetiminden geçmez: ödevdeki ders her zaman başlatılabilir
  start() { if (this.active()) Runner.start(this.next().lesson); else go(''); },

  // full: velinin gördüğü tam liste; çocuk kısa listeyi görür
  listHtml(full) {
    const R = App.S.redo, items = [
      ...R.letters.map(id => LBY[id]).map(L => `<span>${arHtml(L.ch, 'lg')}<small>${L.name}${full ? ' · %' + Mastery.eff(L.id) : ''}</small></span>`),
      ...R.lessons.map(lessonById).map(l => `<span class="wk-t"><small>📘 ${esc(l.name)}</small></span>`)];
    const more = full ? 0 : Math.max(0, items.length - 6);
    return `<div class="wk">${items.slice(0, items.length - more).join('')}${more ? `<span class="wk-t"><small>+${more} tane daha</small></span>` : ''}</div>`;
  }
};

/* Rapordaki "Tekrar çalıştır" paneli */
function redoPanel() {
  if (typeof baseLock === 'undefined') return '';   // önbellekten eski app.js geldiyse ödev bu açılışta kapalı
  const S = App.S, ids = Redo.letters().map(L => L.id);
  const box = (id, inner, off, tag) => `<label class="rd-i ${off ? 'off' : ''}"><input type="checkbox" value="${id}" ${off ? 'disabled' : ''}>${inner}<small>${tag}</small></label>`;
  const topics = STAGES.map(st => ({ st, ls: Redo.lessons(st) })).filter(x => x.ls.length);
  return `<div class="panel" id="rd">
    <h3 id="rdh" tabindex="-1">🎒 Tekrar çalıştır</h3>
    <p class="note">Anlaşılmadığını düşündüğünüz harfleri ya da konuları seçin. Çocuğunuz önce bunları yeniden çalışır, sonra yeni derslere geçer.</p>
    ${Redo.active() ? `<div class="rd-now"><b>Etkin ödev · kalan: ${Redo.count()}</b>${Redo.listHtml(true)}
      ${S.place && S.place.need ? '<p class="note">Önce seviye yoklaması yapılacak, ödev ondan sonra başlayacak.</p>' : ''}
      <p class="note">Aşağıdan yapacağınız yeni seçim bu ödeve eklenir.</p>
      <button class="btn ghost sm" id="rdx">✕ Ödevi iptal et</button></div>` : ''}
    <fieldset class="rd-f" id="rdl"><legend>🔤 Harfler</legend>
      ${ids.length ? '<button class="btn yel sm" id="rdw">Zayıf harfleri seç</button>' : '<p class="note">Henüz çalışılmış harf yok.</p>'}
      <div class="rd-g">${LETTERS.map(L => {
        const known = ids.includes(L.id), on = Redo.has(L.id);
        return box(L.id, `${arHtml(L.ch, 'lg')}<b>${L.name}</b>`, !known || on, on ? 'Ödevde' : known ? '%' + Mastery.eff(L.id) : 'Çalışılmadı');
      }).join('')}</div></fieldset>
    <div id="rdt">${topics.length ? topics.map(({ st, ls }) => `<fieldset class="rd-f"><legend>${st.icon} ${st.title}</legend>
      <div class="rd-g wide">${ls.map(l => box(l.id, `<b>${esc(l.name)}</b>`, Redo.has(l.id), Redo.has(l.id) ? 'Ödevde' : '★'.repeat(starsOf(l.id)))).join('')}</div></fieldset>`).join('')
      : '<p class="note">Bitirilen konular (sınavlar, şekiller, harekeler, kelimeler…) burada listelenir. Harf dersleri için yukarıdan harf seçin.</p>'}</div>
    <button class="btn ok" id="rdgo" disabled>Seçim yapın</button>
  </div>`;
}

function bindRedoPanel() {
  if (!$('#rd')) return;
  const root = $('#rd'), go1 = $('#rdgo'), S = App.S;
  const picked = k => $$(k + ' input:checked', root).map(x => x.value);
  const upd = () => {
    const n = Redo.countOf(picked('#rdl').length, picked('#rdt').length);
    go1.disabled = !n;
    go1.textContent = n ? `🎒 ${Redo.active() ? 'Ödeve ekle' : 'Tekrar çalıştır'} (${n})` : 'Seçim yapın';
  };
  root.addEventListener('change', upd);
  const w = $('#rdw');
  if (w) w.onclick = () => {
    const weak = $$('#rdl input:not(:disabled)').filter(x => Mastery.eff(x.value) < MASTER_P);
    weak.forEach(x => { x.checked = true; });
    toast(weak.length ? `${weak.length} zayıf harf seçildi` : `%${MASTER_P}'in altında başka harf yok`);
    upd();
  };
  go1.onclick = () => {
    const ls = picked('#rdl'), ts = picked('#rdt');
    Modal.open(`<h2>${Redo.active() ? 'Ödeve eklensin mi?' : 'Ödev verilsin mi?'}</h2>
      <div class="rd-ask">
        ${ls.length ? `<p><b>Harfler:</b> ${ls.map(id => LBY[id].name).join(', ')}</p>` : ''}
        ${ts.length ? `<p><b>Konular:</b> ${ts.map(id => esc(lessonById(id).name)).join(' · ')}</p>` : ''}
        <ul>
          ${ls.length ? `<li>Seçilen harflerin ustalık puanı <b>%${REDO_P}</b> olur; her harf %${MASTER_P}'e ulaşınca ödevden çıkar.</li>` : ''}
          ${ts.length ? '<li>Seçilen konular en fazla 1 hatayla bitirilince ödevden çıkar.</li>' : ''}
          <li>${S.unlockAll ? '"Tüm dersleri aç" ayarı açık olduğu için dersler kilitlenmez; ödev ana sayfada görünür.' : 'Ödev bitene kadar <b>yeni ders açılmaz</b>. Bitirilmiş dersler oynanabilir.'}</li>
          ${S.unlockAll ? '' : '<li>Şu anda açık olan dersler, ödev bitince ya da iptal edilince yine açık olur.</li>'}
          <li>Yıldız, altın, çıkartma ve rozetler <b>silinmez</b>.</li>
        </ul>
      </div>
      <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn ok" id="rdy">Onayla</button></div>`, m => {
      $('#rdy', m).onclick = () => { Redo.assign(ls, ts); Modal.close(); toast('🎒 Ödev verildi'); Report.redo = true; renderReport(); };
    });
  };
  const x = $('#rdx');
  if (x) x.onclick = () => Modal.open(`<h2>Ödev iptal edilsin mi?</h2>
    <p>Kalan harf ve konular ödevden çıkar; ödev verilirken açık olan dersler yeniden açılır.</p>
    <p><b>Harflerin düşen ustalık puanı geri gelmez;</b> bu harfler günlük tekrarda yeniden çalışılır.</p>
    <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn" id="rdc">İptal et</button></div>`, m => {
    $('#rdc', m).onclick = () => { Redo.cancel(); Modal.close(); toast('Ödev iptal edildi'); Report.redo = true; renderReport(); };
  });
  // Ayarlardaki düğmeden gelindiyse ya da panel yenilendiyse doğrudan panele kaydır
  if (Report.redo) {
    Report.redo = false;
    setTimeout(() => { const h = $('#rdh'); if (h) { h.focus({ preventScroll: true }); $('#rd').scrollIntoView({ block: 'start' }); } }, 0);
  }
}

/* ---------- Veli raporu ---------- */
const Report = { ok: false, redo: false };   // redo: açılınca "Tekrar çalıştır" paneline kaydır
const WD = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

const numOf = v => Number.isFinite(+v) ? +v : 0;   // yedekten gelen değer metin olabilir

function renderReport() {
  if (!Report.ok) { go('ayarlar'); return; }   // ebeveyn doğrulaması ayarlardan yapılır
  const S = App.S;
  const st = LETTERS.map(L => ({ L, s: Mastery.status(L.id), m: Mastery.get(L.id), e: Mastery.eff(L.id) }));
  const cnt = k => st.filter(x => x.s === k).length;
  const learnIds = st.filter(x => x.s === 'learn').map(x => x.L.name);
  const dueIds = st.filter(x => x.s === 'due').map(x => x.L.name);

  // Son 7 gün
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * DAY), k = dayStr(d), lg = S.log[k] || { q: 0, ok: 0, l: 0 };
    return { lbl: i === 6 ? 'Bugün' : WD[d.getDay()], ...lg };
  });
  const maxQ = Math.max(10, ...days.map(d => d.q));
  const active = days.filter(d => d.q > 0).length;
  const sumQ = days.reduce((a, d) => a + d.q, 0), sumOk = days.reduce((a, d) => a + d.ok, 0);

  // Karıştırılan çiftler (iki yön birlikte sayılır)
  const pairs = {};
  Object.entries(S.conf || {}).forEach(([k, n]) => {
    const [a, b] = k.split('>'); if (!LBY[a] || !LBY[b]) return;
    const key = [a, b].sort().join('|');
    pairs[key] = (pairs[key] || 0) + n;
  });
  const top = Object.entries(pairs).sort((x, y) => y[1] - x[1]).slice(0, 6);

  const LBL = { ok: 'Sağlam', learn: 'Öğreniliyor', due: 'Tekrar günü', off: 'Başlanmadı' };
  const card = x => {
    const lvl = x.m && x.m.lv ? `<em>${'●'.repeat(x.m.lv)}${'○'.repeat(SR_MAX - x.m.lv)}</em>` : '';
    const nx = x.m && x.m.lv ? `<small>Tekrar: ${Mastery.when(x.L.id)}</small>` : (x.m ? '<small>Henüz %80 olmadı</small>' : '<small>—</small>');
    return `<div class="rl ${x.s}"><span class="rl-ar">${arHtml(x.L.ch, 'lg')}</span><b>${x.L.name}</b>
      <i class="rl-bar" style="--p:${x.m ? x.e : 0}%"></i><small class="rl-st">${LBL[x.s]}${x.m ? ' · %' + x.e : ''}</small>${lvl}${nx}</div>`;
  };

  const tips = [];
  if (S.place && S.place.need) tips.push('Seviye yoklaması bekliyor. Çocuğunuz ders açmadan önce bu kısa yoklamayı yapmalı.');
  if (dueIds.length) tips.push(`Bugün <b>${dueIds.length}</b> harfin tekrar günü: ${dueIds.join(', ')}. Günlük tekrar yapılmadan yeni ders açılmaz.`);
  if (learnIds.length) tips.push(`Öğrenilmekte olan harfler: ${learnIds.join(', ')}. Bu harfleri birlikte dinleyip Alfabe sayfasından yazmayı deneyebilirsiniz.`);
  if (top.length) tips.push('En çok karışan harfleri yan yana koyup <b>noktalarının sayısını ve yerini</b> birlikte söyleyin.');
  if (active < 3) tips.push('Kalıcı öğrenme için her gün 10–15 dakikalık kısa çalışmalar, haftada bir uzun çalışmadan daha etkilidir.');
  if (!tips.length) tips.push('Her şey yolunda! Düzenli tekrarlarla devam edin.');

  appEl().innerHTML = subbar('Gelişim Raporu') + `<main class="pad report">
    <div class="panel">
      <h3>📌 Özet</h3>
      <div class="rp-sum">
        <div class="ok"><b>${cnt('ok')}</b><small>Sağlam</small></div>
        <div class="learn"><b>${cnt('learn')}</b><small>Öğreniliyor</small></div>
        <div class="due"><b>${cnt('due')}</b><small>Tekrar günü</small></div>
        <div class="off"><b>${cnt('off')}</b><small>Başlanmadı</small></div>
      </div>
      <ul class="rp-tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>
    </div>
    ${redoPanel()}
    <div class="panel">
      <h3>📅 Son 7 gün</h3>
      <div class="rp-week">${days.map(d => `<div class="dcol"><span class="dbar"><i style="height:${Math.round(100 * d.q / maxQ)}%"></i></span><b>${d.q || ''}</b><small>${d.lbl}</small></div>`).join('')}</div>
      <p class="note">7 günün <b>${active}</b> gününde çalıştı · ${sumQ} soru${sumQ ? ` · ilk denemede doğru: <b>%${Math.round(100 * sumOk / sumQ)}</b>` : ''} · seri: 🔥 ${streakNow()} gün</p>
    </div>
    <div class="panel">
      <h3>🔀 En çok karıştırılan harfler</h3>
      ${top.length ? `<div class="rp-conf">${top.map(([k, n]) => { const [a, b] = k.split('|').map(id => LBY[id]); return `<div class="cf"><span dir="rtl">${arHtml(a.ch, 'lg')}<i>⇄</i>${arHtml(b.ch, 'lg')}</span><small>${a.name} – ${b.name} · ${n} kez</small></div>`; }).join('')}</div>`
        : '<p class="note">Henüz kayıtlı bir karışıklık yok.</p>'}
    </div>
    <div class="panel">
      <h3>🔤 Harf harf durum</h3>
      <p class="note">● Tekrar basamağı: her başarılı tekrarla bir sonraki tekrar daha ileri atılır (1, 3, 7, 14, 30 gün). Hata yapılırsa takvim başa döner.</p>
      <div class="rp-grid">${st.map(card).join('')}</div>
    </div>
    <div class="panel">
      <h3>🧭 Seviye yoklaması</h3>
      <p>${S.place && S.place.at ? `Son yoklama: <b>${new Date(numOf(S.place.at)).toLocaleDateString('tr-TR')}</b> · ${numOf(S.place.total)} harften ${numOf(S.place.known)} tanesi biliniyordu.` : (S.place && S.place.need ? 'Yoklama henüz yapılmadı.' : 'Yoklama yapılmadı.')}</p>
      <button class="btn ghost" id="rpl">🧭 Yoklamayı yeniden yaptır</button>
      <p class="note">Yeniden yoklama, harflerin durumunu çocuğun cevaplarına göre günceller; yoklama bitene kadar dersler bekler.</p>
    </div>
  </main>`;
  bindRedoPanel();
  $('#rpl').onclick = () => Modal.open(`<h2>Yoklama yeniden yapılsın mı?</h2><p>Yıldızlar ve ödüller silinmez. Harflerin durumu çocuğun cevaplarına göre yenilenir.</p>
    <div class="row"><button class="btn ghost" data-close>Vazgeç</button><button class="btn ok" id="rpy">Başlat</button></div>`, m => {
    $('#rpy', m).onclick = () => { Modal.close(); Report.ok = false; Placement.restart(); };
  });
}
