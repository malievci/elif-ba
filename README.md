# 🦉 Elif – Çocuklar için Arapça Okuma

Elif, çocuklara Arapça alfabeyi ve okumayı **oyunlarla, aşama aşama** öğreten bir web uygulamasıdır.
Telefon, tablet ve bilgisayar tarayıcısında çalışır; ana ekrana eklenip uygulama gibi kullanılabilir ve
bir kez açıldıktan sonra çevrimdışı da çalışır. Kurulum, sunucu ya da veritabanı gerektirmez.

## Öğrenme yolu

| Aşama | İçerik | Dersler |
|---|---|---|
| 1. Harfleri Tanıyalım 🔤 | 28 harf, 4'erli gruplar, örnek kelime ve resim | 7 ders + Büyük Tekrar |
| 2. Harflerin Şekilleri 🧩 | Tek / başta / ortada / sonda yazılış, bağlanmayan harfler | 4 ders |
| 3. Harekeler 🎵 | Üstün, esre, ötre; karışık hece okuma | 5 ders |
| 4. Okuma İşaretleri ✨ | Cezm, şedde, tenvin, med (uzatma) | 5 ders |
| 5. Kelime Okuyalım 📚 | Heceleri birleştirerek kelime okuma | 3 ders |
| 6. Cümle Okuyalım 🌟 | Kısa cümleler ve anlamları | 2 ders |

Her ders önce **tanıtım kartlarıyla** (dokun-dinle) başlar, ardından oyunlara geçer.
Bir ders bitince sıradaki ders açılır.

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
- 🧩 **Kelime Kur** – heceleri / kelimeleri doğru sırayla diz
- ✍️ **Harf Yazma** – parmakla harfin üzerinden geç (kapsama kontrolü yapılır)

### 🐉 Boğaz'da Ejderha (3D oyun)
Oyun Parkı'ndaki tam ekran 3D oyun. Çocuk, İstanbul Boğazı'nın üzerinde (iki yaka, köprüler, camiler,
Galata Kulesi, Kız Kulesi, Rumeli Hisarı, vapurlar, martılar, gün batımı ve yansımalı deniz) büyük bir ejderha uçurur.
- Harfler alfabe sırasıyla **sesli** söylenir; o harfin halkasından geçmek **+10** (art arda doğrularda bonus),
  başka bir halkadan geçmek **+2** puan verir. İki kez kaçırılan harfin halkası parlayarak ipucu verir.
- Yön: alttaki **sanal klavye** (▲ ◀ ▼ ▶, 🔥 HIZ, 🔊 Harf), klavyedeki ok/WASD tuşları ve Boşluk, ya da ekranı sürüklemek.
- Seçili kahraman ejderhanın sırtında uçar; doğru halkada sevinçle zıplar. Başlangıç, üst bilgi ve bitiş ekranında da görünür.
- Puanın dörtte biri altın olarak kazanılır.
- Three.js (MIT lisanslı) `vendor/three/` klasöründe gelir; ayrıca internet gerekmez. WebGL ve güncel bir tarayıcı gerekir
  (iOS 16.4+, Chrome/Edge 89+).

### Ödül sistemi
- ⭐ Her derste 1–3 yıldız (az hata = çok yıldız)
- 🪙 Her doğru cevapta altın, ders sonunda bonus altın
- 🌈 Her yeni derste bir çıkartma (40 çıkartmalık albüm)
- 🏅 Rozetler (aşama bitirme, yıldız, günlük seri, yazma…)
- 🔥 Günlük çalışma serisi
- ⚔️ **Kahraman Arenası:** 15 özgün çizgi film savaşçısı (SVG ile çizilir; Sıradan, Nadir, Epik, Efsanevi); kalın çerçeveli, ışınlı kartlar, GÜÇ puanı ve güç/hız/zekâ değerleri; altınla kilit açma

İlerleme yalnızca cihazın tarayıcısında (`localStorage`) saklanır; hiçbir veri dışarı gönderilmez.

## Sesler

Arapça ve Türkçe sesler cihazın **metin okuma motoruyla** (Web Speech API) üretilir.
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
│   └── app.js               # Ekranlar, ders akışı, ödüller
├── js/heroart.js            # Özgün çizgi film kahraman çizimleri (SVG)
├── js/dragon.js             # 3D ejderha oyunu (ES modülü)
├── vendor/three/            # Three.js r160 (MIT)
├── icons/icon.svg
├── audio/manifest.json      # İsteğe bağlı ses kayıtları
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
