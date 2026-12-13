# Müteahhit demo sitesi

Müteahhitlere "size böyle bir site yapabiliriz" diye göstermek için hazırlanan demo. Sayfa aşağı kaydırıldıkça örnek ev boş arsadan başlayıp temel, karkas, tuğla duvar, sıva/doğrama ve peyzaj aşamalarından geçiyor; en sonda gün batımında ışıkları yanan hâli geliyor. Ardından proje bilgisi ve kat planı, iç mekân galerisi, gündüz/akşam karşılaştırması, süreç, "neden biz" ve örnek ev gezisi randevu formu geliyor.

Marka (**Tera Yapı**), rakamlar ve iletişim bilgileri örnektir.

## Çalıştırma

```bash
cd frontend
npm install
npm run dev        # geliştirme
npm test           # birim testleri
npm run build      # dist/  (GitHub Pages için: VITE_BASE=/Muteahhit/ npm run build)
```

## Yeni müşteriye uyarlama

1. `frontend/src/config/site.ts`: marka adı, iletişim, rakamlar, aşama metinleri, odalar, süreç.
2. `frontend/src/components/Logo.tsx`: müşterinin logosu (SVG).
3. `frontend/src/styles/tokens.css`: marka renkleri (`--c-accent` vb.).
4. `frontend/index.html`: başlık, açıklama, JSON-LD.
5. Görseller: aşağıdaki render düzeniyle müşterinin projesinden üretilir.

## Görseller nasıl üretiliyor

Tüm görseller `../PlanAnimasyon` içindeki WebGPU ışın izleme sahnesinden (three-gpu-pathtracer + OIDN) çıkıyor. Hiçbir harici yapay zekâ aracı kullanılmıyor. Doku, model ve HDRI'ler Poly Haven'dan (CC0).

- `PlanAnimasyon/src/insaat.js`: sahne etiketli gruplardan oluşuyor (arsa kazıkları, radye, karkas, tuğla, iskele, şantiye malzemeleri, bitmiş kabuk, mobilya, peyzaj, akşam ışıkları). `window.renderStill({stage, pos, tgt, fov})` ile istenen aşama çiziliyor.
- `PlanAnimasyon/jobs/site_*.json`: kamera ve aşama listeleri (masaüstü 1920×1080, mobil 1080×1920, odalar).
- `PlanAnimasyon/render_site.sh`: hepsini render eder (yaklaşık 20 dk). Çıktı: `out/site/`.
- `frontend/scripts/import-media.sh`: çıktıları WebP'ye çevirip `public/media/` altına koyar.
- `frontend/scripts/plan-svg.mjs`: kat planı SVG'sini duvar koordinatlarından üretir.

Yeni bir proje için duvar koordinatları (`insaat.js` içindeki `walls()` ve `FOOT`) müşterinin planından girilir; aşamalar ve kameralar aynen çalışır.

## Randevu formu

Talepler şimdilik tarayıcıda (`localStorage`, `src/infrastructure/visitRepo.ts`) saklanıyor. Arka uç (.NET) onaydan sonra aynı `VisitRepository` arayüzüyle bağlanacak.
