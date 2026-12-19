<a href="https://mehmetst-com.vercel.app/tr"><img width="100%" src="docs/wind-cover.webp" alt="Mehmet Tüysüz · Ses, görüntü ve yapay zekâ sistemleri · Portfolyoyu aç"></a>

<p align="center">
  <a href="https://mehmetst-com.vercel.app/tr"><b>Türkçe</b></a>　 /　 <a href="https://mehmetst-com.vercel.app/en"><b>English</b></a>　 ·　 <a href="https://mehmetst-com.vercel.app/tr#hakkimda">Hakkımda</a>　 ·　 <a href="https://mehmetst-com.vercel.app/tr#github">Katkı takvimim</a>
</p>

## Seçili çalışmalar

Bir sesi az veriyle nasıl öğretebilirim? Bir yüzü tek kareye güvenmeden nasıl takip edebilirim? Bu dört deneyde neyi denediğimi, nerede zorlandığımı ve nasıl sonuç aldığımı anlattım.

<p align="center">
  <a href="https://mehmetst-com.vercel.app/tr/projeler/xtts-v2-fine-tuning"><img width="49%" src="docs/work-1.webp" alt="01 · XTTS-v2 ile ses sentezi"></a>
  <a href="https://mehmetst-com.vercel.app/tr/projeler/gercek-zamanli-yuz-takibi"><img width="49%" src="docs/work-2.webp" alt="02 · Gerçek zamanlı yüz tanıma ve takip"></a>
  <br>
  <a href="https://mehmetst-com.vercel.app/tr/projeler/ses-tanima-transkripsiyon"><img width="49%" src="docs/work-3.webp" alt="03 · Konuşmayı metne dönüştürme"></a>
  <a href="https://mehmetst-com.vercel.app/tr/projeler/cinsiyet-siniflandirma-modeli"><img width="49%" src="docs/work-4.webp" alt="04 · CNN ile görüntü sınıflandırma"></a>
</p>

## Wind / Night

Bu repo, portfolyomun kaynak kodunu içeriyor. Açılıştaki kırmızı kumaşın arkasına giren yazı için gökyüzünü maske olarak kullandım. Gece ve gündüz aynı kadrajı paylaşıyor. Hareketi azaltma tercihi açıksa geçişler devre dışı kalıyor.

**React · TypeScript · Vite · Radix UI · Vitest · Vercel Analytics**

<details>
<summary><b>Yerel kurulum ve testler</b></summary>

Node.js `^20.19.0 || >=22.12.0` ve npm gerekir.

```sh
npm ci
npm run dev
```

`npm test` testleri, `npm run test:watch` izleme modunu başlatır. `npm run lint` ve `npm run typecheck` kodu denetler.

`npm run build` Türkçe ve İngilizce sayfaları `dist/` içine üretir ve `npm run verify:build` ile statik rotaları, site haritasını ve SEO çıktılarını doğrular. Vercel bu dizini sunar. Canonical adresi değiştirmek için derlemede `VITE_SITE_URL` tanımlanabilir.

</details>

<details>
<summary><b>Görseller, yazı tipleri ve GitHub verisi</b></summary>

`public/images/` içindeki `wind*`, `night*`, `afterwind*` ve `plate-*` görselleri bu portfolyo için üretildi. `sky*` dosyaları gökyüzü maskeleri. `docs/` kapakları aynı görsellerden hazırlandı. [Clash Display](https://www.fontshare.com/fonts/clash-display) ve [General Sans](https://www.fontshare.com/fonts/general-sans) yerel olarak sunuluyor (Fontshare Free Font License).

GitHub takvimi, yalnızca commitleri değil tüm profil katkılarını gösteren tarihli bir kopyadır. `gh` oturumu açıkken `node scripts/github-activity.mjs` ile güncelleyip siteyi tekrar derleyin.

</details>
