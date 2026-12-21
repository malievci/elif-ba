'use strict';
/* =========================================================
   Elif – Harf tanıtımı: büyük harf, adı ve seslendirmesi.
   (Nokta bilgisi alıştırmalarda kullanılır.)
   ========================================================= */

/* dots: nokta sayısı, pos: noktaların yeri */
const MEMO = {
  alif: { dots: 0 },
  ba: { dots: 1, pos: 'alt' },
  ta: { dots: 2, pos: 'üst' },
  tha: { dots: 3, pos: 'üst' },
  jim: { dots: 1, pos: 'iç' },
  hha: { dots: 0 },
  kha: { dots: 1, pos: 'üst' },
  dal: { dots: 0 },
  dhal: { dots: 1, pos: 'üst' },
  ra: { dots: 0 },
  zay: { dots: 1, pos: 'üst' },
  sin: { dots: 0 },
  shin: { dots: 3, pos: 'üst' },
  sad: { dots: 0 },
  dad: { dots: 1, pos: 'üst' },
  tta: { dots: 0 },
  zza: { dots: 1, pos: 'üst' },
  ayn: { dots: 0 },
  ghayn: { dots: 1, pos: 'üst' },
  fa: { dots: 1, pos: 'üst' },
  qaf: { dots: 2, pos: 'üst' },
  kaf: { dots: 0 },
  lam: { dots: 0 },
  mim: { dots: 0 },
  nun: { dots: 1, pos: 'üst' },
  waw: { dots: 0 },
  ha: { dots: 0 },
  ya: { dots: 2, pos: 'alt' }
};

/* Noktasız gövdeler ve kardeş harf aileleri */
const BODY = { ba: 'ٮ', ta: 'ٮ', tha: 'ٮ', jim: 'ح', kha: 'ح', dhal: 'د', zay: 'ر', shin: 'س', dad: 'ص', zza: 'ط', ghayn: 'ع', fa: 'ڡ', qaf: 'ٯ', nun: 'ں', ya: 'ى' };
const FAMILIES = [['ba', 'ta', 'tha'], ['jim', 'hha', 'kha'], ['dal', 'dhal'], ['ra', 'zay'], ['sin', 'shin'], ['sad', 'dad'], ['tta', 'zza'], ['ayn', 'ghayn'], ['fa', 'qaf']];
const familyOf = id => FAMILIES.find(f => f.includes(id)) || null;
const POS_TEXT = { alt: 'altında', 'üst': 'üstünde', 'iç': 'içinde' };

function dotText(L) {
  const m = MEMO[L.id];
  return m.dots ? `${L.name} harfinin ${POS_TEXT[m.pos]} ${m.dots} nokta var.` : `${L.name} harfinin hiç noktası yok.`;
}

/* Noktaları renkli gösteren katmanlı harf */
function layeredGlyph(L, cls = '') {
  const body = BODY[L.id];
  return `<span class="lg-wrap ${cls}">${body ? `<span class="ar lg-full">${L.ch}</span><span class="ar lg-body">${body}</span>` : `<span class="ar lg-body">${L.ch}</span>`}</span>`;
}

const wait = ms => new Promise(r => setTimeout(r, ms));

const Memo = {
  token: 0,

  html(L) {
    return `<div class="memo plain" data-memo="${L.id}">
      <button class="big-letter m-say" data-say="${L.arName}" aria-label="${L.name} harfini dinle">${arHtml(L.ch, 'mega')}</button>
      <div class="lname">${L.name}</div>
      <button class="btn yel m-say2" data-say="${L.arName}">🔊 Dinle</button>
    </div>`;
  },

  // Yalnızca harfin adı seslendirilir
  async play(root, L) {
    const tok = ++this.token;
    await wait(300);
    if (tok !== this.token || !root.isConnected) return;
    await Voice.ar(L.arName);
  },

  mount(root, L) { this.play(root, L); },

  stop() { this.token++; }
};
