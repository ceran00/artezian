# ARTezian

*Follow art upstream.*

Sanat tarihini Giotto'dan günümüze tek bir zaman çizelgesinde gösteren site. Her akım bir bulut, sanatçılar doğum–ölüm çubukları; hoca, rakip, etkilenme gibi ilişkiler ve aynı şehirde aynı yıllarda yaşayanlar arasındaki kesişimler çizgilerle gösteriliyor. Ayrıca "Temalar" görünümü aynı konunun farklı sanatçılardaki yorumlarını yan yana koyuyor.

Canlı adres: https://artezian.vercel.app

## Yapı

- `index.html`: sayfa, stil ve uygulama kodu. Derleme adımı yok.
- `data.js`: veri (akımlar, sanatçılar, temalar). Satır başına bir kayıt; biçim dosyanın başındaki yorumlarda.
- `favicon-32.png`, `apple-touch-icon.png`: tarayıcı ve telefon simgeleri.
- `logo/`: sitede kullanılan web sürümleri (`navbar-web.png`, `icon-192.png`, `icon-512.png`, `og-image.jpg`) `navbar-dark-web.png`) ve 2048px orijinaller (açık ve koyu).

Açık ve koyu tema var: ilk açılışta sistem tercihi izlenir, sağ üstteki düğmeyle seçilen tema tarayıcıda hatırlanır.

## Yayın

Vercel, `main` dalına gelen her değişikliği otomatik olarak yayına alır.

Sanatçı özetleri ve eser görselleri tarayıcıda Wikipedia, Wikidata ve Wikimedia Commons'tan canlı çekilir.
