'use strict';
/* =========================================================
   Elif – Alıştırma üreticileri, tanıtım kartları ve oyunlar
   ========================================================= */

const U = {
  shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  sample(a, n) { return U.shuffle(a).slice(0, n); },
  pick(a) { return a[(Math.random() * a.length) | 0]; },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
};

function arHtml(t, size = '') { return `<span class="ar ${size}" dir="rtl" lang="ar">${t}</span>`; }

function bindSay(root) {
  root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => {
    b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping');
    Voice.ar(b.dataset.say);
  }));
}

/* Diğerlerinden farklı n tane eleman seç */
function others(pool, target, n, key = x => x) {
  const k = key(target), seen = new Set([k]), out = [];
  for (const x of U.shuffle(pool)) {
    const kx = key(x);
    if (seen.has(kx)) continue;
    seen.add(kx); out.push(x);
    if (out.length >= n) break;
  }
  return out;
}

/* ---------------- Alıştırma üreticileri ---------------- */
const Ex = {
  letterListen(t, pool) {
    const opts = U.shuffle([t, ...others(pool, t, 3, l => l.id)]);
    return { kind: 'choice', prompt: 'Dinle! Hangi harf?', say: t.arName, answer: t.id, letters: [t.id],
      options: opts.map(l => ({ v: l.id, html: arHtml(l.ch, 'xl') })) };
  },
  letterLook(t, pool) {
    const opts = U.shuffle([t, ...others(pool, t, 2, l => l.id)]);
    return { kind: 'choice', prompt: 'Bu harfle başlayan resim hangisi?', show: arHtml(t.ch, 'xxl'), say: t.arName,
      answer: t.id, after: t.word, letters: [t.id],
      options: opts.map(l => ({ v: l.id, html: `<span class="emo">${l.emoji}</span><small>${l.wordTr}</small>` })) };
  },
  letterName(t, pool) {
    const opts = U.shuffle([t, ...others(pool, t, 3, l => l.id)]);
    return { kind: 'choice', prompt: 'Bu harfin adı ne?', show: arHtml(t.ch, 'xxl'), answer: t.id, after: t.arName, letters: [t.id],
      options: opts.map(l => ({ v: l.id, html: `<span class="nm">${l.name}</span>` })) };
  },
  letterMatch(ls) {
    return { kind: 'match', prompt: 'Harfi resmiyle eşleştir!', letters: ls.map(l => l.id),
      pairs: ls.map(l => ({ k: l.id, a: { html: arHtml(l.ch, 'lg'), say: l.arName }, b: { html: `<span class="emo">${l.emoji}</span>`, say: l.word } })) };
  },
  popText(target, say, pool, need = 5) {
    return { kind: 'pop', target, say, pool: [...new Set(pool)], need };
  },
  /* Nokta sayma, kardeş harfi ayırt etme, aralıklı tekrar */
  dotCount(t) {
    const n = MEMO[t.id].dots;
    return { kind: 'choice', prompt: 'Bu harfin kaç noktası var?', show: layeredGlyph(t, 'q'), answer: n, after: t.arName, letters: [t.id],
      options: [0, 1, 2, 3].map(k => ({ v: k, html: `<span class="dotsv">${k ? '<i></i>'.repeat(k) : '∅'}</span><small>${k ? k + ' nokta' : 'Noktasız'}</small>` })) };
  },
  familyPick(t) {
    const fam = familyOf(t.id).map(id => LBY[id]);
    return { kind: 'choice', prompt: `Kardeşler karıştı! Hangisi ${t.name}?`, say: t.arName, answer: t.id, letters: [t.id],
      options: U.shuffle(fam).map(l => ({ v: l.id, html: layeredGlyph(l) })) };
  },
  recall(t, pool) {
    const e = Ex.letterListen(t, pool);
    e.prompt = '🔁 Hatırla! Bu harf hangisi?';
    e.recall = true;
    return e;
  },
  pop(t, pool, need = 5) { return { ...Ex.popText(t.ch, t.arName, pool.map(l => l.ch), need), letters: [t.id] }; },
  trace(t) { return { kind: 'trace', ch: t.ch, say: t.arName, name: t.name, noHeart: true }; },
  /* Aile içi dinleme: yalnızca birbirine benzeyen harfler arasından seç */
  famListen(t, fam) {
    const e = Ex.letterListen(t, fam);
    e.options = U.shuffle(fam.filter(l => l.id !== t.id)).slice(0, 3).concat(t).map(l => ({ v: l.id, html: arHtml(l.ch, 'xl') }));
    e.options = U.shuffle(e.options);
    return e;
  },

  /* Şekiller */
  formPick(L, pos, pool) {
    const opts = U.shuffle([L, ...others(pool, L, 3, l => letterForms(l)[pos])]);
    return { kind: 'choice', prompt: `${L.name} harfinin ${POS_NAMES[pos].toLowerCase()} yazılışı hangisi?`,
      show: arHtml(L.ch, 'xxl'), say: L.arName, answer: L.id,
      options: opts.map(l => ({ v: l.id, html: arHtml(letterForms(l)[pos], 'xl') })) };
  },
  formReverse(L, pos, pool) {
    const opts = U.shuffle([L, ...others(pool, L, 3, l => l.id)]);
    return { kind: 'choice', prompt: 'Bu şekil hangi harfin?', show: arHtml(letterForms(L)[pos], 'xxl'),
      answer: L.id, after: L.arName,
      options: opts.map(l => ({ v: l.id, html: arHtml(l.ch, 'xl') })) };
  },
  formMatch(ls) {
    return { kind: 'match', prompt: 'Harfi baştaki şekliyle eşleştir!',
      pairs: ls.map(l => ({ k: l.id, a: { html: arHtml(l.ch, 'lg'), say: l.arName }, b: { html: arHtml(letterForms(l).ini, 'lg') } })) };
  },

  /* Harekeler */
  sylListen(t, h, pool) {
    const opts = U.shuffle([t, ...others(pool, t, 3, l => l.id)]);
    const s = syl(t, h);
    return { kind: 'choice', prompt: 'Dinle! Hangi hece?', say: s.say, answer: t.id,
      options: opts.map(l => ({ v: l.id, html: arHtml(syl(l, h).ar, 'xl') })) };
  },
  sylLook(t, h, pool) {
    const opts = U.shuffle([t, ...others(pool, t, 2, l => l.lat)]);
    const s = syl(t, h);
    return { kind: 'choice', prompt: 'Bu nasıl okunur?', show: arHtml(s.ar, 'xxl'), answer: t.id, after: s.say,
      options: opts.map(l => ({ v: l.id, html: `<span class="lat">${syl(l, h).lat}</span>` })) };
  },
  sylListenMix(t) {
    const h = U.pick(HAREKE);
    return { kind: 'choice', prompt: 'Dinle! Hangisi?', say: syl(t, h).say, answer: h.id,
      options: HAREKE.map(x => ({ v: x.id, html: arHtml(syl(t, x).ar, 'xl') })) };
  },
  harekeName(t) {
    const h = U.pick(HAREKE), s = syl(t, h);
    return { kind: 'choice', prompt: 'Bu harfin harekesi hangisi?', show: arHtml(s.ar, 'xxl'), answer: h.id, after: s.say,
      options: HAREKE.map(x => ({ v: x.id, html: `<span class="nm">${x.name}</span><small>"${x.vowel}" sesi</small>` })) };
  },

  /* Genel öğeler (hece, işaretli okuma…) */
  itemListen(it, items) {
    const opts = U.shuffle([it, ...others(items, it, 3, x => x.ar)]);
    return { kind: 'choice', prompt: 'Dinle! Hangisi?', say: it.say, answer: it.ar,
      options: opts.map(x => ({ v: x.ar, html: arHtml(x.ar, 'xl') })) };
  },
  itemLook(it, items) {
    const opts = U.shuffle([it, ...others(items, it, 2, x => x.lat)]);
    return { kind: 'choice', prompt: 'Bu nasıl okunur?', show: arHtml(it.ar, 'xxl'), answer: it.ar, after: it.say,
      options: opts.map(x => ({ v: x.ar, html: `<span class="lat">${x.lat}</span>` })) };
  },
  itemMatch(items) {
    return { kind: 'match', prompt: 'Okunuşuyla eşleştir!',
      pairs: items.map(x => ({ k: x.ar, a: { html: arHtml(x.ar, 'lg'), say: x.say }, b: { html: `<span class="lat">${x.lat}</span>` } })) };
  },
  signName(it) {
    const opts = U.shuffle(Object.values(SIGNS));
    return { kind: 'choice', prompt: 'Burada hangi okuma işareti var?', show: arHtml(it.ar, 'xxl'), answer: it.sign, after: it.say,
      options: opts.map(s => ({ v: s.id, html: `<span class="nm">${s.name}</span>` })) };
  },

  /* Kelimeler ve cümleler */
  build(w) {
    return { kind: 'build', prompt: 'Heceleri sırayla diz!', pieces: w.parts, say: w.ar, emoji: w.emoji, tr: w.tr };
  },
  buildSentence(s) {
    return { kind: 'build', prompt: 'Kelimeleri sırayla diz!', pieces: s.words, say: s.ar, emoji: s.emoji, tr: s.tr };
  },
  wordListen(w, ws) {
    const opts = U.shuffle([w, ...others(ws, w, 2, x => x.ar)]);
    return { kind: 'choice', prompt: 'Dinle! Hangi kelime?', say: w.ar, answer: w.ar,
      options: opts.map(x => ({ v: x.ar, html: arHtml(x.ar, 'lg') })) };
  },
  wordPic(w, ws) {
    const opts = U.shuffle([w, ...others(ws, w, 2, x => x.ar)]);
    return { kind: 'choice', prompt: 'Bu kelime hangi resim?', show: arHtml(w.ar, 'xxl'), answer: w.ar, after: w.ar,
      options: opts.map(x => ({ v: x.ar, html: `<span class="emo">${x.emoji}</span><small>${x.tr}</small>` })) };
  },
  wordMatch(ws) {
    return { kind: 'match', prompt: 'Kelimeyi resmiyle eşleştir!',
      pairs: ws.map(w => ({ k: w.ar, a: { html: arHtml(w.ar, 'md'), say: w.ar }, b: { html: `<span class="emo">${w.emoji}</span>` } })) };
  },
  sentListen(s, ss) {
    const opts = U.shuffle([s, ...others(ss, s, 2, x => x.ar)]);
    return { kind: 'choice', prompt: 'Dinle! Hangi cümle?', say: s.ar, answer: s.ar, wide: true,
      options: opts.map(x => ({ v: x.ar, html: arHtml(x.ar, 'lg') })) };
  },
  sentMeaning(s, ss) {
    const opts = U.shuffle([s, ...others(ss, s, 2, x => x.ar)]);
    return { kind: 'choice', prompt: 'Bu cümlenin anlamı ne?', show: arHtml(s.ar, 'xl'), say: s.ar, answer: s.ar, wide: true,
      options: opts.map(x => ({ v: x.ar, html: `<span class="emo sm">${x.emoji}</span><span class="nm">${x.tr}</span>` })) };
  }
};

/* ---------------- Ders planları ---------------- */
const Lessons = {
  build(l) {
    switch (l.type) {
      case 'letters': {
        const g = l.letters.map(id => LBY[id]);
        // Ödev dersinde (l.redo) harfler farklı gruplardan gelebilir: havuz, öğrenilmiş harflerdir
        const pool = l.redo ? l.pool : LETTERS.slice(0, l.upto);
        const popPool = l.redo || pool.length > 4 ? U.sample(pool, 6).concat(g) : g;
        const old = l.redo ? pool.filter(L => !g.includes(L)) : LETTERS.slice(0, l.upto - g.length);   // önceki derslerin harfleri
        // Eşleştirme en az 4 çift olsun; tamamlayan harflerin puanı değişmez
        const pairs = l.redo ? g.concat(U.sample(old, Math.max(0, 4 - g.length))) : g;
        const withFam = g.filter(L => familyOf(L.id));
        return {
          intro: g.map(L => ({ kind: 'letter', L, again: !!l.redo })),
          ex: [
            ...U.shuffle(g).map(L => Ex.letterListen(L, pool)),
            { ...Ex.letterMatch(pairs), letters: l.letters },
            ...U.shuffle(g).map(L => Ex.letterName(L, pool)),
            Ex.dotCount(U.pick(g)),
            ...U.sample(g, 2).map(L => Ex.letterLook(L, pool)),
            ...U.sample(withFam, 2).map(L => Ex.familyPick(L)),
            Ex.pop(U.pick(g), popPool),
            ...U.sample(old, 2).map(L => Ex.recall(L, pool)),        // aralıklı tekrar
            Ex.trace(U.pick(g))
          ]
        };
      }
      case 'exam': {
        // Kontrol sınavı: tanıtım yok, son öğrenilen harflere ağırlık
        const pool = LETTERS.slice(0, l.upto), fresh = pool.slice(-8);
        const qs = [...U.shuffle(fresh), ...U.sample(pool.slice(0, -8), Math.min(4, pool.length - 8))];
        return {
          intro: [],
          ex: U.shuffle([
            ...qs.slice(0, 6).map(L => Ex.letterListen(L, pool)),
            ...qs.slice(6, 9).map(L => Ex.letterName(L, pool)),
            ...qs.slice(9, 12).map(L => familyOf(L.id) ? Ex.familyPick(L) : Ex.letterLook(L, pool))
          ])
        };
      }
      case 'family': {
        const fam = l.letters.map(id => LBY[id]);
        return {
          intro: [{ kind: 'chart', title: 'Bu harfler kardeş: noktalarına dikkat!', items: fam.map(L => ({ ar: L.ch, lat: L.name + ' · ' + dotText(L).replace(/\.$/, ''), say: L.arName })) }],
          ex: [
            ...U.shuffle(fam).map(L => Ex.famListen(L, fam)),
            ...U.shuffle(fam).map(L => Ex.dotCount(L)),
            ...U.shuffle(fam).filter(L => familyOf(L.id)).map(L => Ex.familyPick(L)),
            ...U.sample(fam, 3).map(L => Ex.letterName(L, fam)),
            ...U.sample(fam, 2).map(L => Ex.famListen(L, fam))
          ]
        };
      }
      case 'sylDrill': {
        const ls = LETTERS.slice(l.range[0], l.range[1]);
        return {
          intro: [{ kind: 'chart', title: 'Önce dinle: üstün · esre · ötre', items: U.sample(ls, 5).flatMap(L => HAREKE.map(h => syl(L, h))), cols3: true }],
          ex: [
            ...U.sample(ls, 6).map(L => Ex.sylListenMix(L)),
            ...U.sample(ls, 4).map(L => Ex.sylListen(L, U.pick(HAREKE), ls)),
            ...U.sample(ls, 3).map(L => Ex.sylLook(L, U.pick(HAREKE), ls)),
            ...U.sample(ls, 2).map(L => Ex.harekeName(L))
          ]
        };
      }
      case 'review': {
        // Günlük tekrar: ustalığı düşen harfler (l.letters), ayırt etmek için öğrenilmiş harflerle karışık
        const g = l.letters.map(id => LBY[id]), pool = l.pool && l.pool.length >= 4 ? l.pool : LETTERS.slice(0, 8);
        return {
          intro: [],
          ex: U.shuffle([
            ...g.map(L => Ex.letterListen(L, pool)),
            ...g.map(L => Ex.letterName(L, pool)),
            ...g.map(L => familyOf(L.id) ? Ex.familyPick(L) : Ex.letterLook(L, pool)),
            ...U.sample(g, Math.min(3, g.length)).map(L => Ex.recall(L, pool))
          ])
        };
      }
      case 'letterReview': {
        const p = U.sample(LETTERS, 10);
        return {
          intro: [{ kind: 'chart', title: 'Bütün harfler', items: LETTERS.map(L => ({ ar: L.ch, lat: L.name, say: L.arName })) }],
          ex: [
            ...p.slice(0, 4).map(L => Ex.letterListen(L, LETTERS)),
            Ex.letterMatch(U.sample(LETTERS, 4)),
            ...p.slice(4, 7).map(L => Ex.letterLook(L, LETTERS)),
            ...U.sample(LETTERS.filter(L => familyOf(L.id)), 2).map(L => Ex.familyPick(L)),
            Ex.pop(p[7], U.sample(LETTERS, 6).concat(p[7])),
            ...p.slice(8, 10).map(L => Ex.letterName(L, LETTERS))
          ]
        };
      }
      case 'forms': {
        const g = l.letters.map(id => LBY[id]);
        const pos = ['ini', 'med', 'fin'];
        return {
          intro: g.map(L => ({ kind: 'forms', L })),
          ex: [
            ...U.shuffle(g).map(L => Ex.formPick(L, U.pick(pos), g)),
            Ex.formMatch(U.sample(g, 4)),
            ...U.sample(g, 3).map(L => Ex.formReverse(L, U.pick(pos), g))
          ]
        };
      }
      case 'hareke': {
        const h = HAREKE_BY[l.h];
        const t = U.pick(LETTERS);
        return {
          intro: [{ kind: 'hareke', h }, { kind: 'chart', title: `${h.name} ile oku`, items: LETTERS.map(L => syl(L, h)) }],
          ex: [
            ...U.sample(LETTERS, 5).map(L => Ex.sylListen(L, h, LETTERS)),
            Ex.itemMatch(U.sample(LETTERS, 4).map(L => syl(L, h))),
            ...U.sample(LETTERS, 3).map(L => Ex.sylLook(L, h, LETTERS)),
            Ex.popText(syl(t, h).ar, syl(t, h).say, U.sample(LETTERS, 5).concat(t).map(L => syl(L, h).ar))
          ]
        };
      }
      case 'harekeMix': {
        const ls = LETTERS.slice(l.range[0], l.range[1]);
        const t = U.pick(ls), th = U.pick(HAREKE), target = syl(t, th);
        const popPool = HAREKE.map(h => syl(t, h).ar).concat(U.sample(ls, 3).map(L => syl(L, th).ar));
        return {
          intro: [{ kind: 'chart', title: 'Üstün · Esre · Ötre', items: ls.flatMap(L => HAREKE.map(h => syl(L, h))), cols3: true }],
          ex: [
            ...U.sample(ls, 5).map(L => Ex.sylListenMix(L)),
            ...U.sample(ls, 3).map(L => Ex.harekeName(L)),
            Ex.itemMatch(U.sample(ls, 4).map(L => syl(L, U.pick(HAREKE)))),
            ...U.sample(ls, 2).map(L => Ex.sylListen(L, U.pick(HAREKE), ls)),
            Ex.popText(target.ar, target.say, popPool)
          ]
        };
      }
      case 'sign': {
        const s = SIGNS[l.sign], items = s.items, t = U.pick(items);
        return {
          intro: [{ kind: 'sign', s }, { kind: 'chart', title: `${s.name} ile oku`, items }],
          ex: [
            ...U.sample(items, 5).map(it => Ex.itemListen(it, items)),
            Ex.itemMatch(others(items, { ar: '' }, 4, x => x.lat)),
            ...U.sample(items, 3).map(it => Ex.itemLook(it, items)),
            Ex.popText(t.ar, t.say, U.sample(items, 5).concat(t).map(x => x.ar))
          ]
        };
      }
      case 'signMix': {
        const all = Object.values(SIGNS).flatMap(s => s.items);
        return {
          intro: [{ kind: 'chart', title: 'Hatırlayalım', items: Object.values(SIGNS).flatMap(s => U.sample(s.items, 3)) }],
          ex: [
            ...U.sample(all, 5).map(it => Ex.signName(it)),
            ...U.sample(all, 5).map(it => Ex.itemListen(it, all)),
            Ex.itemMatch(others(all, { ar: '' }, 4, x => x.lat))
          ]
        };
      }
      case 'words': {
        const ws = l.words.map(i => WORDS[i]);
        return {
          intro: ws.map(w => ({ kind: 'word', w })),
          ex: [
            ...U.shuffle(ws).map(w => Ex.build(w)),
            ...U.sample(ws, 3).map(w => Ex.wordListen(w, ws)),
            ...U.sample(ws, 2).map(w => Ex.wordPic(w, ws)),
            Ex.wordMatch(U.sample(ws, 4))
          ]
        };
      }
      case 'sentences': {
        const ss = l.items.map(i => SENTENCES[i]);
        return {
          intro: ss.map(s => ({ kind: 'sentence', s })),
          ex: [
            ...U.shuffle(ss).map(s => Ex.buildSentence(s)),
            ...U.sample(ss, 3).map(s => Ex.sentListen(s, ss)),
            ...U.sample(ss, 3).map(s => Ex.sentMeaning(s, ss))
          ]
        };
      }
    }
    return { intro: [], ex: [] };
  }
};

/* ---------------- Tanıtım kartları ---------------- */
const Cards = {
  render(c, root) {
    let html = '', auto = null;
    switch (c.kind) {
      case 'letter': {
        const L = c.L;
        html = `<div class="card">
          <span class="tag">${c.again ? 'Hatırlayalım' : 'Yeni harf'}: ${L.name}</span>
          ${Memo.html(L)}
        </div>`;
        auto = () => Memo.mount(root, L);
        break;
      }
      case 'forms': {
        const L = c.L, f = letterForms(L);
        html = `<div class="card">
          <span class="tag">Harfin şekilleri</span>
          <button class="big-letter" data-say="${L.arName}">${arHtml(L.ch, 'xxl')}</button>
          <div class="lname">${L.name}</div>
          <div class="forms">${['iso', 'ini', 'med', 'fin'].map(p => `<div class="form"><small>${POS_NAMES[p]}</small>${arHtml(f[p], 'lg')}</div>`).join('')}</div>
          <p class="hint">${L.joins ? '🔗 Bu harf kendinden sonraki harfe bağlanır.' : '✋ Bu harf kendinden sonraki harfe bağlanmaz!'}</p>
          <button class="example" data-say="${L.word}"><span class="emo">${L.emoji}</span>${arHtml(L.word, 'lg')}<span class="tr">${L.wordTr}</span></button>
        </div>`;
        auto = () => Voice.instruct(`${L.name} harfinin şekilleri.`, L.arName);
        break;
      }
      case 'hareke': {
        const h = c.h, s = syl(LBY.ba, h);
        html = `<div class="card">
          <span class="tag">Hareke</span>
          <button class="big-letter" data-say="${s.say}">${arHtml(s.ar, 'mega')}</button>
          <div class="lname">${h.name} = "${h.vowel}"</div>
          <p class="hint">${h.desc}</p>
          <div class="chips-ar">${['alif', 'ba', 'ta', 'mim', 'nun'].map(id => { const x = syl(LBY[id], h); return `<button data-say="${x.say}">${arHtml(x.ar, 'lg')}<small>${x.lat}</small></button>`; }).join('')}</div>
        </div>`;
        auto = () => Voice.instruct(`Bu işaretin adı ${h.name}. Harfe ${h.vowel} sesi verir.`, s.say);
        break;
      }
      case 'sign': {
        const s = c.s;
        html = `<div class="card">
          <span class="tag">Okuma işareti</span>
          <button class="big-letter" data-say="${s.sample}">${arHtml(s.sample, 'mega')}</button>
          <div class="lname">${s.name}</div>
          <p class="hint">${s.desc}</p>
          <div class="chips-ar">${s.items.slice(0, 4).map(x => `<button data-say="${x.say}">${arHtml(x.ar, 'lg')}<small>${x.lat}</small></button>`).join('')}</div>
        </div>`;
        auto = () => Voice.instruct(`Bu işaretin adı ${s.name}.`, s.sample);
        break;
      }
      case 'chart': {
        html = `<div class="card">
          <span class="tag">${c.title}</span>
          <p class="tip">👆 Dokun ve dinle!</p>
          <div class="chart ${c.cols3 ? 'c3' : ''}">${c.items.map(it => `<button data-say="${it.say}">${arHtml(it.ar, 'lg')}<small>${it.lat}</small></button>`).join('')}</div>
        </div>`;
        auto = () => Voice.instruct('Dokun ve dinle!');
        break;
      }
      case 'word': {
        const w = c.w;
        html = `<div class="card">
          <span class="tag">Yeni kelime</span>
          <div class="emo huge">${w.emoji}</div>
          <button class="big-letter" data-say="${w.ar}">${arHtml(w.ar, 'xxl')}</button>
          <div class="lname">${w.tr}</div>
          <div class="chips-ar">${w.parts.map(p => `<button data-say="${p}">${arHtml(p, 'lg')}</button>`).join('<span class="plus">+</span>')}</div>
          <p class="tip">👆 Hecelere tek tek dokun, sonra bütün kelimeyi dinle!</p>
        </div>`;
        auto = () => Voice.instruct(w.tr, w.ar);
        break;
      }
      case 'sentence': {
        const s = c.s;
        html = `<div class="card">
          <span class="tag">Yeni cümle</span>
          <div class="emo huge">${s.emoji}</div>
          <button class="big-letter" data-say="${s.ar}">${arHtml(s.ar, 'xl')}</button>
          <div class="lname sm">${s.tr}</div>
          <div class="chips-ar">${s.words.map(p => `<button data-say="${p}">${arHtml(p, 'lg')}</button>`).join('')}</div>
          <p class="tip">👆 Kelimelere dokun, sonra bütün cümleyi dinle!</p>
        </div>`;
        auto = () => Voice.instruct(s.tr, s.ar);
        break;
      }
    }
    Memo.stop();
    root.innerHTML = html;
    bindSay(root);
    if (auto) {
      if (c.kind === 'letter') auto();
      else setTimeout(auto, 250);
    }
  }
};

/* ---------------- Oyunlar ---------------- */
const head = (prompt, spk) =>
  `<div class="q-head"><div class="mini">${typeof heroBadge === 'function' && App.S ? heroBadge(App.S.avatar, 'sm', 'live q-hero') : '🦉'}</div><div class="q-prompt">${prompt}</div>${spk ? '<button class="spk" data-spk aria-label="Dinle">🔊</button>' : ''}</div>`;

const Games = {
  render(ex, root, ctx) {
    switch (ex.kind) {
      case 'choice': return Games.choice(ex, root, ctx);
      case 'match': return Games.match(ex, root, ctx);
      case 'pop': return Games.pop(ex, root, ctx);
      case 'build': return Games.build(ex, root, ctx);
      case 'trace': return Games.trace(ex, root, ctx);
    }
  },

  choice(ex, root, ctx) {
    const n = ex.options.length;
    root.innerHTML = head(ex.prompt, !!ex.say) +
      (ex.show ? `<div class="q-show">${ex.show}</div>` : '') +
      `<div class="opts n${n} ${ex.wide ? 'wide' : ''} wait">${ex.options.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>`;
    // Tahmini önlemek için: soru sesi bitmeden şıklar açılmaz
    const box = root.querySelector('.opts');
    let ready = false;
    const open = () => { if (ready) return; ready = true; box.classList.remove('wait'); };
    Promise.race([Voice.instruct(ex.prompt, ex.say), new Promise(r => setTimeout(r, 6000))]).then(() => setTimeout(open, 150));
    const spk = root.querySelector('[data-spk]');
    if (spk) spk.onclick = () => Voice.ar(ex.say);
    let locked = false;
    root.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      if (locked) return;
      if (!ready) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
      const o = ex.options[+b.dataset.i];
      locked = true;
      root.querySelectorAll('.opt').forEach(x => { if (x !== b) x.classList.add('fade'); });
      if (o.v === ex.answer) {
        b.classList.add('ok');
        ctx.correct();
        Voice.ar(ex.after || ex.say || '');
        setTimeout(ctx.done, 1300);
      } else {
        // Yanlış: doğru cevap gösterilir, soru dersin sonunda tekrar sorulur
        b.classList.add('bad');
        const right = [...root.querySelectorAll('.opt')].find(x => ex.options[+x.dataset.i].v === ex.answer);
        if (right) { right.classList.remove('fade'); right.classList.add('ok', 'reveal'); }
        ctx.wrong(ex, o.v);
        if (ex.hintText) toast('💡 ' + ex.hintText);
        setTimeout(() => Voice.ar(ex.after || ex.say || ''), 500);
        setTimeout(ctx.done, 2600);
      }
    }));
  },

  match(ex, root, ctx) {
    const flip = !!ex.flip;
    const cards = U.shuffle(ex.pairs.flatMap(p => [{ k: p.k, s: 'a', ...p.a }, { k: p.k, s: 'b', ...p.b }]));
    root.innerHTML = head(ex.prompt, false) +
      `<div class="mgrid n${cards.length}">${cards.map((c, i) => `<button class="mcard${flip ? ' hidden' : ''}" data-i="${i}"><span class="face">${c.html}</span><span class="back">❓</span></button>`).join('')}</div>`;
    Voice.instruct(ex.prompt);
    let sel = null, left = ex.pairs.length, busy = false;
    root.querySelectorAll('.mcard').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, c = cards[i];
      if (busy || b.classList.contains('done')) return;
      if (sel && sel.i === i) { if (!flip) { b.classList.remove('sel'); sel = null; } return; }
      if (c.say) Voice.ar(c.say); else Sound.play('tap');
      b.classList.remove('hidden');
      if (!sel) { sel = { i, b, c }; b.classList.add('sel'); return; }
      const a = sel; sel = null;
      if (a.c.k === c.k && a.c.s !== c.s) {
        [a.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); });
        left--;
        ctx.correct(true);
        if (!left) { ctx.praise(); setTimeout(ctx.done, 1000); }
      } else {
        busy = true;
        b.classList.add('sel');
        setTimeout(() => {
          [a.b, b].forEach(x => x.classList.add('bad'));
          ctx.wrong(flip ? { noHeart: true } : null);
          setTimeout(() => {
            [a.b, b].forEach(x => { x.classList.remove('bad', 'sel'); if (flip) x.classList.add('hidden'); });
            busy = false;
          }, flip ? 650 : 450);
        }, flip ? 450 : 0);
      }
    }));
  },

  pop(ex, root, ctx) {
    root.innerHTML = head(`${arHtml(ex.target, 'md')} olan balonları patlat!`, true) +
      `<div class="pop-count">🎈 <b id="pc">0</b> / ${ex.need}</div><div class="sky"></div>`;
    Voice.instruct('Aynısını taşıyan balonları patlat!', ex.say);
    root.querySelector('[data-spk]').onclick = () => Voice.ar(ex.say);
    const sky = root.querySelector('.sky'), pc = root.querySelector('#pc');
    const rest = ex.pool.filter(x => x !== ex.target);
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#ff9ff3', '#5f27cd', '#ff9f43', '#54a0ff'];
    let hits = 0, ended = false, lastTarget = 0, count = 0;
    const spawn = () => {
      if (ended) return;
      count++;
      const isT = !rest.length || Math.random() < 0.42 || count - lastTarget >= 3;
      if (isT) lastTarget = count;
      const txt = isT ? ex.target : U.pick(rest);
      const b = document.createElement('button');
      b.className = 'balloon';
      b.style.left = (4 + Math.random() * 72) + '%';
      b.style.setProperty('--bc', U.pick(colors));
      b.style.animationDuration = (5.5 + Math.random() * 2.5) + 's';
      b.innerHTML = arHtml(txt, 'lg');
      b.addEventListener('animationend', () => b.remove());
      b.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (ended || b.classList.contains('popped')) return;
        if (txt === ex.target) {
          b.style.top = getComputedStyle(b).top;
          b.style.animation = 'none';
          b.classList.add('popped');
          Sound.play('pop');
          hits++; pc.textContent = hits;
          ctx.correct(true);
          setTimeout(() => b.remove(), 320);
          if (hits >= ex.need) {
            ended = true; clearInterval(iv);
            ctx.praise();
            setTimeout(ctx.done, 1100);
          }
        } else {
          b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope');
          ctx.wrong();
        }
      });
      sky.appendChild(b);
    };
    spawn();
    const iv = setInterval(spawn, 950);
    return () => { ended = true; clearInterval(iv); };
  },

  build(ex, root, ctx) {
    const order = ex.pieces;
    let mixed = U.shuffle(order.map((p, i) => ({ p, i })));
    if (order.length > 1 && mixed.every((x, j) => x.i === j)) mixed = mixed.reverse();
    root.innerHTML = head(ex.prompt, true) +
      `<div class="b-pic"><span class="emo">${ex.emoji}</span><span class="nm">${ex.tr}</span></div>
       <div class="slots" dir="rtl">${order.map((_, i) => `<span class="slot" data-s="${i}"></span>`).join('')}</div>
       <div class="pieces" dir="rtl">${mixed.map((x, j) => `<button class="piece" data-j="${j}">${arHtml(x.p, 'lg')}</button>`).join('')}</div>
       <p class="tip">Arapça sağdan sola okunur ⬅️</p>`;
    Voice.instruct(ex.prompt, ex.say);
    root.querySelector('[data-spk]').onclick = () => Voice.ar(ex.say);
    const slots = root.querySelectorAll('.slot');
    let next = 0, finished = false;
    root.querySelectorAll('.piece').forEach(b => b.addEventListener('click', () => {
      if (finished) return;
      const x = mixed[+b.dataset.j];
      if (x.p === order[next]) {
        slots[next].innerHTML = arHtml(x.p, 'lg');
        slots[next].classList.add('filled');
        b.classList.add('used'); b.disabled = true;
        next++;
        Sound.play('tap');
        if (next === order.length) {
          finished = true;
          ctx.correct();
          const box = root.querySelector('.slots');
          setTimeout(() => {
            box.outerHTML = `<div class="b-full">${arHtml(ex.say, 'xl')}</div>`;
            Voice.ar(ex.say);
          }, 450);
          setTimeout(ctx.done, 2300);
        } else {
          Voice.ar(x.p);
        }
      } else {
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        ctx.wrong();
      }
    }));
  },

  trace(ex, root, ctx) {
    root.innerHTML = head(`<b>${ex.name}</b> harfini parmağınla yaz!`, true) +
      `<div class="trace-wrap"><canvas class="tg"></canvas><canvas class="td"></canvas></div>
       <div class="row"><button class="btn ghost" data-a="clr">🧽 Sil</button><button class="btn ok" data-a="chk">✅ Bitti</button></div>`;
    Voice.instruct(`${ex.name} harfini parmağınla yaz!`, ex.say);
    root.querySelector('[data-spk]').onclick = () => Voice.ar(ex.say);
    const wrap = root.querySelector('.trace-wrap'), g = root.querySelector('.tg'), d = root.querySelector('.td');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const font = s => `700 ${s}px "Noto Naskh Arabic", "Amiri", "Geeza Pro", serif`;
    let W = 0, brush = 20, maskStrict = null, maskWide = null, drawn = false, solved = false, last = null, ready = false;

    const glyph = (c, mode, color, lw) => {
      const size = W * 0.6;
      c.font = font(size); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.lineJoin = 'round'; c.lineCap = 'round';
      const m = c.measureText(ex.ch);
      const asc = m.actualBoundingBoxAscent || size * 0.6, desc = m.actualBoundingBoxDescent || size * 0.2;
      const y = W / 2 + (asc - desc) / 2;
      let x = W / 2;
      if (m.actualBoundingBoxLeft !== undefined) x = W / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
      if (mode === 'guide') {
        c.fillStyle = '#ece8fb'; c.fillText(ex.ch, x, y);
        c.setLineDash([lw, lw * 0.9]); c.strokeStyle = '#a99ef0'; c.lineWidth = Math.max(2, lw * 0.25);
        c.strokeText(ex.ch, x, y); c.setLineDash([]);
      } else {
        c.fillStyle = color; c.fillText(ex.ch, x, y);
        if (lw) { c.strokeStyle = color; c.lineWidth = lw; c.strokeText(ex.ch, x, y); }
      }
    };
    const mask = lw => {
      const c = document.createElement('canvas'); c.width = W; c.height = W;
      const cx = c.getContext('2d'); glyph(cx, 'fill', '#000', lw);
      return cx.getImageData(0, 0, W, W).data;
    };
    const setup = async () => {
      try { await document.fonts.load(font(100), ex.ch); } catch (e) { /* yok say */ }
      W = Math.max(200, Math.round(wrap.clientWidth));
      [g, d].forEach(c => { c.width = W * dpr; c.height = W * dpr; });
      brush = Math.max(16, W * 0.075);
      const gc = g.getContext('2d'); gc.setTransform(dpr, 0, 0, dpr, 0, 0); glyph(gc, 'guide', null, brush * 0.5);
      maskStrict = mask(0);
      maskWide = mask(brush * 2.4);
      const dc = d.getContext('2d'); dc.setTransform(dpr, 0, 0, dpr, 0, 0);
      dc.lineCap = 'round'; dc.lineJoin = 'round'; dc.lineWidth = brush; dc.strokeStyle = '#6c5ce7'; dc.fillStyle = '#6c5ce7';
      ready = true;
    };
    setup();

    const pt = e => { const r = d.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
    d.addEventListener('pointerdown', e => {
      if (!ready || solved) return;
      e.preventDefault();
      try { d.setPointerCapture(e.pointerId); } catch (er) { /* yok say */ }
      last = pt(e);
      const c = d.getContext('2d');
      c.beginPath(); c.arc(last[0], last[1], brush / 2, 0, Math.PI * 2); c.fill();
      drawn = true;
    });
    d.addEventListener('pointermove', e => {
      if (!last) return;
      e.preventDefault();
      const p = pt(e), c = d.getContext('2d');
      c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(p[0], p[1]); c.stroke();
      last = p;
    });
    const up = () => { last = null; };
    d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up); d.addEventListener('pointerleave', up);

    root.querySelector('[data-a="clr"]').onclick = () => {
      if (solved) return;
      d.getContext('2d').clearRect(0, 0, W, W); drawn = false; Sound.play('tap');
    };
    root.querySelector('[data-a="chk"]').onclick = () => {
      if (solved || !ready) return;
      if (!drawn) { Voice.tr('Önce harfi parmağınla yaz!'); toast('✍️ Önce harfi parmağınla yaz!'); return; }
      const c = document.createElement('canvas'); c.width = W; c.height = W;
      const cx = c.getContext('2d'); cx.drawImage(d, 0, 0, W, W);
      const u = cx.getImageData(0, 0, W, W).data;
      let m = 0, cov = 0, ink = 0, out = 0;
      for (let i = 3; i < u.length; i += 12) {
        const isM = maskStrict[i] > 100, isI = u[i] > 60;
        if (isM) { m++; if (isI) cov++; }
        if (isI) { ink++; if (maskWide[i] < 40) out++; }
      }
      const coverage = cov / Math.max(1, m), outside = out / Math.max(1, ink);
      if (coverage >= 0.55 && outside <= 0.4) {
        solved = true;
        wrap.classList.add('solved');
        App.S.traced = (App.S.traced || 0) + 1;
        ctx.correct();
        setTimeout(ctx.done, 1400);
      } else {
        ctx.wrong();
        toast(coverage < 0.55 ? '🖍️ Harfin tamamının üzerinden geç!' : '🎯 Çizginin dışına çok çıktın, tekrar dene!');
        d.getContext('2d').clearRect(0, 0, W, W); drawn = false;
      }
    };
  }
};
