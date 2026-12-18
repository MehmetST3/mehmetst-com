# Mehmet Tüysüz

Dil geçişinde metinler seçilen dilin yönüne göre hareket eder. Tema ve dil değişirken manzara sabit kalır; geçiş bitince imleci yeniden takip eder.

GitHub kartı, herkese açık profil takviminin tarihli bir kopyasıdır; katkılar yalnızca commit değildir. Bir günün üzerine gelerek, dokunarak veya ok tuşlarıyla tarih ve katkı sayısını görebilirsiniz. `gh` oturumu açıkken `node scripts/github-activity.mjs` ile `src/activity.json` dosyasını yenileyip tekrar derleyin. Tarayıcıya kimlik bilgisi veya depo ayrıntısı gitmez.

Proje detayında “Görseli değiştir” ile iki illüstrasyon arasında geçiş yapılır. `afterwind.webp` Hakkımda için üretilen temsili sahnedir. Kaydırma animasyonları desteklenmeyen tarayıcılarda içerik statik okunabilir.

Bilgisayarla görme, LLM çalışmaları ve agentic yazılım sistemleri üzerine projelerimi paylaştığım kişisel portfolyo sitesi.

**Canlı site:** https://mehmetst-com.vercel.app

## Öne çıkanlar

- Türkçe ve İngilizce yerelleştirilmiş rotalar ve içerikler
- Ana sayfada erişilebilir modal, paylaşılabilir bağlantılarda doğrudan proje detay görünümü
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
- Proje başlıkları görsel ve özeti birlikte açar. Sistem hareketi azaltmayı tercih ediyorsa kaydırma efektleri ve geçişler devre dışı kalır.
