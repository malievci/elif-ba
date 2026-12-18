'use strict';
/* =========================================================
   Elif – Hafıza teknikleri
   1) Şekil benzetmesi (harf = tanıdık bir nesne)
   2) Yazılış animasyonu (sağdan sola)
   3) Nokta vurgusu (noktalar renkli yanıp söner, sayılır)
   4) Kardeş harfler (aynı gövde, farklı nokta)
   5) Tekerleme (ritimli, sesli tekrar)
   ========================================================= */

/* emo: benzetme resmi, rot: resmin dönüşü, look: benzetme cümlesi,
   dots: nokta sayısı, pos: noktaların yeri, rhyme: tekerleme */
const MEMO = {
  alif:  { emo: '✏️', rot: -45, look: 'Elif dimdik duran bir kalem gibidir.', dots: 0, rhyme: 'Elif dimdik durur, hiç eğilmez; noktası yok, kimseye benzemez!' },
  ba:    { emo: '🛶', look: 'Be gülümseyen bir kayıktır. Altındaki nokta: suya düşen bir top!', dots: 1, pos: 'alt', rhyme: 'Be bir kayık, noktası altta; top düştü suya, şıpırt aşağıda!' },
  ta:    { emo: '👀', look: 'Te de bir kayık! Üstündeki iki nokta: yukarı bakan iki göz.', dots: 2, pos: 'üst', rhyme: 'Te’nin iki gözü yukarı bakar, tepede iki nokta parlar!' },
  tha:   { emo: '⭐', look: 'Se de bir kayık! Üstünde üç minik yıldız var.', dots: 3, pos: 'üst', rhyme: 'Se’nin üstünde üç yıldız, say bakalım: bir, iki, üç!' },
  jim:   { emo: '🍬', look: 'Cim ağzını açmış; karnındaki nokta: yuttuğu şeker!', dots: 1, pos: 'iç', rhyme: 'Cim ağzını açtı, şekeri yuttu; nokta karnında kaldı!' },
  hha:   { emo: '😮', look: 'Ha da açık bir ağız, ama içi bomboş!', dots: 0, rhyme: 'Ha ağzını açtı ama boş kaldı; hiç noktası yok, şaşkın kaldı!' },
  kha:   { emo: '🎩', look: 'Hı da açık bir ağız; tepedeki nokta: başındaki şapka!', dots: 1, pos: 'üst', rhyme: 'Hı şapkasını taktı başına; noktası en tepede!' },
  dal:   { emo: '🌿', look: 'Dal, eğilip selam veren bir ağaç dalı gibidir.', dots: 0, rhyme: 'Dal eğildi, selam verdi; noktası yok, sade kaldı!' },
  dhal:  { emo: '🐦', look: 'Zel de eğik bir dal; üstündeki nokta: dala konan kuş!', dots: 1, pos: 'üst', rhyme: 'Zel’in dalına bir kuş kondu, işte bir nokta oldu!' },
  ra:    { emo: '🎢', look: 'Ra bir kaydırak gibi aşağı kayar.', dots: 0, rhyme: 'Ra kaydıraktan kaydı: viiin, aşağıya!' },
  zay:   { emo: '⚽', look: 'Ze de bir kaydırak; tepesindeki nokta: kaymaya hazır bir top!', dots: 1, pos: 'üst', rhyme: 'Ze’nin topu tepede; kaydı kaydı, gitti gitti!' },
  sin:   { emo: '🦷', look: 'Sin’in üç küçük dişi var, testere gibi.', dots: 0, rhyme: 'Sin’in üç dişi var; ısır ısır: sss!' },
  shin:  { emo: '👑', look: 'Şın da üç dişli; üstündeki üç nokta: bir taç!', dots: 3, pos: 'üst', rhyme: 'Şın taç takmış, üç nokta tepede: şşş, kral uyuyor!' },
  sad:   { emo: '🥚', look: 'Sad yan yatmış bir yumurta ve kuyruğu gibidir.', dots: 0, rhyme: 'Sad’ın yumurtası yatıyor, kuyruğu sallanıyor!' },
  dad:   { emo: '🐣', look: 'Dad da aynı yumurta; üstündeki nokta: yumurtadan çıkan civciv!', dots: 1, pos: 'üst', rhyme: 'Dad’ın yumurtası çatladı, civciv tepeden baktı!' },
  tta:   { emo: '🚩', look: 'Tı yatan bir yumurta ve dimdik bir bayrak direğidir.', dots: 0, rhyme: 'Tı bayrağını dikti, dimdik durdu!' },
  zza:   { emo: '🏁', look: 'Zı de bayraklı yumurta; yanındaki nokta: rüzgârda uçan bir yaprak!', dots: 1, pos: 'üst', rhyme: 'Zı’nin bayrağı dik, yanında bir nokta: işte Zı!' },
  ayn:   { emo: '👁️', look: 'Ayn Arapçada “göz” demektir; açık bir göz gibidir.', dots: 0, rhyme: 'Ayn gözünü açtı, etrafa baktı!' },
  ghayn: { emo: '🤨', look: 'Ğayn da aynı göz; üstündeki nokta: kalkmış bir kaş!', dots: 1, pos: 'üst', rhyme: 'Ğayn kaşını kaldırdı, gargara yaptı: ğğğ!' },
  fa:    { emo: '🍒', look: 'Fe’nin yuvarlak bir başı var; üstündeki nokta: tepesindeki kiraz!', dots: 1, pos: 'üst', rhyme: 'Fe’nin tepesinde bir kiraz; üfle üfle: fff!' },
  qaf:   { emo: '🐸', look: 'Kaf’ın iki noktası iki göz, derin kuyruğu bir çanak: tıpkı bir kurbağa!', dots: 2, pos: 'üst', rhyme: 'Kaf’ın iki gözü var, kuyruğu derin; vırak vırak, işte Kaf!' },
  kaf:   { emo: '🐍', look: 'Kef bir köşe gibidir; içinde minik bir yılan saklanır.', dots: 0, rhyme: 'Kef köşede oturur, içinde minik yılan durur!' },
  lam:   { emo: '☂️', rot: 180, look: 'Lam, ucu kıvrık bir şemsiye sapı gibidir.', dots: 0, rhyme: 'Lam’ın sapı uzun, ucu kıvrık; yağmur yağsa da hiç korkmaz!' },
  mim:   { emo: '🎈', look: 'Mim, ipi aşağı sarkan küçük bir balon gibidir.', dots: 0, rhyme: 'Mim’in balonu uçar, ipi aşağı sarkar: mmm!' },
  nun:   { emo: '🥣', look: 'Nun bir kâsedir; üstündeki nokta: kâseye düşen bezelye!', dots: 1, pos: 'üst', rhyme: 'Nun’un kâsesine bezelye düştü: nnn!' },
  waw:   { emo: '🐌', look: 'Vav, kıvrılmış küçük bir salyangoz gibidir.', dots: 0, rhyme: 'Vav salyangoz gibi kıvrıldı, yavaş yavaş yürüdü!' },
  ha:    { emo: '🍩', look: 'He yuvarlak bir halka gibidir, ortası delik.', dots: 0, rhyme: 'He bir halka, içi delik; tıpkı bir simit!' },
  ya:    { emo: '🦆', look: 'Ye yüzen bir ördek gibi kıvrılır; alttaki iki nokta: iki ayak!', dots: 2, pos: 'alt', rhyme: 'Ye’nin iki ayağı altta; yürü yürü: ye ye ye!' }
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
    const m = MEMO[L.id], fam = familyOf(L.id);
    return `<div class="memo" data-memo="${L.id}">
      <div class="m-stage">
        <div class="m-emo" style="--rot:${m.rot || 0}deg">${m.emo}</div>
        <div class="m-glyph">${layeredGlyph(L)}</div>
        <div class="m-pen">✍️</div>
        <div class="m-count"></div>
        <button class="m-replay" aria-label="Tekrar izle">🔁</button>
      </div>
      <div class="m-cap">${m.look}</div>
      ${fam ? `<div class="m-fam"><small>Kardeş harfler: gövdeleri aynı, noktaları farklı!</small>
        <div class="fam-row" dir="rtl">${fam.map(id => `<button class="fam ${id === L.id ? 'me' : ''}" data-say="${LBY[id].arName}">${layeredGlyph(LBY[id], 'sm')}<b>${LBY[id].name}</b></button>`).join('')}</div></div>` : ''}
      <div class="m-rhyme">🎵 ${m.rhyme}</div>
    </div>`;
  },

  async play(root, L) {
    const tok = ++this.token;
    const alive = () => tok === this.token && root.isConnected;
    const m = MEMO[L.id];
    const st = root.querySelector('.m-stage'), cap = root.querySelector('.m-cap'), cnt = root.querySelector('.m-count');
    if (!st) return;
    st.className = 'm-stage'; cnt.innerHTML = ''; cap.textContent = m.look;
    root.querySelector('.memo').classList.remove('s4');
    void st.offsetWidth;

    // 1) Şekil benzetmesi
    st.classList.add('s1');
    await Promise.all([Voice.instruct(m.look), wait(2300)]);
    if (!alive()) return;

    // 2) Sağdan sola yazılış
    st.classList.add('s2');
    cap.textContent = 'Sağdan sola yazalım ✍️';
    await wait(1900);
    if (!alive()) return;

    // 3) Noktalar
    st.classList.add('s3');
    cap.textContent = m.dots ? `${m.dots} nokta ${POS_TEXT[m.pos]}!` : 'Hiç noktası yok!';
    for (let i = 0; i < m.dots; i++) {
      await wait(420);
      if (!alive()) return;
      cnt.insertAdjacentHTML('beforeend', `<i>${i + 1}</i>`);
      Sound.play('pop');
    }
    await Promise.all([Voice.tr(dotText(L)), wait(900)]);
    if (!alive()) return;

    // 4) Ad, kardeşler ve tekerleme
    root.querySelector('.memo').classList.add('s4');
    st.classList.add('s4');
    cap.innerHTML = `Bu harfin adı <b>${L.name}</b>`;
    await Voice.ar(L.arName);
    if (!alive()) return;
    await wait(300);
    if (!alive()) return;
    await Voice.tr(m.rhyme);
  },

  mount(root, L) {
    const r = root.querySelector('.m-replay');
    if (r) r.onclick = () => { Sound.play('tap'); this.play(root, L); };
    setTimeout(() => { if (root.isConnected) this.play(root, L); }, 300);
  },

  stop() { this.token++; }
};
