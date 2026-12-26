# JingleBells

Saf JavaScript ile yazılmış, bağımlılıksız, çevrimdışı çalışabilen (PWA) yılbaşı oyunu.

## Yayınlama
- **GitHub Pages:** Dosyaları repo köküne yükleyin → Settings → Pages → Deploy from a branch → `main` / `(root)`.
- **Cloudflare Pages:** Repoyu bağlayın → Framework: None, Build command: boş, Output directory: `/`.
- **Netlify:** Repoyu bağlayın; ayarlar `netlify.toml` içindedir.

## Telefona yükleme
- **Android (Chrome):** Menü → Uygulamayı yükle.
- **iPhone/iPad (Safari):** Paylaş → Ana Ekrana Ekle.

## Güncelleme
Her yayında `sw.js` içindeki `VERSION` değerini artırın.

## Yerel deneme
`python -m http.server 8000` → http://localhost:8000

## Lisans
MIT
