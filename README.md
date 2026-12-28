# 🦉 Elif – Çocuklar için Arapça Okuma

Elif, çocuklara Arapça alfabeyi ve okumayı **oyunlarla, aşama aşama** öğreten bir web uygulamasıdır.
Telefon, tablet ve bilgisayar tarayıcısında çalışır; ana ekrana eklenip uygulama gibi kullanılabilir ve
bir kez açıldıktan sonra çevrimdışı da çalışır. Kurulum, sunucu ya da veritabanı gerektirmez.

## Öğrenme yolu

| Aşama | İçerik | Dersler |
|---|---|---|
| 1. Harfleri Tanıyalım 🔤 | 28 harf, 4'erli gruplar, örnek kelime ve resim | 7 ders + 3 ara sınav + Büyük Harf Sınavı |
| Karışık Kardeşler 👯 | Birbirine benzeyen harfler (ب ت ث ن ي, ج ح خ, د ذ ر ز…) | 6 ders |
| 2. Harflerin Şekilleri 🧩 | Tek / başta / ortada / sonda yazılış, bağlanmayan harfler | 4 ders |
| 3. Harekeler 🎵 | Üstün, esre, ötre; karışık hece okuma | 5 ders + 2 hece tekrarı |
| 4. Okuma İşaretleri ✨ | Cezm, şedde, tenvin, med (uzatma) | 5 ders |
| 5. Kelime Okuyalım 📚 | Heceleri birleştirerek kelime okuma | 3 ders |
| 6. Cümle Okuyalım 🌟 | Kısa cümleler ve anlamları | 2 ders |

Her ders önce **tanıtım kartlarıyla** (dokun-dinle) başlar, ardından oyunlara geçer.

### Ustalık sistemi – harfi öğrenmeden geçilmez
- Her harfin bir **ustalık puanı** (0–100) vardır. İlk denemede doğru cevap **+12**, yanlış cevap **−20** puan.
  Tekrar günü 2 günden fazla geçen harfin puanı her gün biraz düşer (unutma eğrisi).
- **Aralıklı tekrar:** harf 80 puana ulaştığı gün 1. basamağa çıkar; **ertesi gün** yine bilinirse "öğrenildi" sayılır.
  Sonraki tekrarlar giderek seyrekleşir: **1 → 3 → 7 → 14 → 30 gün**. Hata yapılırsa takvim başa döner (ertesi gün yeniden sorulur);
  puan 40'ın altına düşerse harf yeniden öğrenilmelidir.
- Yeni harf dersi, önceki derslerin bütün harfleri öğrenilmeden **açılmaz**. Harekeler, kelimeler ve sonraki aşamalar için
  **28 harfin hepsi** öğrenilmiş olmalıdır. **Günü gelen tekrarlar yapılmadan yeni ders açılmaz.**
  Kilitli derse dokununca nedeni gösterilir ve **🔁 Tekrar et** ile o harflere özel tekrar dersi başlar.
  Ana sayfadaki ana düğme sırayla şunu önerir: seviye yoklaması → veli ödevi → bugünün tekrarı → yeniden öğrenilecek harf dersi → yeni ders.
- **🧭 Seviye yoklaması:** eski sürümde dersleri bitirmiş ama harfleri gerçekten öğrenmemiş kullanıcılar için bir kez yapılır.
  Çalışılmış her harf iki yolla sorulur (sesini duyup harfi bulma, benzer harfler şık olarak; harfi görüp adını bulma).
  Can kaybı yoktur, yarıda bırakılırsa kaldığı yerden sürer. İkisini de bilen harf öğrenilmiş sayılır ve ertesi gün yeniden sorulur;
  bilinmeyen harfler çalışılacak olarak işaretlenir. Açık dersler bu sonuca göre yeniden belirlenir; **yıldızlar ve ödüller silinmez.**
- **Canlar:** her derste 3 (sınavlarda 2) can vardır. Yanlış cevap can götürür, doğru cevap gösterilir ve soru sona yeniden eklenir.
  Canlar biterse ders başarısız olur, **hiç ödül verilmez**.
- **Rastgele seçim kazandırmaz:** seçenekler soru sesi bitmeden açılmaz; altın yalnızca **ilk denemede** doğru cevaba verilir.
  Yıldızlar hatasızlığa göre verilir (0 hata = 3 yıldız, 1 hata = 2 yıldız).
- Oyun Parkı oyunları ve ejderha oyunu yalnızca **öğrenilmiş harfleri** kullanır.

### 📊 Veli raporu
Ayarlar → Ebeveyn Alanı → **Gelişim raporu** (ebeveyn doğrulamasıyla açılır):
- Özet: sağlam, öğreniliyor, tekrar günü gelmiş ve başlanmamış harf sayıları ile o güne özel öneriler
- Son 7 gün: günlük soru sayısı, çalışılan gün sayısı, ilk denemede doğru oranı, seri
- En çok karıştırılan harf çiftleri (ب–ت, ص–ض gibi; yanlış seçimlerden kaydedilir)
- Harf harf durum: ustalık yüzdesi, tekrar basamağı ve bir sonraki tekrar günü
- Seviye yoklamasının sonucu ve yeniden yaptırma düğmesi
- **🎒 Tekrar çalıştır:** anlaşılmadığı düşünülen harfleri ve konuları çocuğa ödev olarak verme (aşağıda)

#### 🎒 Tekrar çalıştır (veli ödevi)
Veli, çocuğun çalıştığı harfleri ve bitirdiği konuları işaretleyip onaylar; çalışılmamış harf seçilemez,
**Zayıf harfleri seç** 80 puanın altındakileri işaretler.
- Seçilen harflerin ustalık puanı 20 olur. **Yıldız, altın, çıkartma ve rozetler silinmez.**
- Ana sayfada ödev kartı çıkar, ana düğme ödevi başlatır. Önce harfler gelir (en çok 4 harflik dersler: tanıtım kartları + alıştırma), sonra konular.
- Ödev bitene kadar **yıldızı olmayan dersler kilitlenir**; bitirilmiş dersler oynanabilir.
  Ödev verildiği anda açık olan dersler kaydedilir; ödev bitince ya da iptal edilince yine açık olur. "Tüm dersleri aç" açıksa kilit yoktur, kart yine görünür.
- Harf 80 puana ulaşınca (derste, Oyun Parkı'nda ya da yoklamada), konu en fazla 1 hatayla bitirilince ödevden çıkar; puan sonradan düşse de geri eklenmez.
  Yarım kalmış yoklama varsa ödevdeki harfler yoklamada baştan sorulur.
  Biten harfler ertesi gün normal tekrar takvimiyle yeniden sorulur.
- Etkin ödev raporda görünür: yeni seçim ödeve eklenir, **Ödevi iptal et** ödev kilidini kaldırır ama düşen ustalık puanını geri getirmez.

### Kazanımlar korunur
İlerleme her açılışta yedeklenir (`elif-progress-prev`). Yeni sürümler eski kayıtları otomatik olarak yeni biçime taşır:
açılmış dersler açık kalır, yıldızlar, altınlar, kahramanlar ve çıkartmalar korunur. Kayıt bozulursa yedekten geri yüklenir.
*Ayarlar › Yedek kodu* ile ilerleme bir kod olarak kopyalanıp başka bir cihaza taşınabilir.

### Harf tanıtımı
Her yeni harf büyük yazılışı ve adıyla tanıtılır; kart açılınca harfin adı seslendirilir, harfe ya da 🔊 Dinle'ye
dokununca tekrar okunur. Derslerde **Noktaları say**, **Kardeşler karıştı! Hangisi?** ve önceki derslerin harflerini
yeniden soran **🔁 Hatırla!** soruları (aralıklı tekrar) vardır. Alfabe sayfasında her harfin adı, şekilleri,
harekeli okunuşları ve örnek kelimesi bulunur; Oyun Parkı'nda **Nokta Dedektifi** oyunu vardır.

### Oyun türleri
- 👂 **Dinle ve Bul** – duyduğun harfi / heceyi / kelimeyi seç
- 🖼️ **Resmi Bul** – harfle başlayan resmi ya da kelimenin resmini bul
- 🃏 **Eşleştir / Hafıza Kartları** – harf ↔ resim, hece ↔ okunuş
- 🎈 **Balon Patlat** – doğru harfi taşıyan balonları patlat
- 🎯 **Keskin Nişancı** – söylenen harfin hedefini dürbünle vur. Hareketli raylarda, birbirine benzeyen harflerden
  oluşan hedefler. 14 mermi, 3 can: yanlış harf can ve ustalık puanı götürür, boşa atış mermi götürür;
  altın yalnızca ilk atışta doğru vuruşa verilir (+1 mermi). Fare, dokunmatik (dürbünü kaydır + ATEŞ) ya da klavye ile oynanır.
- 🧩 **Kelime Kur** – heceleri / kelimeleri doğru sırayla diz
- ✍️ **Harf Yazma** – parmakla harfin üzerinden geç (kapsama kontrolü yapılır)

### 🐉 Boğaz'da Ejderha (3D oyun)
Oyun Parkı'ndaki tam ekran 3D oyun. Çocuk, İstanbul Boğazı'nın üzerinde (iki yaka, köprüler, camiler,
Galata Kulesi, Kız Kulesi, Rumeli Hisarı, vapurlar, martılar, gün batımı ve yansımalı deniz) büyük bir ejderha uçurur.
- Öğrenilmiş harfler **sesli** söylenir; o harfin halkasından geçmek **+10** (art arda doğrularda bonus),
  başka bir halkadan geçmek **−5** puan. İki kez kaçırılan harfin halkası parlayarak ipucu verir.
- **Çarpışmalar:** köprü güverteleri ve askı halatları, vapurlar ve yelkenli direkleri can götürür (3 can);
  martıya çarpmak yavaşlatır. Köprülerin altından ya da ana kablonun üstünden geçilebilir.
- **Ejderha Ahırı:** 6 ejderha (Kızıl Alev, Buz Kanat, Zümrüt Pençe, Fırtına, Kaya Zırh, Altın Güneş).
  Hız, çeviklik, ateş, zırh (çarpmaya dayanma) ve mıknatıs (halkayı kolay yakalama) güçleri farklıdır; altınla satın alınır.
- **🐣 Yardımcı Ejderhalar:** uçuştan önce en çok 2 yavru ejderha seçilir, ana ejderhanın yanında uçarlar. Kıvılcım (+3 puan,
  düelloda ateş) ve Pamuk (martı kovalar) ücretsizdir; Işıltı (erken ipucu), Tosbik (+1 zırh), Filiz (5 doğruda 1 can) ve
  Zerrin (%25 fazla altın) altınla alınır.
- **⚔️ Düello:** başka renkte bir rakip ejderha da harfi arar. Rakipten önce doğru halkadan geçen turu alır.
  🔥 ATEŞ (F tuşu) ile rakibi sersemletebilirsin; rakip de sana ateş eder. Düelloyu kazanmak +10 altın.
- Yön: alttaki **sanal klavye** (▲ ◀ ▼ ▶, 💨 HIZ, 🔥 ATEŞ, 🔊 Harf), klavyedeki ok/WASD tuşları ve Boşluk, ya da ekranı sürüklemek.
- Seçili kahraman ejderhanın sırtında uçar; doğru halkada sevinçle zıplar. Başlangıç, üst bilgi ve bitiş ekranında da görünür.
- Puanın dörtte biri altın olarak kazanılır.
- Three.js (MIT lisanslı) `vendor/three/` klasöründe gelir; ayrıca internet gerekmez. WebGL ve güncel bir tarayıcı gerekir
  (iOS 16.4+, Chrome/Edge 89+).

### Ödül sistemi
- ⭐ Her derste 1–3 yıldız (hatasızlığa göre)
- 🪙 İlk denemede doğru cevaplarda altın, ders sonunda bonus altın
- 🌈 **100 çıkartma**, 10 temalı albüm sayfası; bir sayfayı tamamlamak +25 altın
- 🏅 Rozetler (aşama bitirme, 8 ve 28 harf ustası, 100 çıkartma, yıldız, günlük seri, yazma…)
- 🔥 Günlük çalışma serisi
- ⚔️ **Kahraman Arenası:** beş seri, 68 kahraman, hepsi özgün SVG'ler (Sıradan, Nadir, Epik, Efsanevi; GÜÇ puanı ve güç/hız/zekâ değerleri):
  - **Savaşçılar** – 18 çizgi film savaşçısı (Korsan Kerem, Viking Vural, Samuray Sena, Uzay Umut dahil)
  - **Element Ninjaları** – Kor (ateş), Ayaz (buz), Yıldırım, Kaya (toprak), Derya (su), Poyraz (rüzgâr), Nur (ışık), Gece (gölge)
  - **Savaşçı Kuşlar** – Güvercin Galip, Serçe Sinan, Papağan Paşa, Tavuk Tülin, Baykuş Bilge, Flamingo Feride, Martı Kaptan, Penguen Polat, Tukan Tayfun, Horoz Han
  - **Robot Savaşçılar** – Çelik Bot, Vida, Pilot Pelin, Matkap, Lazer Leyla, Mıknatıs Mert, Tank Tolga, Kaptan Mekanik, Titan.
    Robotlar parçalardan kurulur: kafa (kutu, yuvarlak, kubbe, ekran, çocuk pilotlu cam kokpit), göz, anten, bacak/palet/jet ve kol silahı (kıskaç, top, matkap, testere, çekiç, mıknatıs, roketatar).
  - **Arena Kahramanları** – Spiko, Fixie, Rico, Meowi, Boltex, Zephyra, Turbo, Korvex, Nox, Vexa, Cyber, Frost, Echo, Magma,
    Flora, Sparkie, Beats, Sable, Rocco, Bramble, Zefir, Kaboom, Vex
    (tank, hasar verici, suikastçı, destek, keskin nişancı, kontrol). Çizimler `svg/orijinal_arena_karakterleri.svg` ve `svg/gemini-svg.svg`
    dosyalarından gelir; SVG'ler değişirse `python tools/import_arena.py` ile `js/arena.js` yeniden üretilir.
- 🎬 **Canlı kahramanlar:** tüm kahramanlar parça parça canlandırılır (baş, gözler, kol ve silah, pelerin, anten).
  Ana sayfada, oluşturucuda ve seçili kartta hafifçe nefes alır, göz kırpar, silahını sallar.
  Derste seçili kahraman soru başlığında durur: **doğru cevapta zıplayıp silahını kaldırır, yanlışta başını düşürüp sarsılır.**
  Arena çizimlerinin parçaları `tools/import_arena.py` içindeki `PARTS` tablosunda işaretlidir.
  Parçalı SVG'ler `svg/brawl/` dizinindedir: her karakter ayrı dosya, parçalar `bas`, `gozler`, `sol-kol`, `sag-kol`, `silah` adlı
  gruplar ve `data-pivot="x,y"` dönme noktalarıyla. `python tools/import_animated.py` bunları `js/arena-anim.js`'e aktarır;
  dosyalardaki SMIL animasyonları atılır, hareketi uygulamanın kendi sistemi verir. Yeni karakter için `js/data.js` ve
  `js/heroart.js` (`HERO_ART`, `src: 'anim'`) dosyalarına birer satır eklenir.
- 🎨 **Kahramanını Yap:** önce **kahraman mı robot mu** seç.
  - Kahraman: ten, saç rengi ve modeli (kısa, diken diken, uzun, kıvırcık, topuz, kel), göz rengi, yüz ifadesi, 17 başlık, yüz aksesuarları (gözlük, güneş gözlüğü, göz bandı, bıyık, sakal, savaş boyası), kıyafet/süs/ayakkabı rengi, 21 silah, pelerin.
  - Robot: gövde ve ışık rengi, kafa, göz, anten, taç, bacak tipi, kol silahı.
  - İkisinde de göğüs amblemi (ateş, buz, yıldız… ya da **seçilen Arapça harf**) ve kart arka planı.
  - Her seçenek, karakterin onu kuşanmış küçük çizimiyle gösterilir; 🎲 Rastgele düğmesi sahip olunan parçalarla yeni bir karakter yapar.
  - Ücretli parçalar altınla satın alınır. Aksesuar arttıkça nadirlik yükselir; karakter ejderhada binici olarak da görünür.

İlerleme yalnızca cihazın tarayıcısında (`localStorage`) saklanır; hiçbir veri dışarı gönderilmez.

## Sesler

Harf adları, heceler, kelimeler, cümleler ve Türkçe yönergeler `audio/v/` klasöründeki **hazır erkek sesi kayıtlarıyla**
(503 dosya, ~7 MB) çalınır. Kayıtlar açık kaynak, çevrimdışı çalışan [Piper](https://github.com/rhasspy/piper) ses
sentezleyicisiyle üretilmiştir:

| Dil | Ses modeli | Lisans |
|---|---|---|
| Arapça | `ar_JO-clartts-medium` (ClArTTS veri seti, erkek) | CC BY 4.0 |
| Türkçe | `tr_TR-dfki-medium` (DFKI, erkek) | CC BY-NC-SA 4.0 (ticari olmayan kullanım) |

**Türkiye'deki elif-ba okunuşu:** harf adları Türkçe söylenir (Elif, Be, Te, Se, Cim…). Hecelerde üstün kalın harflerde
"a" (خَ ha, صَ sa, قَ ka), diğerlerinde "e" (بَ be, تَ te); esre kalın harflerde "ı", diğerlerinde "i"; ötre "u" okunur.
Tenvin "bün/bin/ben" değil Türkiye usulüyle "bun, bin, ben" biçimindedir.

**Net ve uzun okunuş:** harf adları vurgulu ve uzatılmış ünlüyle okunur (Te → "Teee", Cim → "Ciiim");
tek heceler yavaş okunur, medli heceler (بَا) medsiz hecelerden (بَ) belirgin uzun kalır. Bütün kayıtların
ses seviyesi konuşmanın ortalama gücüne göre eşitlenir; kısa heceler de cümleler kadar yüksek duyulur.

Kısa öğeler için her biri onlarca aday kayıt üretilir (farklı hız ve tonlama, tekrarlı okumalardan kesilmiş hâller).
Adaylar bir fonem tanıyıcıyla (`facebook/wav2vec2-xlsr-53-espeak-cv-ft`) **telaffuz iyiliği** ölçülerek seçilir:
hedef hecenin, bir sesi değiştirilmiş bütün rakip hecelerden (ör. عَ yerine هَ ya da خَ) daha olası olması aranır;
süre, ünlü ve fazladan ses denetiminden geçemeyen adaylar elenir. Sonuçlar `tools/short-report.tsv` dosyasındadır.
Kayıtları yeniden üretmek için:

```bash
node tools/speech-texts.js                         # metin listesini çıkarır
python tools/make_audio.py <piper-ses-klasörü>      # bütün sesleri üretir (piper-tts, torch, transformers, ffmpeg)
python tools/fix_weak.py <piper-ses-klasörü> 0      # yalnızca payı 0'ın altında kalan kısa öğeleri yeniden dener
```

Kaydı olmayan metinler için cihazın **metin okuma motoru** (Web Speech API) kullanılır.
Cihazda Arapça ses yoksa *Ayarlar* sayfası nasıl ekleneceğini anlatır:

- **Android:** Ayarlar › Metin okuma çıktısı › Google Metin Okuma › Arapça ses verisini indirin
- **iPhone / iPad:** Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Arapça
- **Windows:** Ayarlar › Zaman ve dil › Konuşma › Ses ekle › Arapça

### Harf adı kayıtları (`sounds/`)
28 harfin adı (Elif, Be, Te, Se, Cim…) `sounds/` klasöründeki kayıtlarla seslendirilir; bu kayıtlar `audio/` içindeki
üretilmiş harf adlarının yerine geçer. Eşleme `js/sound.js` içindeki `LETTER_SOUNDS` tablosundadır (harf kimliği → dosya adı).
Heceler, kelimeler, cümleler ve Türkçe yönergeler `audio/` kayıtlarıyla çalmaya devam eder.
`28_hamzah` ve `29_laaa` (Hemze, Lamelif) şimdilik kullanılmıyor. Sitede yalnızca MP3'ler kullanılır; WAV kopyaları depoya eklenmez.

### Kendi ses kayıtlarınızı eklemek (isteğe bağlı)
Daha doğal bir telaffuz için kendi kayıtlarınızı kullanabilirsiniz. Dosyaları `audio/` klasörüne koyun
ve `audio/manifest.json` içinde **ekranda görünen Arapça metni** dosya adıyla eşleyin:

```json
{
  "أَلِف": "elif.mp3",
  "بَاء": "be.mp3",
  "بَ": "ba.mp3",
  "كِتَابٌ": "kitabun.mp3"
}
```

Listede olan metinler için kayıt, olmayanlar için metin okuma motoru kullanılır.
Harf adlarının Arapça yazımları `js/data.js` dosyasındaki `LETTERS` listesindedir.

## Klasör yapısı

```
elif/
├── index.html
├── manifest.webmanifest     # Ana ekrana ekleme (PWA)
├── sw.js                    # Çevrimdışı çalışma
├── css/style.css
├── js/
│   ├── data.js              # Harfler, harekeler, kelimeler, cümleler, aşamalar
│   ├── sound.js             # Efekt sesleri ve seslendirme
│   ├── memo.js              # Harf tanıtımı ve nokta bilgileri
│   ├── games.js             # Alıştırmalar, kartlar, oyunlar
│   ├── app.js               # Ekranlar, ders akışı, ustalık, ödüller, kayıt taşıma
│   ├── heroart.js           # Özgün kahraman çizimleri (savaşçı, ninja, kuş – SVG)
│   ├── creator.js           # Kahramanını Yap + aksesuar mağazası
│   ├── learn.js             # Seviye yoklaması + veli ödevi + gelişim raporu
│   ├── arena.js             # Arena Kahramanları çizimleri (tools/import_arena.py üretir)
│   ├── arena-anim.js        # Parçalı kahraman çizimleri (tools/import_animated.py üretir)
│   ├── sniper.js            # Keskin Nişancı (2D canvas)
│   └── dragon.js            # 3D ejderha oyunu, ahır ve düello (ES modülü)
├── vendor/three/            # Three.js r160 (MIT)
├── icons/icon.svg
├── audio/manifest.json      # Metin → ses dosyası eşlemesi
├── audio/v/                 # Üretilmiş erkek sesi kayıtları (mp3)
├── tools/                   # Ses üretim betikleri
└── .github/workflows/deploy.yml
```

## GitHub Pages'te yayınlama

1. GitHub'da yeni bir depo oluşturun (ör. `elif`).
2. **Bu klasörün içeriğini** deponun köküne gönderin:
   ```bash
   cd elif
   git init
   git add .
   git commit -m "Elif ilk sürüm"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADI/elif.git
   git push -u origin main
   ```
3. Depoda **Settings › Pages › Build and deployment › Source** alanını **GitHub Actions** yapın.
4. `main` dalına her gönderimde `.github/workflows/deploy.yml` çalışır: JavaScript dosyalarını
   kontrol eder, yayın klasörünü hazırlar ve siteyi yayınlar. **Actions** sekmesinden de elle başlatabilirsiniz.
5. Site şu adreste açılır: `https://KULLANICI_ADI.github.io/elif/`

> `elif` klasörünü daha büyük bir deponun alt klasörü olarak koyarsanız, `.github` klasörünü deponun
> köküne taşıyın ve workflow'daki adımlara `working-directory: elif` ekleyin, yüklenecek yolu da
> `elif/_site` yapın.

Workflow her yayında service worker önbellek adını commit kimliğiyle değiştirir; böylece kullanıcılar
uygulamayı bir sonraki açışlarında güncel sürümü alır.

## Yerelde deneme

Service worker ve ses dosyaları için küçük bir yerel sunucu kullanın:

```bash
cd elif
python -m http.server 8080
# veya: npx serve .
```

Ardından tarayıcıda `http://localhost:8080` adresini açın.

## İçerik ekleme

- **Yeni kelime:** `js/data.js` › `WORDS` listesine `{ ar, parts, tr, emoji }` ekleyin ve bir dersin `words` dizisine indeksini yazın.
- **Yeni cümle:** `SENTENCES` listesine `{ ar, tr, emoji }` ekleyin (kelimeler boşluktan otomatik ayrılır).
- **Yeni ders / aşama:** `STAGES` listesine ekleyin; ders türleri `js/games.js` › `Lessons.build` içinde tanımlıdır.

## Ebeveyn alanı

*Ayarlar › Ebeveyn Alanı* bölümünde (basit bir çarpma sorusuyla korunur):
- Gelişim raporu
- Harf ya da konu tekrar çalıştırma (veli ödevi)
- Tüm dersleri açma
- İlerlemeyi sıfırlama
