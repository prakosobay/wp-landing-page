# Ringkasan Audit & Progres Perbaikan temanwedding.com

**Diperbarui:** 9 Desember 2026
**Branch kerja:** `update/perbaikan-audit`

> **Status penting:** perubahan yang berstatus **Selesai** sudah di-commit dan di-push ke
> GitHub (branch `update/perbaikan-audit`), tetapi **belum di-merge dan belum tayang** di
> temanwedding.com. Website live baru berubah setelah Pull Request dibuat dan di-merge ke
> `main` (deploy GitHub Pages berjalan otomatis).

---

## 1. Ringkasan hasil audit

**Penilaian awal (sebelum perbaikan)**

| Aspek | Skor |
|---|---|
| Visual Design | 7.5 / 10 |
| UI/UX | 6 / 10 |
| Copywriting | 6.5 / 10 |
| Conversion Optimization | 4.5 / 10 |
| Technical SEO | 6.5 / 10 |
| Mobile Experience | 5 / 10 |
| **Overall** | **6 / 10** |

**Kekuatan yang dipertahankan**

- Identitas visual "stationery editorial" yang konsisten, dengan palet warna dari template Google Sheets.
- Section Berkas Nikah (alur RT/RW → KUA) sebagai pembeda utama dari kompetitor.
- Tabel perbandingan paket yang jelas.
- FAQ yang jujur.
- Fondasi SEO teknis yang sudah baik: halaman di-prerender, ada canonical, sitemap, structured data, dan Open Graph.

**Masalah utama yang ditemukan**

1. H1 dan tombol utama tersembunyi di slide ke-2 carousel hero. Di HP, layar pertama tidak memuat headline maupun tombol.
2. Di HP, halaman melebar dan bisa digeser ke samping karena teks promo bar tidak bisa turun baris.
3. Pop-up promo muncul karena timer 15 detik, sehingga memotong pengunjung yang sedang membaca harga.
4. Belum ada social proof maupun preview file asli.
5. Proses beli dan bayar tidak dijelaskan.
6. Versi HTTP tidak dialihkan ke HTTPS.
7. Promo tanpa batas waktu dan dengan syarat yang membingungkan.

**Kenapa belum muncul di Google?**
Domain temanwedding.com baru didaftarkan pada 30 November 2026, dan belum ada website lain yang menautkannya. Pengaturan teknisnya (robots.txt, sitemap, HTTPS) sudah benar. Langkah yang dibutuhkan sekarang adalah mendaftarkan situs ke Google Search Console.

---

## 2. Status task

**Keterangan status:**

- ✅ **Selesai**: sudah dikerjakan, diuji, dan di-push ke branch, belum tayang.
- 🟡 **Menunggu kamu**: butuh tindakan atau keputusan dari pemilik website.
- ⏸️ **Hold**: sengaja ditahan dulu.
- 🔜 **Nanti**: dikerjakan di tahap berikutnya.

| No | Task | Prioritas | Status | Keterangan |
|---|---|---|---|---|
| 1 | Daftar Google Search Console, kirim sitemap, minta indexing | Critical | 🟡 Menunggu kamu | Panduan langkah demi langkah sudah tersedia di [`panduan-google-search-console.md`](panduan-google-search-console.md). Pendaftarannya dilakukan sendiri lewat akun Google dan DNS DomaiNesia. |
| 2 | Enforce HTTPS | Critical | ✅ Selesai & live | Sudah diaktifkan dan dicek: `http://` dialihkan ke `https://` (status 301). |
| 3 | Hero statis (H1 + tombol langsung terlihat) | High | ✅ Selesai | Carousel dihapus. H1 dan tombol "Pilih paket" terlihat di layar pertama, baik di HP maupun desktop. H1 kini terbaca screen reader. |
| 4 | Perbaiki halaman melebar di HP | High | ✅ Selesai | Diuji di lebar 390px dan 360px: tidak bisa digeser ke samping lagi, dan pop-up tidak terpotong. |
| 5 | Preview file asli & social proof (video/demo, testimoni) | High | 🔜 Nanti | Butuh materi dari pemilik: video atau screenshot file asli dan testimoni pembeli. |
| 6 | Info cara pesan & pembayaran | High | ✅ Selesai, 🟡 perlu konfirmasi | Ditambahkan blok "Cara pesan" 3 langkah, teks di bawah tombol pesan, dan 3 FAQ baru (cara bayar, cara terima file, refund). Lihat bagian 4 untuk hal yang perlu dikonfirmasi. |
| 7 | Analytics (Google Tag Manager + GA4) | High | ✅ GTM terpasang, 🟡 setup GA4 menunggu kamu | GTM `GTM-TVPP9KTB` sudah terpasang, beserta event klik `klik_pesan`, `klik_whatsapp`, `buka_upgrade`, dan `popup_promo`. GA4 perlu disambungkan dan di-Publish dari dashboard GTM; panduannya di [`panduan-gtm-ga4.md`](panduan-gtm-ga4.md). |
| 8 | Pemicu pop-up promo (exit-intent / scroll) + copy baru | Medium | ✅ Selesai | Desktop: muncul saat kursor keluar lewat atas jendela ("Sebelum pergi…"). HP: muncul setelah section Harga terlewati ("Masih menimbang?"). Tidak muncul jika pengunjung sudah klik tombol pesan atau WhatsApp. |
| 9 | Batas waktu & syarat promo | Medium | ⏸️ Hold | Syarat "untuk yang menikah 2027" masih dipakai. Tanggal akhir promo bisa diisi di `promo.endsAt` pada `productData.js`. |
| 10 | Copy H1 & title tag (tambah keyword) | Medium | ✅ Selesai, 🟡 cek visual | Title jadi "Template Wedding Planner Google Sheets \| Teman Wedding". H1 diberi baris kecil "Template wedding planner · Google Sheets" di atas tagline (tagline tidak berubah). Ditambah data terstruktur `WebSite` agar Google tetap menampilkan "Teman Wedding" sebagai nama situs. |
| 11 | Optimasi font (performa) | Medium | ✅ Selesai, 🟡 cek visual | Font turun dari 273 KB menjadi 146 KB, total halaman dari 473 KB menjadi 310 KB. Simulasi HP lambat: tampilan pertama ±3,4 detik (sebelumnya ±4,9 detik). |
| 12 | Gaya bahasa "kamu" & nama "Esensial" | Medium | ✅ Selesai | Semua "Anda" diganti "kamu", dan "Essensial" diganti "Esensial". |
| 13 | Aksesibilitas | Medium | ✅ Selesai | Teks penting minimal 12px, urutan heading H1 → H2 → H3, label stempel dekoratif disembunyikan dari screen reader, area klik link kontak footer diperbesar. |
| 14 | Halaman 404 & favicon.ico | Low | ✅ Selesai | Halaman 404 bergaya brand (tombol ke beranda/harga + WhatsApp, `noindex`) dan `favicon.ico` sudah dibuat. |
| 15 | Checkout otomatis (Lynk.id / Mayar / dll.) | Low–Medium | ⏸️ Hold | Pemesanan tetap lewat WhatsApp. |
| 16 | Halaman konten SEO (syarat nikah KUA, seserahan, dll.) | Low (jangka panjang) | 🔜 Nanti | |
| — | Catatan privasi di footer (karena GA4 memakai cookie) | Low | ✅ Selesai | Kalimat "Privasi." di bagian paling bawah footer, plus link ke halaman resmi Google tentang cara Google memakai data. Teksnya bisa diubah di `privacy` pada `productData.js`. |
| — | Commit & push | — | ✅ Selesai | Di-push ke `origin/update/perbaikan-audit` (commit `5831899`). |
| — | Pull Request ke `main` | — | 🟡 Menunggu kamu | Belum dibuat. Buat lewat https://github.com/prakosobay/wp-landing-page/pull/new/update/perbaikan-audit atau minta developer membuatkannya. |
| — | Deploy ke website live | — | ⏳ Setelah PR di-merge | Otomatis lewat GitHub Actions saat `main` diperbarui. |

---

## 3. Keputusan yang sudah diambil

| Topik | Keputusan |
|---|---|
| Metode bayar | Transfer bank (untuk saat ini) |
| Pengiriman link file | Lewat WhatsApp dan email |
| Refund | Tidak ada refund |
| Nama paket hemat | **Esensial** (ejaan baku) |
| Gaya bahasa | **kamu** |
| Pemicu pop-up | Exit-intent di desktop, scroll melewati Harga di HP |
| Analytics | Google Tag Manager `GTM-TVPP9KTB`, nanti disambungkan ke GA4 |
| HTTPS | Enforce HTTPS sudah diaktifkan di GitHub Pages |

---

## 4. Yang perlu dikonfirmasi pemilik

1. **Waktu kirim link.** Saat ini tertulis "paling lambat 1×24 jam setelah pembayaran dikonfirmasi". Jika biasanya bisa lebih cepat (misalnya di hari yang sama), ubah `order.deliveryTime` di `src/data/productData.js`. Tulis janji yang **pasti** bisa dipenuhi.
2. **Alur nomor rekening.** Website menyebut nomor rekening dikirim lewat chat WhatsApp. Jika ingin ditampilkan langsung di website, beri tahu developer.
3. **Jawaban FAQ refund.** Ada kalimat "kami bantu sampai file bisa dipakai jika link bermasalah". Ini janji layanan, jadi hapus jika tidak sesuai.
4. **Tampilan font.** Versi font yang lebih ringan bisa membuat headline besar terlihat sedikit berbeda. Cek lewat `npm run dev`. Jika kurang cocok, dua baris import di `src/main.jsx` bisa dikembalikan ke versi `opsz`.

---

## 5. Langkah berikutnya (urutan disarankan)

1. Cek poin-poin di bagian 4 dan tampilan lewat `npm run dev` (font, baris kecil di atas H1, catatan privasi di footer).
2. Buat **Pull Request** branch `update/perbaikan-audit` ke `main`, lalu merge. Website otomatis ter-deploy.
3. Daftarkan **Google Search Console** (task 1), kirim sitemap, dan minta indexing.
4. Sambungkan **GA4 di GTM** lalu **Publish** (task 7). Prioritaskan event `klik_pesan`.
5. Pasang link `https://temanwedding.com` di bio Instagram @temanwedding.co.
6. Siapkan materi untuk **task 5**: video atau screenshot file asli dan 3–5 testimoni.
7. Setelah 1–2 minggu, kirim screenshot Search Console (URL Inspection, Pages, Sitemaps, Performance) untuk dicek.
8. Tahap berikutnya: task 9 (promo), task 15 (checkout), dan task 16 (konten SEO).

---

## 6. Daftar perubahan di branch

**Dokumen baru**

- `docs/panduan-google-search-console.md`: cara mendaftarkan website ke Google.
- `docs/panduan-gtm-ga4.md`: cara menyambungkan GTM ke GA4.
- `docs/ringkasan-audit-dan-progres.md`: dokumen ini.

**File baru**

- `public/404.html`: halaman "tidak ditemukan" bergaya brand.
- `public/favicon.ico`: ikon situs.
- `src/utils/analytics.js`: event klik untuk Google Tag Manager.

**File yang diubah**

| File | Perubahan |
|---|---|
| `index.html` | Kode Google Tag Manager |
| `src/main.jsx` | Font versi ringan, aktivasi pencatatan klik |
| `src/data/productData.js` | Info cara pesan & bayar, FAQ baru, pengaturan pop-up, gaya "kamu", nama "Esensial", title tag berisi kata kunci, teks catatan privasi |
| `vite.config.js` | Data terstruktur `WebSite` (nama situs untuk Google) |
| `src/components/Hero.jsx` | Hero statis tanpa carousel, H1 berisi kata kunci |
| `src/components/Promo.jsx` | Perbaikan promo bar di HP, ukuran teks |
| `src/components/Pricing.jsx` | Blok "Cara pesan", teks di bawah tombol pesan |
| `src/components/OrderModals.jsx` | Pemicu pop-up baru, copy per pemicu, event GTM |
| `src/components/FeatureCards.jsx`, `Footer.jsx` | Perbaikan urutan heading & area klik; catatan privasi di footer |
| `src/components/FAQ.jsx`, `FinalCTA.jsx`, `HowItWorks.jsx`, `Registration.jsx`, `Contents.jsx` | Gaya "kamu" & "Esensial" |
| `src/index.css` | Ukuran label kecil (eyebrow) jadi 12px |
| `README.md` | Catatan pop-up, cara pesan, GTM, tautan ke panduan |
