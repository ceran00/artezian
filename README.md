# ARTezian

*Follow art upstream.*

Sanat tarihini Giotto'dan günümüze tek bir zaman çizelgesinde gösteren site. Her akım bir bulut, sanatçılar doğum–ölüm çubukları; hoca, rakip, etkilenme gibi ilişkiler ve aynı şehirde aynı yıllarda yaşayanlar arasındaki kesişimler çizgilerle gösteriliyor. Ayrıca "Temalar" görünümü aynı konunun farklı sanatçılardaki yorumlarını yan yana koyuyor.

Canlı adres: https://artezian.vercel.app

## Yapı

- `index.html`: sayfa, stil ve uygulama kodu. Derleme adımı yok.
- `data.js`: veri (akımlar, sanatçılar, temalar). Satır başına bir kayıt; biçim dosyanın başındaki yorumlarda. Kaynak dil Türkçe.
- `map.html`: harita görünümü.
- `i18n/`: dil desteği. `core.js` ortak altyapı, `<kod>.js` dil paketleri (arayüz metinleri, akım/tema adları ve açıklamaları, sanatçı adları), `cities.js` şehir adları tablosu.
- `favicon-32.png`, `apple-touch-icon.png`: tarayıcı ve telefon simgeleri.
- `logo/`: sitede kullanılan web sürümleri (`navbar-web.png`, `icon-192.png`, `icon-512.png`, `og-image.jpg`, `navbar-dark-web.png`) ve 2048px orijinaller (açık ve koyu).

## Diller

Türkçe, English, Français, Italiano, Deutsch, Español, Nederlands, Português, Русский, العربية (sağdan sola), Ελληνικά. Dil düğmesi sağ üstte; seçim tarayıcıda hatırlanır, ilk açılışta tarayıcı dili izlenir, `?lang=de` gibi bir parametreyle de seçilebilir. Veri Türkçe kalır; paketler üstüne yazar. Yeni dil eklemek için `i18n/tr.js`'deki anahtarların hepsini içeren bir `i18n/<kod>.js` yazıp `core.js` içindeki `LANGS` listesine ve `cities.js`'e sütun eklemek yeterli.

Wikipedia bağlantıları seçili dilin Vikipedi'sine gider (sayfa ve görseli varsa), yoksa İngilizce Wikipedia'ya düşer.

Açık ve koyu tema var: ilk açılışta sistem tercihi izlenir, sağ üstteki düğmeyle seçilen tema tarayıcıda hatırlanır.

## Yayın

Vercel, `main` dalına gelen her değişikliği otomatik olarak yayına alır.

Sanatçı özetleri ve eser görselleri tarayıcıda Wikipedia, Wikidata ve Wikimedia Commons'tan canlı çekilir.
