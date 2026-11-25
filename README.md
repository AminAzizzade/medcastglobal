# Medcast Global

Proje, mevcut statik arayüzü `frontend/` ve ileride geliştirilebilecek sunucu tarafını `backend/` içinde tutar. Frontend için paket kurulumu veya derleme gerekmez.

## Frontend yapısı

```text
frontend/
├── index.html                 # Ana sayfa
├── about.html                 # Hakkımızda
├── icerikler.html             # İçerik vitrini ve arama
├── egitimler.html             # Eğitim kataloğu
├── detay.html                 # İçerik ve eğitim detay şablonu
├── assets/                    # Görseller
├── scripts/
│   ├── data/                  # Düzenlenebilir içerikler
│   │   ├── courses.js         # Eğitimler ve görsel yolları
│   │   ├── articles.js        # İçerik kategorileri ve görsel yolları
│   │   ├── home.js            # Avantajlar, etkinlikler ve eğitmenler
│   │   ├── about.js           # Hakkımızda metinleri ve görsel yolları
│   │   ├── icerikler.js       # Detay şablonundaki örnek yayın verileri
│   │   └── site-data.js       # Ortak siteData nesnesini birleştirir
│   ├── components/
│   │   ├── header.js          # Ortak üst menünün HTML şablonu
│   │   ├── footer.js          # Ortak bülten ve footer şablonu
│   │   ├── shell.js           # Menü, footer ve gezinme davranışı
│   │   ├── course-cards.js    # Ortak eğitim kartı oluşturucu
│   │   └── icons.js           # Ana sayfa simgeleri
│   └── pages/                 # Her sayfanın kendi davranışı
│       ├── home.js
│       ├── legacy-home.js     # Korunan önceki ana sayfa tasarımı
│       ├── about.js
│       ├── icerikler.js
│       ├── egitimler.js
│       └── detay.js
└── styles/
    ├── base/                  # Tema, temel stiller ve önceki tasarım
    │   ├── theme.css          # Renk değişkenleri
    │   ├── reset.css          # Yazı tipleri ve temel kurallar
    │   ├── legacy-home.css
    │   └── site.css           # Ortak yerleşim ve butonlar
    ├── components/            # header.css, footer.css ve cards.css
    ├── pages/                 # Sayfalara özgü stiller
    └── responsive.css         # Ortak ekran kırılımları ve hareket tercihleri
```

HTML dosyaları ve mevcut sayfa adresleri frontend kökünde kalır. Kök dizindeki `index.html` önceki gibi ana sayfaya yönlendirir.

## Çalıştırma

`frontend/index.html` dosyasını doğrudan tarayıcıda açabilir veya VS Code Live Server gibi bir yerel sunucu kullanabilirsiniz. `file://` ile önizlemeyi korumak için dosyalar klasik `<script>` etiketleriyle yüklenir; modül sistemi veya sunucu kurulumu zorunlu değildir.

Dosya yollarını ve sayfaların temel yüklenmesini kontrol etmek için Node.js kuruluysa proje kökünden şu komutu çalıştırın:

```powershell
node frontend/scripts/verify.cjs
```

## Düzenleme rehberi

- Eğitim kartları ve katalog aynı eğitim verilerini `scripts/data/courses.js` üzerinden kullanır. Kartların yapısı `scripts/components/course-cards.js` dosyasındadır.
- Ana sayfadaki kategoriler ile İçerikler sayfasının listesi `scripts/data/articles.js` üzerinden beslenir. `categoryKey`, ana sayfadaki ilgili filtre bağlantısını; `shortLabel` ise kartın kısa etiketini belirler. Yeni bir kategori eklerken İçerikler sayfasındaki `scripts/pages/icerikler.js` kategori listesini de güncelleyin. Görsel yollarını `assets/...` biçiminde, HTML sayfasına göre yazın.
- Hakkımızda metinleri ve görsel yolları `scripts/data/about.js` dosyasındadır. Yer tutucular yerel önizlemede görünür; yayın ortamında doldurulmamış kurucu bilgileri gizlenir.
- Menü veya footer değişikliği için sırasıyla `scripts/components/header.js` ve `footer.js` şablonlarını düzenleyin. Ortak davranış `shell.js` içindedir.
- Ana palet ve önceki tema değerleri `styles/base/theme.css` dosyasındadır. Bir sayfaya özgü görünüm için `styles/pages/` altındaki ilgili dosyayı kullanın; tüm sayfaları etkileyen bileşen stillerini `styles/components/` altında tutun.

HTML sayfalarında yükleme sırası önemlidir: ortak şablonlar `shell.js` dosyasından önce; veri dosyaları `site-data.js` dosyasından önce; bileşenler ve veriler de onları kullanan sayfa kodundan önce yüklenir. Yeni sayfa eklerken bu sırayı ve ortak stilleri koruyun.

## Backend

`backend/` gelecekteki geliştirmeler için ayrılmıştır. Henüz API, veritabanı veya gerçek kullanıcı girişi uygulanmamıştır.
