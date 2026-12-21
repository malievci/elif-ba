// Uygulamanın seslendirdiği tüm metinleri toplar → tools/speech-texts.json
// Kullanım: node tools/speech-texts.js
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { toast() {}, window: {}, console, Math, Set, Object, Array, JSON, String, setTimeout };
vm.createContext(ctx);
const src = ['data.js', 'memo.js', 'games.js'].map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n') +
  '\n;Object.assign(this,{ALL,Lessons,LETTERS,HAREKE,SIGNS,WORDS,SENTENCES,MEMO,syl,dotText,LBY});';
vm.runInContext(src, ctx);
const { ALL, Lessons, LETTERS, HAREKE, SIGNS, WORDS, SENTENCES, MEMO, syl, dotText } = ctx;

const ar = new Set(), tr = new Set(), names = {};
// Harf adları: Türkiye'deki okunuşla (Türkçe ses) – anahtar Arapça yazım olarak kalır
LETTERS.forEach(L => { names[L.arName] = L.name; });
LETTERS.forEach(L => { ar.add(L.word); HAREKE.forEach(h => ar.add(syl(L, h).say)); });
Object.values(SIGNS).forEach(s => { ar.add(s.sample); s.items.forEach(i => ar.add(i.say)); });
WORDS.forEach(w => { ar.add(w.ar); w.parts.forEach(p => ar.add(p)); tr.add(w.tr); });
SENTENCES.forEach(s => { ar.add(s.ar); s.words.forEach(p => ar.add(p)); tr.add(s.tr); });
ar.add('أَ بَ تَ');

// Türkçe yönergeler
for (let i = 0; i < 60; i++) for (const l of ALL) {
  const p = Lessons.build(l);
  p.ex.forEach(e => { if (e.prompt && !/</.test(e.prompt)) tr.add(e.prompt); });
}
LETTERS.forEach(L => {
  tr.add(`${L.name} harfinin şekilleri.`);
  tr.add(`${L.name} harfini parmağınla yaz!`);
  tr.add(`Kardeşler karıştı! Hangisi ${L.name}?`);
  tr.add(MEMO[L.id].look); tr.add(MEMO[L.id].rhyme); tr.add(dotText(L));
});
HAREKE.forEach(h => tr.add(`Bu işaretin adı ${h.name}. Harfe ${h.vowel} sesi verir.`));
Object.values(SIGNS).forEach(s => tr.add(`Bu işaretin adı ${s.name}.`));
[
  'Dokun ve dinle!', 'Aynısını taşıyan balonları patlat!', 'Önce harfi parmağınla yaz!', 'Harika oynadın!',
  'Tebrikler! Çok güzel çalıştın.', 'Sesli yönerge açık.', 'Ejderhayı uçur! Söylediğim harfin halkasından geç!',
  'Tebrikler! Bütün harfleri buldun!', 'Kalplerin bitti. Dikkatlice dinleyip baştan deneyelim.',
  'Kartları çevir, eşlerini bul!', 'Harfi resmiyle eşleştir!', 'Dinle! Hangi harf?',
  'Nişan al! Söylediğim harfi vur!', 'Tebrikler! Keskin nişancısın!', 'Mermin bitti. Dikkatlice dinleyip tekrar dene.',
  'Düello başlıyor! Rakibinden önce doğru halkadan geç!', 'Dikkat! Çarptın!'
].forEach(t => tr.add(t));

const out = { names, ar: [...ar].filter(Boolean).sort(), tr: [...tr].filter(Boolean).sort() };
fs.writeFileSync(path.join(__dirname, 'speech-texts.json'), JSON.stringify(out, null, 1));
console.log('harf adı', Object.keys(names).length, 'arapça', out.ar.length, 'türkçe', out.tr.length);
