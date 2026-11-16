# Baykuş Oyunlar

Baykuş'un oyun yayınlama sitesi. Statik site (`public/`), Render'da yayınlanır; oyun listesi, beğeniler ve yorumlar Supabase'de tutulur.

- `public/index.html`: oyun listesi
- `public/oyun.html?g=<slug>`: oyun sayfası (oyna, beğen, yorum yap)
- `public/games/<slug>/`: tarayıcıda oynanan oyun dosyaları

## Yeni oyun eklemek
1. Oyunun web sürümünü `public/games/<slug>/index.html` olarak koy, kapak resmini `public/img/<slug>.jpg` olarak ekle.
2. Supabase'de `games` tablosuna bir satır ekle (`slug`, `title`, `tagline`, `description`, `genre`, `price`, `play_url` = `/games/<slug>/`).
3. GitHub'a gönder; Render otomatik yayınlar.
