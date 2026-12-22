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
  ['waw', 'و', 'Vav', 'وَاو', 'v', false, 'وَرْدَة', 'gül', '🌹', 'Dudaklar yuvarlanır: "v / w".'],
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
  { id: 'fatha', mark: HR.fatha, name: 'Üstün', vowel: 'e', desc: 'Harfin üstüne konan küçük eğik çizgi. Harfe "e" sesi verir; kalın harflerde "a" okunur.' },
  { id: 'kasra', mark: HR.kasra, name: 'Esre', vowel: 'i', desc: 'Harfin altına konan küçük eğik çizgi. Harfe "i" sesi verir; kalın harflerde "ı" okunur.' },
  { id: 'damma', mark: HR.damma, name: 'Ötre', vowel: 'u', desc: 'Harfin üstüne konan küçük "vav" şekli. Harfe "u" sesi verir.' }
];
const HAREKE_BY = Object.fromEntries(HAREKE.map(h => [h.id, h]));

/* Türkiye'deki elif-ba usulü: kalın harflerde üstün "a", esre "ı" okunur. */
const KALIN = new Set(['kha', 'sad', 'dad', 'tta', 'zza', 'ghayn', 'qaf']);
const KALIN_A = new Set([...KALIN, 'hha', 'ayn', 'ra']);
function vowelTr(L, hid) {
  if (hid === 'fatha') return KALIN_A.has(L.id) ? 'a' : 'e';
  if (hid === 'kasra') return KALIN.has(L.id) ? 'ı' : 'i';
  return 'u';
}
function syl(L, h) {
  let base = L.ch;
  if (L.id === 'alif') base = h.id === 'kasra' ? 'إ' : 'أ';
  const ar = base + h.mark;
  return { ar, lat: L.lat + vowelTr(L, h.id), say: ar };
}

/* ---------- Okuma işaretleri ---------- */
const SIGN_LETTERS = ['ba', 'ta', 'dal', 'ra', 'nun', 'kaf', 'lam', 'mim'];
const SIGNS = {
  sukun: {
    id: 'sukun', name: 'Cezm', sample: 'أَبْ',
    desc: 'Harfin üstündeki küçük yuvarlak. Harf harekesiz okunur ve önündeki harfe bağlanır: "eb".',
    items: [['أَبْ', 'eb'], ['أَمْ', 'em'], ['قُلْ', 'qul'], ['مِنْ', 'min'], ['لَمْ', 'lem'], ['هَلْ', 'hel'], ['عَنْ', 'ʿan'], ['قَدْ', 'qad']]
  },
  shadda: {
    id: 'shadda', name: 'Şedde', sample: 'رَبَّ',
    desc: 'Harfin üstündeki küçük "w" gibi işaret. Harf iki kere okunur, üstüne basılır: "rab-bi".',
    items: [['إِنَّ', 'inne'], ['ثُمَّ', 'ŝumme'], ['رَبِّ', 'rabbi'], ['أُمِّ', 'ummi'], ['حَقَّ', 'ḥaqqa'], ['كُلُّ', 'kullu'], ['مَدَّ', 'medde'], ['شَدَّ', 'şedde']]
  },
  tanwin: {
    id: 'tanwin', name: 'Tenvin', sample: 'بٌ',
    desc: 'Harekenin iki tane yazılmasıdır. Sonuna "n" sesi eklenir: "bun, bin, ben".',
    items: SIGN_LETTERS.flatMap(id => {
      const L = LBY[id];
      return [[L.ch + HR.un, L.lat + 'un'], [L.ch + HR.in, L.lat + vowelTr(L, 'kasra') + 'n'], [L.ch + HR.an + 'ا', L.lat + vowelTr(L, 'fatha') + 'n']];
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
    id: 's1', title: 'Harfleri Tanıyalım', icon: '🔤', color: '#ff7a59', badge: 'Harf Ustası',
    desc: '28 harfi dinle, gör, oyna ve yaz!',
    lessons: [
      ...letterGroups.flatMap((g, i) => {
        const les = {
          id: 's1l' + (i + 1), type: 'letters', letters: g.map(l => l.id), upto: (i + 1) * 4,
          label: ar(g.map(l => l.ch).join(' ')),
          short: g[0].name + '–' + g[g.length - 1].name,
          name: 'Harfler: ' + g.map(l => l.name).join(', ')
        };
        // Her iki harf grubundan sonra bir kontrol sınavı
        if (i % 2 === 1 && i < 6) return [les, {
          id: 's1x' + ((i + 1) / 2), type: 'exam', exam: true, upto: (i + 1) * 4, label: '📝',
          short: 'Sınav ' + ((i + 1) / 2), name: `Harf Sınavı ${(i + 1) / 2}: Elif–${LETTERS[i * 4 + 3].name}`
        }];
        return [les];
      }),
      { id: 's1r', type: 'letterReview', exam: true, label: '🏆', short: 'Büyük Sınav', name: 'Büyük Harf Sınavı' }
    ]
  },
  {
    id: 'sk', title: 'Karışık Kardeşler', icon: '👯', color: '#e17055', badge: 'Kardeş Avcısı',
    desc: 'Birbirine benzeyen harfleri noktalarından tanı!',
    lessons: [
      ['ba', 'ta', 'tha', 'nun', 'ya'], ['jim', 'hha', 'kha'], ['dal', 'dhal', 'ra', 'zay'],
      ['sin', 'shin', 'sad', 'dad'], ['tta', 'zza', 'ayn', 'ghayn'], ['fa', 'qaf', 'kaf', 'lam']
    ].map((ids, i) => ({
      id: 'skl' + (i + 1), type: 'family', letters: ids, label: ar(ids.map(id => LBY[id].ch).join(' ')),
      short: ids.map(id => LBY[id].name).join('-'), name: 'Kardeşler: ' + ids.map(id => LBY[id].name).join(', ')
    }))
  },
  {
    id: 's2', title: 'Harflerin Şekilleri', icon: '🧩', color: '#00b894', badge: 'Şekil Uzmanı',
    desc: 'Harfler kelimenin başında, ortasında ve sonunda nasıl yazılır?',
    lessons: formGroups.map((g, i) => ({
      id: 's2l' + (i + 1), type: 'forms', letters: g.map(l => l.id),
      label: ar(letterForms(g[1]).med),
      short: g[0].name + '–' + g[g.length - 1].name,
      name: 'Şekiller: ' + g[0].name + '–' + g[g.length - 1].name
    }))
  },
  {
    id: 's3', title: 'Harekeler', icon: '🎵', color: '#0984e3', badge: 'Hareke Kahramanı',
    desc: 'Üstün, esre ve ötre ile harfleri seslendir.',
    lessons: [
      { id: 's3l1', type: 'hareke', h: 'fatha', label: ar('بَ'), short: 'Üstün', name: 'Üstün (e / a sesi)' },
      { id: 's3l2', type: 'hareke', h: 'kasra', label: ar('بِ'), short: 'Esre', name: 'Esre (i / ı sesi)' },
      { id: 's3l3', type: 'hareke', h: 'damma', label: ar('بُ'), short: 'Ötre', name: 'Ötre (u sesi)' },
      { id: 's3d1', type: 'sylDrill', range: [0, 14], label: ar('بَ بِ بُ'), short: 'Hece Ustası 1', name: 'Hece Ustası 1 (Elif–Şın)' },
      { id: 's3d2', type: 'sylDrill', range: [14, 28], label: ar('قَ قِ قُ'), short: 'Hece Ustası 2', name: 'Hece Ustası 2 (Sad–Ye)' },
      { id: 's3l4', type: 'harekeMix', range: [0, 14], label: '🎵', short: 'Karışık 1', name: 'Karışık Harekeler 1' },
      { id: 's3l5', type: 'harekeMix', range: [14, 28], label: '🎶', short: 'Karışık 2', name: 'Karışık Harekeler 2' }
    ]
  },
  {
    id: 's4', title: 'Okuma İşaretleri', icon: '✨', color: '#e84393', badge: 'İşaret Dedektifi',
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
    id: 's5', title: 'Kelime Okuyalım', icon: '📚', color: '#f39c12', badge: 'Kelime Avcısı',
    desc: 'Heceleri birleştir, kelimeleri oku!',
    lessons: [
      { id: 's5l1', type: 'words', words: [0, 1, 2, 3, 4, 5], label: '📗', short: 'Kelimeler 1', name: 'İlk Kelimeler' },
      { id: 's5l2', type: 'words', words: [6, 7, 8, 9, 10, 11], label: '📘', short: 'Kelimeler 2', name: 'Cezmli ve Tenvinli Kelimeler' },
      { id: 's5l3', type: 'words', words: [12, 13, 14, 15, 16, 17], label: '📙', short: 'Kelimeler 3', name: 'Uzatmalı ve Şeddeli Kelimeler' }
    ]
  },
  {
    id: 's6', title: 'Cümle Okuyalım', icon: '🌟', color: '#6c5ce7', badge: 'Okuma Yıldızı',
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
const STICKER_PAGES = [
  { t: 'Hayvanlar', i: '🐾', s: ['🐱', '🐶', '🐼', '🐨', '🦊', '🐯', '🐸', '🐵', '🐢', '🦔'] },
  { t: 'Deniz', i: '🌊', s: ['🐙', '🐬', '🐳', '🦈', '🐠', '🐡', '🦀', '🐚', '🐧', '🐋'] },
  { t: 'Kuşlar ve Böcekler', i: '🦋', s: ['🦋', '🐞', '🐝', '🦜', '🦉', '🦅', '🐥', '🦚', '🐌', '🐛'] },
  { t: 'Masal Diyarı', i: '🏰', s: ['🦄', '🦕', '🦖', '🐉', '🧚', '🧞', '🏰', '👑', '🪄', '🧜'] },
  { t: 'Uzay', i: '🚀', s: ['🚀', '🌙', '⭐', '🪐', '☄️', '🛸', '👽', '🌍', '🔭', '🌌'] },
  { t: 'Lezzetler', i: '🍓', s: ['🍩', '🍓', '🍉', '🍭', '🍎', '🍌', '🍇', '🍒', '🧁', '🍪'] },
  { t: 'Doğa', i: '🌻', s: ['🌈', '🌻', '🌸', '🌵', '🌳', '🍄', '🌷', '🍁', '❄️', '🌊'] },
  { t: 'Oyun Zamanı', i: '🎈', s: ['⚽', '🎨', '🎵', '🪁', '🧸', '🎈', '🎁', '🏆', '🎲', '🧩'] },
  { t: 'Taşıtlar', i: '🚂', s: ['🚂', '🚗', '🚌', '🚲', '🚁', '⛵', '🚜', '🚒', '🛶', '🏎️'] },
  { t: 'İstanbul', i: '🕌', s: ['🕌', '🌉', '🗼', '⛴️', '🐈', '🍵', '🥯', '🎏', '🧿', '🏛️'] }
];
const STICKERS = STICKER_PAGES.flatMap(p => p.s);
const PAGE_BONUS = 25;

/* Savaşçı kahramanlar – e: simge, n: ad, t: unvan, r: nadirlik, p: fiyat,
   c: renkler, s: [güç, hız, zekâ] */
const RARITY = {
  common: { name: 'Sıradan', icon: '🟢' },
  rare: { name: 'Nadir', icon: '🔷' },
  epic: { name: 'Epik', icon: '🟣' },
  legend: { name: 'Efsanevi', icon: '👑' }
};
const HEROES = [
  { e: '🤺', n: 'Kaan Kılıç', t: 'Harf Şövalyesi', r: 'common', p: 0, c: ['#4facfe', '#1e3c72'], s: [6, 7, 5] },
  { e: '🥷', n: 'Gölge', t: 'Sessiz Okuyucu', r: 'common', p: 0, c: ['#434343', '#0f0f1a'], s: [5, 9, 6] },
  { e: '🦸', n: 'Volt', t: 'Hece Bekçisi', r: 'common', p: 0, c: ['#ff512f', '#b3122e'], s: [8, 6, 5] },
  { e: '🦸‍♀️', n: 'Yıldız Ela', t: 'Nokta Avcısı', r: 'common', p: 0, c: ['#f953c6', '#7b1fa2'], s: [7, 7, 6] },
  { e: '🧝', n: 'Okçu Arda', t: 'Keskin Göz', r: 'rare', p: 30, c: ['#56ab2f', '#134e1a'], s: [6, 8, 8] },
  { e: '🧝‍♀️', n: 'Orman Nil', t: 'Yaprak Koruyucu', r: 'rare', p: 30, c: ['#43e97b', '#0f6b4b'], s: [6, 8, 9] },
  { e: '🧙', n: 'Bilge Zeki', t: 'Harf Sihirbazı', r: 'rare', p: 45, c: ['#8e2de2', '#2b0a5c'], s: [5, 5, 10] },
  { e: '🤖', g: 'robot', n: 'Çelik Bot', t: 'Çekiç Kafa', r: 'rare', p: 45, c: ['#bdc3c7', '#2c3e50'], s: [9, 6, 7] },
  { e: '🦁', n: 'Aslan Ali', t: 'Kalkan Kralı', r: 'epic', p: 80, c: ['#f7971e', '#a83d00'], s: [10, 7, 7] },
  { e: '🐺', n: 'Kurt Bora', t: 'Ay Pençesi', r: 'epic', p: 80, c: ['#5c6bc0', '#1a1446'], s: [8, 9, 7] },
  { e: '🦅', n: 'Kartal Kaya', t: 'Gökyüzü Mızrağı', r: 'epic', p: 100, c: ['#ffd200', '#8a5a00'], s: [7, 10, 8] },
  { e: '🦈', n: 'Dalga Deniz', t: 'Üç Dişli Avcı', r: 'epic', p: 100, c: ['#00c6ff', '#003d73'], s: [9, 9, 6] },
  { e: '🐉', n: 'Ejder Efe', t: 'Ateş Kılıcı', r: 'legend', p: 180, c: ['#ff416c', '#5c0018'], s: [10, 9, 9] },
  { e: '🦖', n: 'Dino Doruk', t: 'Sopa Ustası', r: 'legend', p: 180, c: ['#a8e063', '#1f5c10'], s: [10, 8, 8] },
  { e: '🦄', n: 'Gökkuşağı Ece', t: 'Yıldız Kalkanı', r: 'legend', p: 250, c: ['#ff9a9e', '#7f00ff'], s: [9, 10, 10] },
  { e: 'w-pirate', n: 'Korsan Kerem', t: 'Pala Ustası', r: 'rare', p: 35, c: ['#ff6b6b', '#7a1010'], s: [8, 7, 6] },
  { e: 'w-viking', n: 'Viking Vural', t: 'Balta Fırtınası', r: 'epic', p: 85, c: ['#94d82d', '#2b5d0e'], s: [10, 6, 7] },
  { e: 'w-samurai', n: 'Samuray Sena', t: 'Sessiz Kılıç', r: 'epic', p: 95, c: ['#748ffc', '#1c2a6b'], s: [8, 10, 8] },
  { e: 'w-astro', n: 'Uzay Umut', t: 'Yıldız Gezgini', r: 'legend', p: 200, c: ['#91a7ff', '#0b1446'], s: [8, 9, 10] },
  // Element Ninjaları
  { e: 'nj-fire', g: 'ninja', n: 'Kor', t: 'Ateş Ninjası', r: 'common', p: 0, c: ['#ff922b', '#a61e1e'], s: [8, 8, 6] },
  { e: 'nj-ice', g: 'ninja', n: 'Ayaz', t: 'Buz Ninjası', r: 'rare', p: 45, c: ['#a5d8ff', '#1971c2'], s: [6, 8, 9] },
  { e: 'nj-bolt', g: 'ninja', n: 'Yıldırım', t: 'Şimşek Ninjası', r: 'rare', p: 45, c: ['#b197fc', '#4c1d95'], s: [7, 10, 7] },
  { e: 'nj-earth', g: 'ninja', n: 'Kaya', t: 'Toprak Ninjası', r: 'epic', p: 90, c: ['#d4a373', '#5c3310'], s: [10, 6, 7] },
  { e: 'nj-water', g: 'ninja', n: 'Derya', t: 'Su Ninjası', r: 'epic', p: 90, c: ['#66d9e8', '#0b3d91'], s: [7, 9, 9] },
  { e: 'nj-light', g: 'ninja', n: 'Nur', t: 'Işık Ninjası', r: 'rare', p: 50, c: ['#ffe066', '#b35c00'], s: [7, 8, 9] },
  { e: 'nj-shadow', g: 'ninja', n: 'Gece', t: 'Gölge Ninjası', r: 'epic', p: 95, c: ['#9775fa', '#1a1033'], s: [8, 10, 8] },
  { e: 'nj-wind', g: 'ninja', n: 'Poyraz', t: 'Rüzgâr Ustası', r: 'legend', p: 200, c: ['#c0eb75', '#2b8a3e'], s: [9, 10, 10] },
  // Kanatlı Savaşçılar
  { e: 'bd-pigeon', g: 'bird', n: 'Güvercin Galip', t: 'Meydan Muhafızı', r: 'common', p: 0, c: ['#ced4da', '#495057'], s: [6, 7, 6] },
  { e: 'bd-sparrow', g: 'bird', n: 'Serçe Sinan', t: 'Minik Kılıç', r: 'common', p: 0, c: ['#e9a46a', '#7a3b12'], s: [5, 9, 6] },
  { e: 'bd-parrot', g: 'bird', n: 'Papağan Paşa', t: 'Pala Kanat', r: 'rare', p: 40, c: ['#69db7c', '#1b5e20'], s: [7, 8, 8] },
  { e: 'bd-hen', g: 'bird', n: 'Tavuk Tülin', t: 'Topuz Kraliçesi', r: 'rare', p: 40, c: ['#fff3bf', '#e67700'], s: [9, 5, 7] },
  { e: 'bd-owl', g: 'bird', n: 'Baykuş Bilge', t: 'Gece Büyücüsü', r: 'epic', p: 90, c: ['#b197fc', '#3b1d8f'], s: [6, 6, 10] },
  { e: 'bd-flamingo', g: 'bird', n: 'Flamingo Feride', t: 'Pembe Eskrimci', r: 'epic', p: 90, c: ['#fcc2d7', '#a61e4d'], s: [7, 9, 8] },
  { e: 'bd-gull', g: 'bird', n: 'Martı Kaptan', t: 'Boğaz Bekçisi', r: 'epic', p: 100, c: ['#e7f5ff', '#1864ab'], s: [8, 9, 7] },
  { e: 'bd-penguin', g: 'bird', n: 'Penguen Polat', t: 'Buz Baltacısı', r: 'rare', p: 40, c: ['#a5d8ff', '#1c2a4a'], s: [8, 6, 7] },
  { e: 'bd-toucan', g: 'bird', n: 'Tukan Tayfun', t: 'Orman Mızrağı', r: 'epic', p: 90, c: ['#ffd43b', '#e8590c'], s: [7, 9, 8] },
  { e: 'bd-rooster', g: 'bird', n: 'Horoz Han', t: 'Şafak Komutanı', r: 'legend', p: 200, c: ['#ffd43b', '#c92a2a'], s: [10, 8, 9] },
  // Robot Savaşçılar
  { e: 'rb-vida', g: 'robot', n: 'Vida', t: 'Tamirci Robot', r: 'common', p: 0, c: ['#dee2e6', '#495057'], s: [7, 6, 7] },
  { e: 'rb-pilot', g: 'robot', n: 'Pilot Pelin', t: 'Robot Sürücüsü', r: 'common', p: 0, c: ['#63e6be', '#087f5b'], s: [7, 7, 8] },
  { e: 'rb-drill', g: 'robot', n: 'Matkap', t: 'Tünel Kazıcı', r: 'rare', p: 45, c: ['#ffe066', '#e67700'], s: [9, 5, 6] },
  { e: 'rb-laser', g: 'robot', n: 'Lazer Leyla', t: 'Işın Atıcı', r: 'rare', p: 50, c: ['#faa2c1', '#a61e4d'], s: [6, 9, 8] },
  { e: 'rb-magnet', g: 'robot', n: 'Mıknatıs Mert', t: 'Çekim Ustası', r: 'epic', p: 90, c: ['#91a7ff', '#364fc7'], s: [8, 7, 9] },
  { e: 'rb-tank', g: 'robot', n: 'Tank Tolga', t: 'Paletli Dev', r: 'epic', p: 100, c: ['#a9e34b', '#2b5d0e'], s: [10, 5, 8] },
  { e: 'rb-mech', g: 'robot', n: 'Kaptan Mekanik', t: 'Testere Pilotu', r: 'epic', p: 110, c: ['#74c0fc', '#0b3d91'], s: [9, 8, 8] },
  { e: 'rb-titan', g: 'robot', n: 'Titan', t: 'Altın Dev', r: 'legend', p: 240, c: ['#ffd43b', '#b35c00'], s: [10, 9, 10] },
  // Arena Kahramanları (svg/orijinal_arena_karakterleri.svg); roller: tank, hasar verici, suikastçı, destek
  { e: 'ar-spiko', g: 'arena', n: 'Spiko', t: 'Destek', r: 'common', p: 0, c: ['#94d82d', '#267c2b'], s: [6, 6, 9] },
  { e: 'ar-fixie', g: 'arena', n: 'Fixie', t: 'Destek', r: 'rare', p: 40, c: ['#ffc078', '#174d9f'], s: [6, 7, 9] },
  { e: 'ar-rico', g: 'arena', n: 'Rico', t: 'Hasar Verici', r: 'rare', p: 45, c: ['#66d9e8', '#087f91'], s: [8, 8, 6] },
  { e: 'ar-meowi', g: 'arena', n: 'Meowi', t: 'Destek', r: 'rare', p: 50, c: ['#ffe066', '#267c2b'], s: [6, 8, 9] },
  { e: 'ar-boltex', g: 'arena', n: 'Boltex', t: 'Tank', r: 'epic', p: 90, c: ['#a5d8ff', '#174d9f'], s: [10, 5, 7] },
  { e: 'ar-zephyra', g: 'arena', n: 'Zephyra', t: 'Hasar Verici', r: 'epic', p: 95, c: ['#faa2c1', '#9d1b87'], s: [9, 8, 7] },
  { e: 'ar-turbo', g: 'arena', n: 'Turbo', t: 'Tank', r: 'epic', p: 100, c: ['#74c0fc', '#1c3f99'], s: [10, 6, 7] },
  { e: 'ar-korvex', g: 'arena', n: 'Korvex', t: 'Suikastçı', r: 'epic', p: 110, c: ['#91a7ff', '#17213c'], s: [8, 10, 7] },
  // svg/gemini-svg.svg (Seri 3: Element ve Siber)
  { e: 'ar-cyber', g: 'arena', n: 'Cyber', t: 'Keskin Nişancı', r: 'rare', p: 55, c: ['#4ade80', '#14532d'], s: [8, 7, 9] },
  { e: 'ar-frost', g: 'arena', n: 'Frost', t: 'Kontrol / Buz', r: 'epic', p: 95, c: ['#7dd3fc', '#0369a1'], s: [7, 8, 9] },
  { e: 'ar-echo', g: 'arena', n: 'Echo', t: 'Destek / Kalkan', r: 'epic', p: 100, c: ['#c084fc', '#4c1d95'], s: [6, 8, 10] },
  { e: 'ar-magma', g: 'arena', n: 'Magma', t: 'Ağır Siklet / Tank', r: 'legend', p: 220, c: ['#ff922b', '#7f1d1d'], s: [10, 6, 8] },
  // svg/brawl (parçalı, canlandırılabilir çizimler)
  { e: 'ar-flora', g: 'arena', n: 'Flora', t: 'Destek / Şifacı', r: 'rare', p: 45, c: ['#8ce99a', '#2b8a3e'], s: [5, 7, 10] },
  { e: 'ar-sparkie', g: 'arena', n: 'Sparkie', t: 'Hasarcı / Elektrik', r: 'rare', p: 45, c: ['#fff176', '#0e7490'], s: [8, 8, 7] },
  { e: 'ar-beats', g: 'arena', n: 'Beats', t: 'Destek / DJ', r: 'rare', p: 50, c: ['#ff8cc6', '#3b1d6e'], s: [6, 8, 9] },
  { e: 'ar-sable', g: 'arena', n: 'Sable', t: 'Keskin Nişancı', r: 'epic', p: 90, c: ['#fdba74', '#9a3412'], s: [8, 7, 9] },
  { e: 'ar-rocco', g: 'arena', n: 'Rocco', t: 'Suikastçı / Kanca', r: 'epic', p: 95, c: ['#94a3b8', '#1e293b'], s: [8, 10, 7] },
  { e: 'ar-bramble', g: 'arena', n: 'Bramble', t: 'Tank / Ağır Siklet', r: 'epic', p: 100, c: ['#7fb2ff', '#5b3a1e'], s: [10, 5, 7] },
  { e: 'ar-zefir', g: 'arena', n: 'Zefir', t: 'Rüzgâr / Çevik', r: 'epic', p: 105, c: ['#7dd3fc', '#4338ca'], s: [7, 10, 8] },
  { e: 'ar-kaboom', g: 'arena', n: 'Kaboom', t: 'Tank / Yıkım', r: 'legend', p: 210, c: ['#ffc078', '#c2410c'], s: [10, 6, 8] },
  { e: 'ar-vex', g: 'arena', n: 'Vex', t: 'Suikastçı / Gölge', r: 'legend', p: 230, c: ['#b197fc', '#2e1065'], s: [9, 10, 9] },
  { e: 'ar-nox', g: 'arena', n: 'Nox', t: 'Hasar Verici', r: 'legend', p: 210, c: ['#d0bfff', '#54249c'], s: [10, 8, 9] },
  { e: 'ar-vexa', g: 'arena', n: 'Vexa', t: 'Suikastçı', r: 'legend', p: 230, c: ['#b197fc', '#2b1a5c'], s: [9, 10, 9] }
];
const HERO_GROUPS = [
  { id: 'war', name: 'Savaşçılar', icon: '⚔️' },
  { id: 'ninja', name: 'Element Ninjaları', icon: '🥷' },
  { id: 'bird', name: 'Kanatlı Savaşçılar', icon: '🪶' },
  { id: 'robot', name: 'Robot Savaşçılar', icon: '🤖' },
  { id: 'arena', name: 'Arena Kahramanları', icon: '🏟️' }
];
HEROES.forEach(h => { h.g = h.g || 'war'; });
const AVATARS = HEROES;
const heroOf = e => (e === 'custom' && typeof customHero === 'function' ? customHero() : null) || HEROES.find(h => h.e === e) || HEROES[0];


const PRAISE = ['Aferin! 🎉', 'Harika! ⭐', 'Süpersin! 🚀', 'Çok güzel! 🌈', 'Bravo! 👏', 'Muhteşem! 🌟', 'Doğru! ✅'];
const OOPS = ['Tekrar dene! 💪', 'Bir daha bak! 👀', 'Neredeyse! 🙂'];
