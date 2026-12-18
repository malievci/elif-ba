'use strict';
/* =========================================================
   Elif – İçerik verileri (harfler, harekeler, kelimeler, aşamalar)
   ========================================================= */

const HR = {
  fatha: '\u064E', kasra: '\u0650', damma: '\u064F', sukun: '\u0652',
  shadda: '\u0651', an: '\u064B', in: '\u064D', un: '\u064C'
};
const TATWEEL = '\u0640';

/* id, harf, Türkçe adı, Arapça adı (seslendirme), okunuş, sonraki harfe bağlanır mı,
   örnek kelime, anlamı, emoji, ses ipucu */
const LETTERS = [
  ['alif', 'ا', 'Elif', 'أَلِف', '', false, 'أَسَد', 'aslan', '🦁', 'Kendi sesi yoktur; üzerindeki harekeye göre "a, i, u" diye okunur.'],
  ['ba', 'ب', 'Be', 'بَاء', 'b', true, 'بَطَّة', 'ördek', '🦆', 'Dudaklar kapanıp açılır: "b".'],
  ['ta', 'ت', 'Te', 'تَاء', 't', true, 'تُفَّاح', 'elma', '🍎', 'Dil ucu üst dişlerin arkasına değer: "t".'],
  ['tha', 'ث', 'Se', 'ثَاء', 'ŝ', true, 'ثَعْلَب', 'tilki', '🦊', 'Dil ucu dişlerin arasından hafifçe çıkar: peltek "s".'],
  ['jim', 'ج', 'Cim', 'جِيم', 'c', true, 'جَمَل', 'deve', '🐪', 'Türkçedeki "c" sesi gibi.'],
  ['hha', 'ح', 'Ha', 'حَاء', 'ḥ', true, 'حِصَان', 'at', '🐴', 'Boğazın ortasından nefesli, yumuşak "h".'],
  ['kha', 'خ', 'Hı', 'خَاء', 'ḫ', true, 'خَرُوف', 'koyun', '🐑', 'Gırtlaktan hırıltılı, kalın "h".'],
  ['dal', 'د', 'Dal', 'دَال', 'd', false, 'دُبّ', 'ayı', '🐻', 'Türkçedeki "d" sesi gibi.'],
  ['dhal', 'ذ', 'Zel', 'ذَال', 'ẑ', false, 'ذُرَة', 'mısır', '🌽', 'Dil ucu dişlerin arasında: peltek "z".'],
  ['ra', 'ر', 'Ra', 'رَاء', 'r', false, 'رَجُل', 'adam', '👨', 'Dil ucu titreyerek: "r".'],
  ['zay', 'ز', 'Ze', 'زَاي', 'z', false, 'زَرَافَة', 'zürafa', '🦒', 'Türkçedeki "z" sesi gibi.'],
  ['sin', 'س', 'Sin', 'سِين', 's', true, 'سَمَكَة', 'balık', '🐟', 'İnce ve keskin "s".'],
  ['shin', 'ش', 'Şın', 'شِين', 'ş', true, 'شَمْس', 'güneş', '☀️', 'Türkçedeki "ş" sesi gibi.'],
  ['sad', 'ص', 'Sad', 'صَاد', 'ṣ', true, 'صَقْر', 'şahin', '🦅', 'Kalın ve dolgun "s".'],
  ['dad', 'ض', 'Dad', 'ضَاد', 'ḍ', true, 'ضِفْدَع', 'kurbağa', '🐸', 'Dilin yanı azı dişlerine değer: kalın "d".'],
  ['tta', 'ط', 'Tı', 'طَاء', 'ṭ', true, 'طَائِرَة', 'uçak', '✈️', 'Kalın ve dolgun "t".'],
  ['zza', 'ظ', 'Zı', 'ظَاء', 'ẓ', true, 'ظَرْف', 'zarf', '✉️', 'Dil ucu dişlerin arasında: kalın peltek "z".'],
  ['ayn', 'ع', 'Ayn', 'عَيْن', 'ʿ', true, 'عِنَب', 'üzüm', '🍇', 'Boğazın ortasından sıkıştırılarak çıkan ses.'],
  ['ghayn', 'غ', 'Ğayn', 'غَيْن', 'ğ', true, 'غَزَال', 'ceylan', '🦌', 'Gırtlaktan, gargara yapar gibi "ğ".'],
  ['fa', 'ف', 'Fe', 'فَاء', 'f', true, 'فِيل', 'fil', '🐘', 'Üst dişler alt dudağa değer: "f".'],
  ['qaf', 'ق', 'Kaf', 'قَاف', 'q', true, 'قَمَر', 'ay', '🌙', 'Dilin en arkasından: kalın "k".'],
  ['kaf', 'ك', 'Kef', 'كَاف', 'k', true, 'كِتَاب', 'kitap', '📖', 'İnce "k".'],
  ['lam', 'ل', 'Lam', 'لَام', 'l', true, 'لَيْمُون', 'limon', '🍋', 'Türkçedeki "l" sesi gibi.'],
  ['mim', 'م', 'Mim', 'مِيم', 'm', true, 'مَوْز', 'muz', '🍌', 'Dudaklar kapanır: "m".'],
  ['nun', 'ن', 'Nun', 'نُون', 'n', true, 'نَحْلَة', 'arı', '🐝', 'Türkçedeki "n" sesi gibi.'],
  ['waw', 'و', 'Vav', 'وَاو', 'w', false, 'وَرْدَة', 'gül', '🌹', 'Dudaklar yuvarlanır: "v / w".'],
  ['ha', 'ه', 'He', 'هَاء', 'h', true, 'هَدِيَّة', 'hediye', '🎁', 'Göğüsten gelen yumuşak "h".'],
  ['ya', 'ي', 'Ye', 'يَاء', 'y', true, 'يَد', 'el', '✋', 'Türkçedeki "y" sesi gibi.']
].map(([id, ch, name, arName, lat, joins, word, wordTr, emoji, hint], idx) =>
  ({ id, ch, name, arName, lat, joins, word, wordTr, emoji, hint, idx }));

const LBY = Object.fromEntries(LETTERS.map(l => [l.id, l]));

const POS_NAMES = { iso: 'Tek', ini: 'Başta', med: 'Ortada', fin: 'Sonda' };

function letterForms(L) {
  const t = TATWEEL;
  return L.joins
    ? { iso: L.ch, ini: L.ch + t, med: t + L.ch + t, fin: t + L.ch }
    : { iso: L.ch, ini: L.ch, med: t + L.ch, fin: t + L.ch };
}

/* ---------- Harekeler ---------- */
const HAREKE = [
  { id: 'fatha', mark: HR.fatha, name: 'Üstün', vowel: 'a', desc: 'Harfin üstüne konan küçük eğik çizgi. Harfe "a" sesi verir.' },
  { id: 'kasra', mark: HR.kasra, name: 'Esre', vowel: 'i', desc: 'Harfin altına konan küçük eğik çizgi. Harfe "i" sesi verir.' },
  { id: 'damma', mark: HR.damma, name: 'Ötre', vowel: 'u', desc: 'Harfin üstüne konan küçük "vav" şekli. Harfe "u" sesi verir.' }
];
const HAREKE_BY = Object.fromEntries(HAREKE.map(h => [h.id, h]));

function syl(L, h) {
  let base = L.ch;
  if (L.id === 'alif') base = h.id === 'kasra' ? 'إ' : 'أ';
  const ar = base + h.mark;
  return { ar, lat: L.lat + h.vowel, say: ar };
}

/* ---------- Okuma işaretleri ---------- */
const SIGN_LETTERS = ['ba', 'ta', 'dal', 'ra', 'nun', 'kaf', 'lam', 'mim'];
const SIGNS = {
  sukun: {
    id: 'sukun', name: 'Cezm', sample: 'أَبْ',
    desc: 'Harfin üstündeki küçük yuvarlak. Harf harekesiz okunur ve önündeki harfe bağlanır: "ab".',
    items: [['أَبْ', 'ab'], ['أَمْ', 'am'], ['قُلْ', 'qul'], ['مِنْ', 'min'], ['لَمْ', 'lam'], ['هَلْ', 'hal'], ['عَنْ', 'ʿan'], ['قَدْ', 'qad']]
  },
  shadda: {
    id: 'shadda', name: 'Şedde', sample: 'رَبَّ',
    desc: 'Harfin üstündeki küçük "w" gibi işaret. Harf iki kere okunur, üstüne basılır: "rab-ba".',
    items: [['إِنَّ', 'inna'], ['ثُمَّ', 'ŝumma'], ['رَبِّ', 'rabbi'], ['أُمِّ', 'ummi'], ['حَقَّ', 'ḥaqqa'], ['كُلُّ', 'kullu'], ['مَدَّ', 'madda'], ['شَدَّ', 'şadda']]
  },
  tanwin: {
    id: 'tanwin', name: 'Tenvin', sample: 'بٌ',
    desc: 'Harekenin iki tane yazılmasıdır. Sonuna "n" sesi eklenir: "bun, bin, ban".',
    items: SIGN_LETTERS.flatMap(id => {
      const L = LBY[id];
      return [[L.ch + HR.un, L.lat + 'un'], [L.ch + HR.in, L.lat + 'in'], [L.ch + HR.an + 'ا', L.lat + 'an']];
    })
  },
  madd: {
    id: 'madd', name: 'Med (Uzatma)', sample: 'بَا',
    desc: 'Üstünden sonra elif, esreden sonra ye, ötreden sonra vav gelirse ses uzatılır: "bâ, bî, bû".',
    items: SIGN_LETTERS.flatMap(id => {
      const L = LBY[id];
      return [[L.ch + HR.fatha + 'ا', L.lat + 'â'], [L.ch + HR.kasra + 'ي', L.lat + 'î'], [L.ch + HR.damma + 'و', L.lat + 'û']];
    })
  }
};
Object.values(SIGNS).forEach(s => {
  s.items = s.items.map(([ar, lat]) => ({ ar, lat, say: ar, sign: s.id }));
});

/* ---------- Kelimeler ---------- */
const WORDS = [
  // 1. ders – sadece harekeli
  { ar: 'كَتَبَ', parts: ['كَ', 'تَ', 'بَ'], tr: 'yazdı', emoji: '✍️' },
  { ar: 'ذَهَبَ', parts: ['ذَ', 'هَ', 'بَ'], tr: 'gitti', emoji: '🚶' },
  { ar: 'جَلَسَ', parts: ['جَ', 'لَ', 'سَ'], tr: 'oturdu', emoji: '🪑' },
  { ar: 'فَتَحَ', parts: ['فَ', 'تَ', 'حَ'], tr: 'açtı', emoji: '🔓' },
  { ar: 'أَكَلَ', parts: ['أَ', 'كَ', 'لَ'], tr: 'yedi', emoji: '🍽️' },
  { ar: 'شَرِبَ', parts: ['شَ', 'رِ', 'بَ'], tr: 'içti', emoji: '🥤' },
  // 2. ders – cezm ve tenvin
  { ar: 'كَلْبٌ', parts: ['كَلْ', 'بٌ'], tr: 'köpek', emoji: '🐶' },
  { ar: 'شَمْسٌ', parts: ['شَمْ', 'سٌ'], tr: 'güneş', emoji: '☀️' },
  { ar: 'بَيْتٌ', parts: ['بَيْ', 'تٌ'], tr: 'ev', emoji: '🏠' },
  { ar: 'بَحْرٌ', parts: ['بَحْ', 'رٌ'], tr: 'deniz', emoji: '🌊' },
  { ar: 'قَلَمٌ', parts: ['قَ', 'لَ', 'مٌ'], tr: 'kalem', emoji: '✏️' },
  { ar: 'وَلَدٌ', parts: ['وَ', 'لَ', 'دٌ'], tr: 'erkek çocuk', emoji: '👦' },
  // 3. ders – med ve şedde
  { ar: 'كِتَابٌ', parts: ['كِ', 'تَا', 'بٌ'], tr: 'kitap', emoji: '📖' },
  { ar: 'بَابٌ', parts: ['بَا', 'بٌ'], tr: 'kapı', emoji: '🚪' },
  { ar: 'فِيلٌ', parts: ['فِي', 'لٌ'], tr: 'fil', emoji: '🐘' },
  { ar: 'نُورٌ', parts: ['نُو', 'رٌ'], tr: 'ışık', emoji: '💡' },
  { ar: 'تُفَّاحٌ', parts: ['تُفْ', 'فَا', 'حٌ'], tr: 'elma', emoji: '🍎' },
  { ar: 'قِطٌّ', parts: ['قِطْ', 'طٌ'], tr: 'kedi', emoji: '🐱' }
];

/* ---------- Cümleler ---------- */
const SENTENCES = [
  { ar: 'بِسْمِ اللَّهِ', tr: 'Allah’ın adıyla', emoji: '🤲' },
  { ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'Selam üzerinize olsun', emoji: '👋' },
  { ar: 'هٰذَا بَابٌ', tr: 'Bu bir kapı.', emoji: '🚪' },
  { ar: 'هٰذَا قَلَمٌ', tr: 'Bu bir kalem.', emoji: '✏️' },
  { ar: 'هٰذَا كِتَابٌ', tr: 'Bu bir kitap.', emoji: '📖' },
  { ar: 'أَنَا وَلَدٌ', tr: 'Ben bir erkek çocuğum.', emoji: '👦' },
  { ar: 'أَنَا بِنْتٌ', tr: 'Ben bir kız çocuğum.', emoji: '👧' },
  { ar: 'الْقِطُّ صَغِيرٌ', tr: 'Kedi küçük.', emoji: '🐱' },
  { ar: 'الْفِيلُ كَبِيرٌ', tr: 'Fil büyük.', emoji: '🐘' },
  { ar: 'الشَّمْسُ جَمِيلَةٌ', tr: 'Güneş güzel.', emoji: '☀️' },
  { ar: 'أَنَا أُحِبُّ أُمِّي', tr: 'Annemi seviyorum.', emoji: '❤️' },
  { ar: 'هٰذَا بَيْتٌ كَبِيرٌ', tr: 'Bu büyük bir ev.', emoji: '🏠' }
].map(s => ({ ...s, words: s.ar.split(' ') }));

/* ---------- Aşamalar ve dersler ---------- */
const ar = t => `<span class="ar" dir="rtl" lang="ar">${t}</span>`;

const letterGroups = [];
for (let i = 0; i < 28; i += 4) letterGroups.push(LETTERS.slice(i, i + 4));
const formGroups = [];
for (let i = 0; i < 28; i += 7) formGroups.push(LETTERS.slice(i, i + 7));

const STAGES = [
  {
    id: 's1', title: 'Harfleri Tanıyalım', icon: '🔤', color: '#ff7a59',
    desc: '28 harfi dinle, gör, oyna ve yaz!',
    lessons: [
      ...letterGroups.map((g, i) => ({
        id: 's1l' + (i + 1), type: 'letters', letters: g.map(l => l.id), upto: (i + 1) * 4,
        label: ar(g.map(l => l.ch).join(' ')),
        short: g[0].name + '–' + g[g.length - 1].name,
        name: 'Harfler: ' + g.map(l => l.name).join(', ')
      })),
      { id: 's1r', type: 'letterReview', label: '🏆', short: 'Büyük Tekrar', name: 'Büyük Harf Tekrarı' }
    ]
  },
  {
    id: 's2', title: 'Harflerin Şekilleri', icon: '🧩', color: '#00b894',
    desc: 'Harfler kelimenin başında, ortasında ve sonunda nasıl yazılır?',
    lessons: formGroups.map((g, i) => ({
      id: 's2l' + (i + 1), type: 'forms', letters: g.map(l => l.id),
      label: ar(letterForms(g[1]).med),
      short: g[0].name + '–' + g[g.length - 1].name,
      name: 'Şekiller: ' + g[0].name + '–' + g[g.length - 1].name
    }))
  },
  {
    id: 's3', title: 'Harekeler', icon: '🎵', color: '#0984e3',
    desc: 'Üstün, esre ve ötre ile harfleri seslendir.',
    lessons: [
      { id: 's3l1', type: 'hareke', h: 'fatha', label: ar('بَ'), short: 'Üstün', name: 'Üstün (a sesi)' },
      { id: 's3l2', type: 'hareke', h: 'kasra', label: ar('بِ'), short: 'Esre', name: 'Esre (i sesi)' },
      { id: 's3l3', type: 'hareke', h: 'damma', label: ar('بُ'), short: 'Ötre', name: 'Ötre (u sesi)' },
      { id: 's3l4', type: 'harekeMix', range: [0, 14], label: '🎵', short: 'Karışık 1', name: 'Karışık Harekeler 1' },
      { id: 's3l5', type: 'harekeMix', range: [14, 28], label: '🎶', short: 'Karışık 2', name: 'Karışık Harekeler 2' }
    ]
  },
  {
    id: 's4', title: 'Okuma İşaretleri', icon: '✨', color: '#e84393',
    desc: 'Cezm, şedde, tenvin ve uzatma harfleri.',
    lessons: [
      { id: 's4l1', type: 'sign', sign: 'sukun', label: ar('أَبْ'), short: 'Cezm', name: 'Cezm' },
      { id: 's4l2', type: 'sign', sign: 'shadda', label: ar('رَبَّ'), short: 'Şedde', name: 'Şedde' },
      { id: 's4l3', type: 'sign', sign: 'tanwin', label: ar('بٌ'), short: 'Tenvin', name: 'Tenvin' },
      { id: 's4l4', type: 'sign', sign: 'madd', label: ar('بَا'), short: 'Med', name: 'Med (Uzatma)' },
      { id: 's4l5', type: 'signMix', label: '✨', short: 'Tekrar', name: 'İşaretler Tekrarı' }
    ]
  },
  {
    id: 's5', title: 'Kelime Okuyalım', icon: '📚', color: '#f39c12',
    desc: 'Heceleri birleştir, kelimeleri oku!',
    lessons: [
      { id: 's5l1', type: 'words', words: [0, 1, 2, 3, 4, 5], label: '📗', short: 'Kelimeler 1', name: 'İlk Kelimeler' },
      { id: 's5l2', type: 'words', words: [6, 7, 8, 9, 10, 11], label: '📘', short: 'Kelimeler 2', name: 'Cezmli ve Tenvinli Kelimeler' },
      { id: 's5l3', type: 'words', words: [12, 13, 14, 15, 16, 17], label: '📙', short: 'Kelimeler 3', name: 'Uzatmalı ve Şeddeli Kelimeler' }
    ]
  },
  {
    id: 's6', title: 'Cümle Okuyalım', icon: '🌟', color: '#6c5ce7',
    desc: 'Kısa cümleleri oku ve anlamını öğren.',
    lessons: [
      { id: 's6l1', type: 'sentences', items: [0, 1, 2, 3, 4, 5], label: '💬', short: 'Cümleler 1', name: 'İlk Cümleler' },
      { id: 's6l2', type: 'sentences', items: [6, 7, 8, 9, 10, 11], label: '🗨️', short: 'Cümleler 2', name: 'Yeni Cümleler' }
    ]
  }
];

const ALL = [];
STAGES.forEach(st => st.lessons.forEach(l => { l.stage = st; l.idx = ALL.length; ALL.push(l); }));

/* ---------- Ödüller ---------- */
const STICKERS = ['🐱', '🐶', '🐼', '🐨', '🦊', '🐯', '🐸', '🐵', '🦄', '🐙', '🦋', '🐢', '🐬', '🦜', '🐞', '🌈',
  '⭐', '🚀', '🎈', '🍩', '🍓', '🍉', '🌻', '🌸', '⚽', '🎨', '🎵', '🚂', '🏰', '🧸', '🪁', '🦕',
  '🐳', '🌙', '🍭', '🎁', '🏆', '🐧', '🦔', '🐝'];

/* Savaşçı kahramanlar – e: simge, n: ad, t: unvan, r: nadirlik, p: fiyat,
   c: renkler, s: [güç, hız, zekâ] */
const RARITY = {
  common: { name: 'Sıradan', icon: '⚔️' },
  rare: { name: 'Nadir', icon: '💎' },
  epic: { name: 'Epik', icon: '🔥' },
  legend: { name: 'Efsanevi', icon: '👑' }
};
const HEROES = [
  { e: '🤺', n: 'Kılıç Ustası', t: 'Harf Şövalyesi', r: 'common', p: 0, c: ['#4facfe', '#1e3c72'], s: [6, 7, 5] },
  { e: '🥷', n: 'Gölge Ninja', t: 'Sessiz Okuyucu', r: 'common', p: 0, c: ['#434343', '#0f0f1a'], s: [5, 9, 6] },
  { e: '🦸', n: 'Süper Kahraman', t: 'Hece Bekçisi', r: 'common', p: 0, c: ['#ff512f', '#b3122e'], s: [8, 6, 5] },
  { e: '🦸‍♀️', n: 'Süper Kahraman Kız', t: 'Nokta Avcısı', r: 'common', p: 0, c: ['#f953c6', '#7b1fa2'], s: [7, 7, 6] },
  { e: '🧝', n: 'Okçu Elf', t: 'Keskin Göz', r: 'rare', p: 30, c: ['#56ab2f', '#134e1a'], s: [6, 8, 8] },
  { e: '🧝‍♀️', n: 'Elf Prenses', t: 'Orman Koruyucusu', r: 'rare', p: 30, c: ['#43e97b', '#0f6b4b'], s: [6, 8, 9] },
  { e: '🧙', n: 'Büyücü', t: 'Harf Sihirbazı', r: 'rare', p: 45, c: ['#8e2de2', '#2b0a5c'], s: [5, 5, 10] },
  { e: '🤖', n: 'Savaş Robotu', t: 'Çelik Zırh', r: 'rare', p: 45, c: ['#bdc3c7', '#2c3e50'], s: [9, 6, 7] },
  { e: '🦁', n: 'Aslan Yürek', t: 'Ormanın Kralı', r: 'epic', p: 80, c: ['#f7971e', '#a83d00'], s: [10, 7, 7] },
  { e: '🐺', n: 'Kurt Savaşçı', t: 'Ay Işığı Avcısı', r: 'epic', p: 80, c: ['#5c6bc0', '#1a1446'], s: [8, 9, 7] },
  { e: '🦅', n: 'Kartal Gözcü', t: 'Gökyüzü Hâkimi', r: 'epic', p: 100, c: ['#ffd200', '#8a5a00'], s: [7, 10, 8] },
  { e: '🦈', n: 'Okyanus Avcısı', t: 'Derinlerin Efendisi', r: 'epic', p: 100, c: ['#00c6ff', '#003d73'], s: [9, 9, 6] },
  { e: '🐉', n: 'Ejderha Lordu', t: 'Ateş Nefesli', r: 'legend', p: 180, c: ['#ff416c', '#5c0018'], s: [10, 9, 9] },
  { e: '🦖', n: 'Dino Titan', t: 'Dünyayı Sarsan', r: 'legend', p: 180, c: ['#a8e063', '#1f5c10'], s: [10, 8, 8] },
  { e: '🦄', n: 'Gökkuşağı Savaşçısı', t: 'Işığın Koruyucusu', r: 'legend', p: 250, c: ['#ff9a9e', '#7f00ff'], s: [9, 10, 10] }
];
const AVATARS = HEROES;
const heroOf = e => HEROES.find(h => h.e === e) || HEROES[0];


const PRAISE = ['Aferin! 🎉', 'Harika! ⭐', 'Süpersin! 🚀', 'Çok güzel! 🌈', 'Bravo! 👏', 'Muhteşem! 🌟', 'Doğru! ✅'];
const OOPS = ['Tekrar dene! 💪', 'Bir daha bak! 👀', 'Neredeyse! 🙂'];
