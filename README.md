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
  Çalışılmayan harfin puanı 2 günden sonra her gün biraz düşer (unutma eğrisi).
- Bir harf **en az 80 puan** ve **en az 2 farklı günde** doğru bilinince "öğrenildi" sayılır.
- Yeni harf dersi, önceki derslerin bütün harfleri öğrenilmeden **açılmaz**. Kilitli derse dokununca hangi harflerin
  eksik olduğu gösterilir ve **🔁 Tekrar et** ile o harflere özel tekrar dersi başlar. Ana sayfadaki tekrar kartı zayıf harfleri çalıştırır.
- **Canlar:** her derste 3 (sınavlarda 2) can vardır. Yanlış cevap can götürür, doğru cevap gösterilir ve soru sona yeniden eklenir.
  Canlar biterse ders başarısız olur, **hiç ödül verilmez**.
- **Rastgele seçim kazandırmaz:** seçenekler soru sesi bitmeden açılmaz; altın yalnızca **ilk denemede** doğru cevaba verilir.
  Yıldızlar hatasızlığa göre verilir (0 hata = 3 yıldız, 1 hata = 2 yıldız).
- Oyun Parkı oyunları ve ejderha oyunu yalnızca **öğrenilmiş harfleri** kullanır.

### Kazanımlar korunur
İlerleme her açılışta yedeklenir (`elif-progress-prev`). Yeni sürümler eski kayıtları otomatik olarak yeni biçime taşır:
açılmış dersler açık kalır, yıldızlar, altınlar, kahramanlar ve çıkartmalar korunur. Kayıt bozulursa yedekten geri yüklenir.
*Ayarlar › Yedek kodu* ile ilerleme bir kod olarak kopyalanıp başka bir cihaza taşınabilir.

### Hafıza teknikleri (harf öğretimi)
Her yeni harf, adım adım oynayan animasyonlu bir **hafıza kartıyla** tanıtılır (🔁 ile tekrar izlenebilir):
1. **Şekil benzetmesi** – harf tanıdık bir nesneyle eşleşir (Be = kayık 🛶, Mim = balon 🎈, Ayn = göz 👁️…); resim zıplayarak gelir ve köşeye küçülür.
2. **Yazılış animasyonu** – harf kalemle **sağdan sola** yazılır.
3. **Nokta vurgusu** – noktalar turuncu renkte parlar ve tek tek sayılır ("2 nokta üstünde!").
4. **Kardeş harfler** – gövdesi aynı harfler (ب ت ث, ج ح خ, س ش…) yan yana, farkları renkli noktalarla gösterilir.
5. **Tekerleme** – her harfin kısa, ritimli bir tekerlemesi sesli okunur.

Derslerde bunları pekiştiren alıştırmalar vardır: **Noktaları say**, **Kardeşler karıştı! Hangisi?** (yanlışta benzetme ipucu çıkar)
ve önceki derslerin harflerini yeniden soran **🔁 Hatırla!** soruları (aralıklı tekrar).
Alfabe sayfasında her harfin hafıza animasyonu izlenebilir; Oyun Parkı'nda **Nokta Dedektifi** oyunu vardır.
Benzetmeler ve tekerlemeler `js/memo.js` dosyasındaki `MEMO` listesinden düzenlenebilir.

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
- ⚔️ **Kahraman Arenası:** üç seri, hepsi özgün SVG çizimler (Sıradan, Nadir, Epik, Efsanevi; GÜÇ puanı ve güç/hız/zekâ değerleri):
  - **Savaşçılar** – 15 çizgi film savaşçısı
  - **Element Ninjaları** – Kor (ateş), Ayaz (buz), Yıldırım, Kaya (toprak), Derya (su), Poyraz (rüzgâr)
  - **Savaşçı Kuşlar** – Güvercin Galip, Serçe Sinan, Papağan Paşa, Tavuk Tülin, Baykuş Bilge, Flamingo Feride, Martı Kaptan, Horoz Han
- 🎨 **Kahramanını Yap:** ten, saç ve kıyafet rengi seç; başlık, silah, pelerin ve arma gibi **aksesuarları altınla satın al** ve kuşan.
  Aksesuar arttıkça kahramanın nadirliği yükselir; ejderhada binici olarak da görünür.

İlerleme yalnızca cihazın tarayıcısında (`localStorage`) saklanır; hiçbir veri dışarı gönderilmez.

## Sesler

Harf adları, heceler, kelimeler, cümleler ve Türkçe yönergeler `audio/v/` klasöründeki **hazır erkek sesi kayıtlarıyla**
(587 dosya, ~7 MB) çalınır. Kayıtlar açık kaynak, çevrimdışı çalışan [Piper](https://github.com/rhasspy/piper) ses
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
│   ├── memo.js              # Hafıza teknikleri ve harf animasyonları
│   ├── games.js             # Alıştırmalar, kartlar, oyunlar
│   ├── app.js               # Ekranlar, ders akışı, ustalık, ödüller, kayıt taşıma
│   ├── heroart.js           # Özgün kahraman çizimleri (savaşçı, ninja, kuş – SVG)
│   ├── creator.js           # Kahramanını Yap + aksesuar mağazası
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
- Tüm dersleri açma
- İlerlemeyi sıfırlama
