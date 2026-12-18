<p align="center">
  <a href="https://mehmetst-com.vercel.app/tr"><img src="docs/wind-cover.webp" width="1200" alt="Wind / Night: Gece manzarasında rüzgârla savrulan kırmızı kumaş"></a>
</p>

<h1 align="center">Mehmet Tüysüz · Wind / Night</h1>

<p align="center">Ses, görüntü ve yapay zekâ sistemleri üzerine kişisel portfolyom.</p>
<p align="center"><a href="https://mehmetst-com.vercel.app/tr"><strong>Canlı site ↗</strong></a> · <a href="https://mehmetst-com.vercel.app/en">English ↗</a> · <a href="https://mehmetst-com.vercel.app/tr#github">GitHub aktivitesi ↗</a></p>

## Seçili projeler

| | Proje | Odak |
| --- | --- | --- |
| 01 | [XTTS-v2 fine-tuning](https://mehmetst-com.vercel.app/tr/projeler/xtts-v2-fine-tuning) | Ses modeli eğitimi ve inference |
| 02 | [Gerçek zamanlı yüz takibi](https://mehmetst-com.vercel.app/tr/projeler/gercek-zamanli-yuz-takibi) | Çoklu kare üzerinden yüz tanıma ve takip |
| 03 | [Ses tanıma ve transkripsiyon](https://mehmetst-com.vercel.app/tr/projeler/ses-tanima-transkripsiyon) | Konuşmayı metne dönüştürme |
| 04 | [Görüntü sınıflandırma](https://mehmetst-com.vercel.app/tr/projeler/cinsiyet-siniflandirma-modeli) | CNN tabanlı sınıflandırma deneyi |

## Öne çıkanlar

- Türkçe ve İngilizce yerelleştirilmiş rotalar ve içerikler
- Ana sayfada erişilebilir modal, paylaşılabilir bağlantılarda doğrudan proje detay görünümü
- Açık proje panelinde dil yerinde değişir; seçili görsel ve panel korunur.
- Canonical, hreflang, Open Graph, sitemap, robots ve 404 için statik SEO çıktıları
- Hareket azaltma tercihine uyumlu katmanlı afiş, klavyeyle seçilebilen proje dizini ve proje detayları
- Gece teması varsayılandır. Üst menüden gündüze geçilebilir; tercih `wind-theme` anahtarıyla tarayıcıda saklanır. `night*` dosyaları afişin gece için renklendirilmiş sürümleridir.
- `public/images/wind*` ve `plate-*` bu site için üretilmiş kavramsal görsellerdir. `sky*` afişin gökyüzü maskeleridir. Başlık yazı tipi: [Clash Display Medium](https://www.fontshare.com/fonts/clash-display), Fontshare Free Font License.
- Üretim için `npm run build` kullanın. Derleme, `public` içindeki yarım kalmış `.crdownload` dosyalarını dışarıda bırakır.

## Teknolojiler

- React
- TypeScript
- Vite
- Radix UI
- Vitest ve Testing Library
- Vercel Analytics

## Gereksinimler

- Node.js `^20.19.0 || >=22.12.0`
- npm

## Hızlı başlangıç

```bash
npm ci
npm run dev
```

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Yerel geliştirme sunucusunu başlatır. |
| `npm run build` | TypeScript kontrolünü çalıştırır, `dist/` çıktısını üretir ve çıktıyı doğrular. |
| `npm run lint` | ESLint denetimini çalıştırır. |
| `npm run typecheck` | TypeScript proje kontrolünü çalıştırır. |
| `npm test` | Testleri tek sefer çalıştırır. |
| `npm run test:watch` | Testleri izleme modunda çalıştırır. |
| `npm run verify:build` | Mevcut `dist/` içindeki statik rotaları ve SEO çıktılarını doğrular. |

## Dağıtım

Vercel, üretim derlemesindeki `dist/` dizinini sunar. Farklı bir canonical origin kullanmak için derleme sırasında isteğe bağlı `VITE_SITE_URL` ortam değişkeni tanımlanabilir.

## GitHub takvimi

Kart, herkese açık GitHub katkı takviminin tarihli bir kopyasını gösterir; katkılar yalnızca commit değildir. Tarih ve katkı sayısını görmek için bir günün üzerine gelin, dokunun veya ok tuşlarını kullanın. Veriyi yenilemek için `gh` oturumu açıkken `node scripts/github-activity.mjs` çalıştırıp siteyi tekrar derleyin.
