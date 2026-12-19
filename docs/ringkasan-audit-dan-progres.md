# Ringkasan Audit & Progres Perbaikan temanwedding.com

**Diperbarui:** 9 Desember 2026
**Branch kerja:** `update/audit-keamanan` (sebelumnya `update/perbaikan-audit`, sudah di-merge)

> **Status penting:** perbaikan dari branch `update/perbaikan-audit` sudah di-merge ke `main`
> (PR #9) dan **sudah tayang** di temanwedding.com pada 9 Desember 2026.
> Hasil audit keamanan ada di [bagian 7](#7-audit-keamanan-security-assessment).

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
| 7 | Analytics (Google Tag Manager + GA4) | High | ✅ GA4 aktif, 🟡 event klik belum diteruskan | Dicek 9 Des 2026: GA4 `G-GRBPK0WXQH` sudah tersambung lewat GTM dan data kunjungan (page_view) sudah masuk. Namun container GTM yang tayang **belum berisi tag GA4 Event** untuk `klik_pesan`, `klik_whatsapp`, `buka_upgrade`, dan `popup_promo`, jadi klik pesan belum tercatat di GA4. Lanjutkan langkah "event" di [`panduan-gtm-ga4.md`](panduan-gtm-ga4.md), lalu jadikan `klik_pesan` sebagai *key event*. |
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
| — | Pull Request ke `main` | — | ✅ Selesai | PR #9 di-merge ke `main`. |
| — | Deploy ke website live | — | ✅ Selesai & live | Tayang 9 Desember 2026 (otomatis lewat GitHub Actions). |
| 17 | Audit keamanan & tindak lanjutnya | High | 🟡 Menunggu kamu | Hasilnya di [bagian 7](#7-audit-keamanan-security-assessment). Tindakan P1 sebagian besar dilakukan di akun milikmu (2FA, DNS, GitHub). |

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
| Analytics | Google Tag Manager `GTM-WRFMH3XR`, nanti disambungkan ke GA4 |
| HTTPS | Enforce HTTPS sudah diaktifkan di GitHub Pages |

---

## 4. Yang perlu dikonfirmasi pemilik

1. **Waktu kirim link.** Saat ini tertulis "paling lambat 1×24 jam setelah pembayaran dikonfirmasi". Jika biasanya bisa lebih cepat (misalnya di hari yang sama), ubah `order.deliveryTime` di `src/data/productData.js`. Tulis janji yang **pasti** bisa dipenuhi.
2. **Alur nomor rekening.** Website menyebut nomor rekening dikirim lewat chat WhatsApp. Jika ingin ditampilkan langsung di website, beri tahu developer.
3. **Jawaban FAQ refund.** Ada kalimat "kami bantu sampai file bisa dipakai jika link bermasalah". Ini janji layanan, jadi hapus jika tidak sesuai.
4. **Tampilan font.** Versi font yang lebih ringan bisa membuat headline besar terlihat sedikit berbeda. Cek lewat `npm run dev`. Jika kurang cocok, dua baris import di `src/main.jsx` bisa dikembalikan ke versi `opsz`.

---

## 5. Langkah berikutnya (urutan disarankan)

1. Kerjakan **tindakan keamanan P1** di [bagian 7.7](#77-kesimpulan--tingkat-kesiapan-keamanan): 2FA di semua akun, verifikasi domain di GitHub, record SPF/DMARC, dan catatan anti-penipuan.
2. Cek poin-poin di bagian 4 langsung di temanwedding.com (font, baris kecil di atas H1, catatan privasi di footer).
3. Daftarkan **Google Search Console** (task 1), kirim sitemap, dan minta indexing.
4. Teruskan **event klik ke GA4** di GTM lalu **Publish** (task 7). Prioritaskan event `klik_pesan`.
5. Pasang link `https://temanwedding.com` di bio Instagram @temanwedding.co.
6. Siapkan materi untuk **task 5**: video atau screenshot file asli dan 3–5 testimoni.
7. Setelah 1–2 minggu, kirim screenshot Search Console (URL Inspection, Pages, Sitemaps, Performance) untuk dicek.
8. Tahap berikutnya: tindakan keamanan P2 (header keamanan / pindah hosting), task 9 (promo), task 15 (checkout), dan task 16 (konten SEO).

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

---

## 7. Audit keamanan (Security Assessment)

**Tanggal pemeriksaan:** 9 Desember 2026
**Cakupan:** temanwedding.com (versi live setelah PR #9), repo GitHub `prakosobay/wp-landing-page`, DNS domain, dependency npm, dan container GTM yang sedang tayang.
**Metode:** pemeriksaan header HTTP dan sertifikat TLS, pemeriksaan DNS, permintaan GET biasa ke beberapa path yang umum bocor (mis. `/.git/`, `/.env`, `/package.json`), review source code, `npm audit`, dan Lighthouse (satu kali muat halaman).
**Tidak dilakukan:** brute force, uji beban/DoS, eksploitasi, percobaan login, atau akses ke akun mana pun.

> **Catatan:** repo GitHub ini **publik**, jadi bagian ini bisa dibaca siapa pun. Isinya sengaja
> tidak memuat password, token, atau langkah eksploitasi. Jangan menambahkan data rahasia
> (password, kode pemulihan, nomor rekening lengkap) ke dokumen di repo ini.

### 7.1 Gambaran singkat

temanwedding.com adalah **website statis** (React + Vite, di-prerender) yang di-hosting di **GitHub Pages**. Tidak ada server milik sendiri, database, halaman login, form, atau fitur upload. Pemesanan lewat WhatsApp, pembayaran lewat transfer bank, dan file dikirim sebagai link Google Sheets.

Artinya, banyak serangan klasik (SQL injection, pencurian session, bobol halaman admin) **tidak berlaku** di sini. Risiko terbesar justru ada di dua hal:

1. **Akun yang mengendalikan website.** Siapa pun yang menguasai akun GitHub, akun Google (GTM/GA4/Gmail), atau akun DomaiNesia bisa mengubah isi website, termasuk mengganti nomor WhatsApp tujuan pesanan.
2. **Penipuan atas nama Teman Wedding.** Pembeli mentransfer uang ke rekening yang dikirim lewat chat. Penipu bisa meniru akun WhatsApp/Instagram/email dan memberikan rekening lain.

### 7.2 Status pemeriksaan per area

**Keterangan:** ✔ terverifikasi · ⚠ indikasi (perlu dicek lebih lanjut) · ❔ belum dapat diperiksa (butuh akses akun) · — tidak berlaku

| Area | Hasil | Status |
|---|---|---|
| **A. Infrastruktur & hosting** | | |
| HTTPS & redirect | `http://` dan `www` dialihkan (301) ke `https://temanwedding.com/` | ✔ Baik |
| Sertifikat & versi TLS | Let's Encrypt, berlaku sampai 28 Feb 2027 (diperpanjang otomatis oleh GitHub). TLS 1.0/1.1 ditolak, TLS 1.2/1.3 diterima. Daftar cipher belum diuji lengkap | ✔ Baik |
| HTTP security headers | Tidak ada HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, maupun Permissions-Policy | ✔ Temuan S6, S7 |
| Informasi server yang bocor | Hanya `Server: GitHub.com` (standar GitHub Pages, tidak ada versi software) | ✔ Baik |
| Directory listing & file sensitif | `/.git/`, `/.env`, `/package.json`, `/src/`, `/docs/`, `/assets/`, `/product/` semuanya 404 | ✔ Baik |
| Halaman admin / endpoint internal | Tidak ada (`/admin`, `/wp-admin`, `/wp-login.php` → 404) | ✔ Baik |
| Wildcard DNS / subdomain liar | Subdomain acak tidak ter-resolve | ✔ Baik |
| Verifikasi domain di GitHub Pages | Belum bisa dicek tanpa akses akun GitHub | ❔ Temuan S4 |
| Email domain (SPF/DMARC/MX) | Tidak ada satu pun record | ✔ Temuan S3 |
| DNSSEC / CAA | DNSSEC tidak aktif (tidak ada record DS). CAA belum bisa dicek dengan alat yang tersedia | ✔ / ❔ Temuan S14 |
| **B. Frontend** | | |
| API key, secret, token, password di JavaScript | Tidak ditemukan di source maupun riwayat git. ID publik yang memang wajib terlihat: GTM `GTM-WRFMH3XR`, GA4 `G-GRBPK0WXQH` | ✔ Baik |
| XSS | Tidak ada input pengguna, tidak ada `dangerouslySetInnerHTML`/`innerHTML`/`eval`, tidak ada data dari URL yang ditampilkan. React meng-escape teks, JSON-LD di-escape | ✔ Tidak ditemukan |
| Link ke tab baru | Semua `target="_blank"` memakai `rel="noopener noreferrer"` | ✔ Baik |
| Third-party script | Hanya Google Tag Manager (yang memuat GA4). Container yang tayang hanya berisi tag Google, tanpa tag Custom HTML | ✔ Temuan S2 |
| Source map & file konfigurasi | Tidak ada source map di build live; file konfigurasi tidak ter-deploy | ✔ Baik |
| CSP | Tidak ada | ✔ Temuan S7 |
| **C. Backend & API** | SQL injection, CSRF, auth, validasi server, cookie session, CORS, rate limiting, upload: tidak ada backend/API. Header `Access-Control-Allow-Origin: *` adalah bawaan GitHub Pages untuk file publik dan tidak berdampak | — Tidak berlaku |
| **D. Autentikasi & akses** | Tidak ada login, admin, atau data per pengguna di website. "Admin" sebenarnya adalah akun GitHub, Google, DomaiNesia, WhatsApp, dan Instagram | ❔ Temuan S1 |
| **E. Dependency** | `npm audit`: 0 kerentanan. Library yang terkirim ke browser hanya React 19, lucide-react, dan font. Ada update minor | ✔ Temuan I1 |
| Pipeline deploy (GitHub Actions) | Izin minimal (`contents: read`), `npm ci` dengan lockfile. Action dikunci ke tag versi, belum ke commit SHA; belum ada Dependabot | ✔ Temuan S13 |
| Branch protection `main` | Belum bisa dicek tanpa akses akun | ❔ Temuan S15 |
| **F. Data & pemulihan** | | |
| Data pembeli | Tidak disimpan di website. Nama, nomor HP, email, dan bukti transfer ada di WhatsApp/Gmail | ❔ Temuan S9 |
| File produk (master Google Sheets) | Pengaturan berbagi belum bisa dicek | ❔ Temuan S8 |
| Pesan error & log | Website statis tanpa log publik; halaman 404 custom tidak membocorkan informasi | ✔ Baik |
| Backup & pemulihan | Kode tersimpan di GitHub + salinan lokal, deploy bisa diulang. Belum ada pemantauan perubahan/downtime dan belum ada prosedur pemulihan tertulis | ✔ Temuan S10 |

### 7.3 Tabel temuan

**Prioritas:** P1 = minggu ini · P2 = bulan ini · P3 = saat sempat

| No | Komponen | Temuan | Risiko | Dampak | Rekomendasi | Prioritas |
|---|---|---|---|---|---|---|
| S1 | Akun GitHub, Google (GTM, GA4, Gmail, Drive), DomaiNesia, WhatsApp, Instagram | Status 2FA dan keamanan akun belum diketahui. Akun-akun ini adalah "kunci admin" website dan bisnis | **High** ❔ | Website diubah, domain dialihkan, nomor WA/rekening diganti, file produk dicuri | Aktifkan 2FA (aplikasi authenticator/passkey, bukan SMS), PIN verifikasi dua langkah WhatsApp, simpan kode pemulihan offline | P1 |
| S2 | Google Tag Manager | GTM bisa menyisipkan JavaScript apa pun ke website tanpa lewat GitHub. Saat ini container bersih | **Medium** ✔ | Siapa pun yang punya akses Publish di GTM bisa mengganti link pesan atau menyisipkan skrip berbahaya | Batasi pengguna GTM, wajibkan 2FA untuk publish di pengaturan akun GTM, pasang CSP (S7) | P1 |
| S3 | DNS domain (email) | Tidak ada SPF, DMARC, maupun MX | **Medium** ✔ | Penipu bisa mengirim email yang tampak dari `@temanwedding.com` (mis. "tagihan" dengan rekening palsu) | Tambah record "domain tidak mengirim email": SPF `-all`, DMARC `p=reject`, null MX | P1 |
| S4 | GitHub Pages (custom domain) | Belum diketahui apakah domain sudah diverifikasi di akun GitHub | **Medium** ❔ | Jika Pages pernah nonaktif sementara DNS masih mengarah ke GitHub, orang lain bisa "mengklaim" domain dan memasang website palsu | Verifikasi domain di GitHub → Settings → Pages → Verified domains | P1 |
| S5 | Proses pemesanan (WhatsApp + transfer) | Website tidak menyebut kanal resmi dan nama pemilik rekening | **Medium** ✔ | Pembeli tertipu akun tiruan; reputasi Teman Wedding ikut rusak | Tambahkan catatan "kanal resmi" dan nama pemilik rekening di website | P1 |
| S6 | Header HTTP (HSTS) | Tidak ada HSTS (GitHub Pages tidak mengizinkan header custom) | **Medium** ✔ | Di Wi-Fi publik, kunjungan pertama lewat `http://` bisa disadap dan isinya diubah (mis. nomor WA) sebelum dialihkan ke HTTPS | Pindah ke hosting yang mendukung header (Cloudflare Pages/Netlify) atau pasang Cloudflare di depan GitHub Pages, lalu aktifkan HSTS | P2 |
| S7 | Header HTTP (CSP & lainnya) | Tidak ada CSP, X-Frame-Options/`frame-ancestors`, X-Content-Type-Options, Referrer-Policy, Permissions-Policy | **Low** ✔ | Tidak ada lapis pertahanan kedua bila ada skrip yang tersisip; halaman bisa dibingkai situs lain (clickjacking, dampaknya kecil karena tidak ada aksi sensitif) | Sementara: CSP lewat tag `<meta>`. Permanen: header lengkap di hosting baru (S6) | P2 |
| S8 | Master file Google Sheets (produk) | Pengaturan berbagi dan cara distribusi belum diperiksa | **Medium** ❔ | Jika master bisa di-edit, isinya bisa dirusak; link view-only juga mudah disebar ulang (pembajakan) | Master hanya "Viewer", tanpa izin edit; simpan cadangan `.xlsx` offline; pertimbangkan berbagi per email pembeli | P2 |
| S9 | Data pembeli di WhatsApp/Gmail | Bukti transfer, nama, nomor HP, dan email pembeli tersimpan di HP/akun pribadi | **Low** ❔ | Bocor bila HP hilang atau akun diretas; kewajiban menjaga data pribadi (UU PDP No. 27/2022) | Kunci layar HP, 2FA Gmail, hapus data yang tidak perlu secara berkala, jangan simpan di grup/folder publik | P2 |
| S10 | Pemantauan & pemulihan | Belum ada pemberitahuan otomatis bila website mati atau isinya berubah; belum ada prosedur pemulihan tertulis | **Low** ✔ | Perubahan tidak sah bisa tidak ketahuan berhari-hari | Monitor gratis (mis. UptimeRobot) dengan cek kata kunci nomor WA; tulis langkah pemulihan (lihat 7.6) | P2 |
| S11 | Domain di DomaiNesia | Masa aktif, auto-renew, dan registrar lock belum dicek | **Low** ❔ | Domain kedaluwarsa bisa dibeli orang lain dan dipakai untuk penipuan | Aktifkan auto-renew dan domain lock, pastikan email akun DomaiNesia aktif | P2 |
| S12 | Repo GitHub publik | Kode dan dokumen internal (termasuk audit ini) bisa dibaca umum. Tidak ada rahasia yang ditemukan | **Low** ✔ | Penyerang lebih mudah memetakan cara kerja bisnis; risiko bertambah bila kelak ada data rahasia yang ter-commit | Jangan commit rahasia. Opsional: repo private + Cloudflare Pages (gratis), atau GitHub Pro | P3 |
| S13 | GitHub Actions & dependency | Action memakai tag (`@v4`), bukan commit SHA; belum ada Dependabot | **Low** ✔ | Bila action pihak ketiga dibobol, build bisa disusupi | Aktifkan Dependabot untuk `npm` dan `github-actions`; opsional kunci action ke SHA | P3 |
| S14 | DNS (DNSSEC & CAA) | DNSSEC tidak aktif; CAA belum terverifikasi | **Low** ✔/❔ | Pemalsuan jawaban DNS (jarang terjadi); sertifikat bisa diterbitkan CA lain | Aktifkan DNSSEC jika tersedia di DomaiNesia; tambah CAA `0 issue "letsencrypt.org"` | P3 |
| S15 | Branch `main` | Branch protection belum diketahui | **Low** ❔ | Force-push tidak sengaja menghapus riwayat | Aktifkan rule: larang force-push dan hapus branch `main` | P3 |
| S16 | Cookie GA4 | Cookie analytics aktif sebelum pengunjung memberi persetujuan (hanya ada pemberitahuan di footer) | **Low** ✔ | Risiko kepatuhan privasi, bukan risiko peretasan | Untuk saat ini cukup; bila iklan/remarketing dipakai, pasang banner persetujuan + Consent Mode | P3 |
| I1 | Dependency npm | 0 kerentanan; tersedia update minor (vite 8.4, lucide-react, dll.) | **Informational** ✔ | — | Update berkala (`npm update`), lalu build dan cek ulang | P3 |
| I2 | Frontend (XSS, rahasia, source map, file sensitif) | Tidak ditemukan masalah | **Informational** ✔ | — | Pertahankan: jangan pakai `dangerouslySetInnerHTML`, jangan simpan rahasia di kode frontend | — |
| I3 | Backend, API, login, cookie session, CORS, upload | Tidak ada di arsitektur saat ini | **Informational** — | — | Bila kelak ada checkout/form (task 15), audit ulang bagian C dan D | — |

### 7.4 Detail per temuan

**S1. Keamanan akun pengendali (High, belum dapat diperiksa)**
1. *Lokasi:* akun GitHub (`prakosobay`), akun Google pemilik GTM/GA4/Gmail/Drive, akun DomaiNesia, WhatsApp 0878-6988-2030, Instagram @temanwedding.co.
2. *Kenapa berisiko:* website ini tidak punya halaman admin. "Admin"-nya adalah akun-akun tersebut. Push ke `main` langsung tayang, DNS menentukan ke mana domain mengarah, dan GTM bisa menyuntikkan skrip.
3. *Potensi penyalahgunaan:* password bocor atau phishing, lalu penyerang mengganti nomor WhatsApp di website, mengalihkan domain ke situs palsu, atau mengambil alih WhatsApp lewat kode OTP.
4. *Perbaikan:* 2FA dengan aplikasi authenticator atau passkey di GitHub, Google, DomaiNesia, dan Instagram; PIN verifikasi dua langkah di WhatsApp; password unik per akun (password manager); simpan kode pemulihan di tempat offline; tinjau perangkat/sesi yang login dan cabut yang tidak dikenal.
5. *Verifikasi:* halaman keamanan tiap akun menampilkan 2FA "aktif"; GitHub → Settings → Password and authentication; Google → myaccount.google.com/security.

**S2. Google Tag Manager sebagai jalur masuk skrip (Medium, terverifikasi)**
1. *Lokasi:* `index.html` (snippet GTM), container `GTM-WRFMH3XR`.
2. *Kenapa berisiko:* GTM dirancang agar skrip bisa ditambah tanpa mengubah kode. Artinya, setiap orang dengan akses Publish di GTM punya kendali penuh atas halaman, tanpa jejak di GitHub.
3. *Potensi penyalahgunaan:* tag Custom HTML yang diam-diam mengganti semua link `wa.me` ke nomor lain, atau menambahkan skrip pihak ketiga.
4. *Perbaikan:* GTM → Admin → User Management: hanya pemilik yang punya izin Publish; aktifkan pengaturan wajib 2-step verification untuk publish di level akun GTM; setelah S7, CSP akan memblokir skrip dari domain yang tidak diizinkan.
5. *Verifikasi:* daftar pengguna GTM hanya berisi orang yang dikenal; di GTM → Versions, setiap versi yang dipublish dikenali; buka `view-source:https://temanwedding.com` dan pastikan link WA masih benar.

**S3. Domain bisa dipalsukan sebagai pengirim email (Medium, terverifikasi)**
1. *Lokasi:* DNS `temanwedding.com` di DomaiNesia: tidak ada record TXT (SPF), `_dmarc`, maupun MX.
2. *Kenapa berisiko:* tanpa SPF/DMARC, server email penerima tidak punya cara menolak email palsu yang mengaku dari `@temanwedding.com`.
3. *Potensi penyalahgunaan:* email "konfirmasi pesanan" atau "tagihan" palsu ke calon pembeli berisi rekening penipu.
4. *Perbaikan:* karena domain ini belum dipakai untuk email, tambahkan di DNS DomaiNesia:
   - TXT `@` → `v=spf1 -all`
   - TXT `_dmarc` → `v=DMARC1; p=reject; adkim=s; aspf=s`
   - MX `@` → prioritas `0`, nilai `.` (null MX), jika panel DomaiNesia mengizinkan

   Jika kelak memakai email domain (Google Workspace/Zoho), ganti SPF sesuai petunjuk penyedia email tersebut.
5. *Verifikasi:* `nslookup -type=TXT temanwedding.com` dan `nslookup -type=TXT _dmarc.temanwedding.com` menampilkan record di atas, atau cek di mxtoolbox.com (SPF dan DMARC lookup).

**S4. Domain GitHub Pages belum terbukti terverifikasi (Medium, belum dapat diperiksa)**
1. *Lokasi:* GitHub → Settings (akun) → Pages → Verified domains; DNS `www` → `prakosobay.github.io` dan A record ke IP GitHub.
2. *Kenapa berisiko:* tanpa verifikasi, jika repo dihapus, diganti nama, atau Pages dinonaktifkan sementara DNS masih mengarah ke GitHub, akun GitHub lain bisa memakai domain ini.
3. *Potensi penyalahgunaan:* website tiruan di temanwedding.com yang mengarahkan pembeli ke WhatsApp/rekening penipu.
4. *Perbaikan:* ikuti langkah verifikasi domain di GitHub (menambah satu record TXT `_github-pages-challenge-prakosobay` di DomaiNesia).
5. *Verifikasi:* domain tampil dengan status "Verified" di halaman Pages akun GitHub.

**S5. Belum ada informasi kanal resmi & anti-penipuan (Medium, terverifikasi)**
1. *Lokasi:* bagian Cara pesan (`Pricing.jsx`), FAQ, footer.
2. *Kenapa berisiko:* pembeli mentransfer ke rekening yang dikirim lewat chat. Toko baru tanpa nama pemilik rekening yang diumumkan adalah pola yang mudah ditiru penipu.
3. *Potensi penyalahgunaan:* akun Instagram/WhatsApp tiruan yang menawarkan "promo" dan memberikan rekening lain.
4. *Perbaikan:* tambahkan kalimat di Cara pesan dan FAQ, misalnya: "Kami hanya melayani pesanan lewat WhatsApp 0878-6988-2030 dan Instagram @temanwedding.co. Transfer hanya ke rekening atas nama **[nama pemilik]**." Nomor rekening tidak perlu ditampilkan. Pasang juga link website di bio Instagram agar pembeli bisa mencocokkan.
5. *Verifikasi:* kalimat tersebut tampil di website dan konsisten dengan rekening yang dikirim di chat.

**S6. Tidak ada HSTS (Medium, terverifikasi)**
1. *Lokasi:* header respons `https://temanwedding.com/` (tidak ada `Strict-Transport-Security`).
2. *Kenapa berisiko:* redirect HTTP→HTTPS sudah ada, tetapi permintaan pertama ke `http://` tetap terkirim tanpa enkripsi. HSTS membuat browser langsung memakai HTTPS di kunjungan berikutnya.
3. *Potensi penyalahgunaan:* di Wi-Fi publik yang disusupi, penyerang mencegat permintaan `http://` pertama dan menyajikan halaman tiruan dengan nomor WhatsApp lain.
4. *Perbaikan:* GitHub Pages tidak bisa menambah header. Pilihan:
   - **Disarankan:** pindah hosting ke Cloudflare Pages (gratis, repo bisa private, mendukung file `_headers`, cache aset lebih panjang sehingga website juga lebih cepat).
   - Alternatif: pasang Cloudflare (proxy) di depan GitHub Pages dan aktifkan HSTS di dashboard Cloudflare.

   Mulai dengan `Strict-Transport-Security: max-age=31536000; includeSubDomains`, lalu daftarkan ke hstspreload.org setelah stabil.
5. *Verifikasi:* `curl -sI https://temanwedding.com | grep -i strict-transport` menampilkan header tersebut; skor di securityheaders.com naik.

**S7. Tidak ada CSP dan header keamanan lain (Low, terverifikasi)**
1. *Lokasi:* header respons dan `<head>` di `index.html`.
2. *Kenapa berisiko:* CSP adalah lapis pertahanan kedua: walau ada skrip asing yang tersisip, browser menolak menjalankannya bila sumbernya tidak diizinkan.
3. *Potensi penyalahgunaan:* skrip asing dari GTM yang disusupi (S2) atau dependency yang tercemar bisa mengirim data ke server lain; halaman bisa dibingkai di situs lain.
4. *Perbaikan:*
   - Sementara (tetap di GitHub Pages): tambahkan `<meta http-equiv="Content-Security-Policy">` dan `<meta name="referrer" content="strict-origin-when-cross-origin">` di `index.html`. CSP awal yang cocok untuk situs ini: `default-src 'self'; script-src 'self' 'sha256-<hash snippet GTM>' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self'; frame-src https://www.googletagmanager.com; object-src 'none'; base-uri 'self'; form-action 'none'`. Uji dulu di `npm run preview` dan pastikan GA4 tetap menerima data.
   - Permanen (setelah pindah hosting): kirim CSP sebagai header, ditambah `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
5. *Verifikasi:* Console browser tidak menampilkan error CSP; GA4 Realtime tetap menerima kunjungan; securityheaders.com minimal nilai A.

**S8. Master file Google Sheets (Medium, belum dapat diperiksa)**
1. *Lokasi:* file Google Sheets master (Esensial, Complete, Teman Lamaran, Deep Talk Couples) di Google Drive.
2. *Kenapa berisiko:* file inilah produknya. Link yang dikirim ke pembeli bisa diteruskan ke siapa saja, dan bila izinnya keliru (Editor) isinya bisa diubah.
3. *Potensi penyalahgunaan:* pembeli menyebarkan link di grup; atau seseorang mengubah/menghapus isi master sehingga pembeli berikutnya menerima file rusak.
4. *Perbaikan:* atur akses master ke "Viewer" (bukan Editor/Commenter); kirim link berakhiran `/copy` agar pembeli langsung diminta membuat salinan; simpan cadangan `.xlsx` terbaru di luar Google Drive; bila pembajakan mulai terlihat, ganti link master secara berkala atau bagikan per email pembeli.
5. *Verifikasi:* buka link master di jendela penyamaran (incognito) dan pastikan tidak ada tombol edit.

**S9. Data pribadi pembeli (Low, belum dapat diperiksa)**
1. *Lokasi:* chat WhatsApp, Gmail, galeri foto (bukti transfer).
2. *Kenapa berisiko:* bukti transfer memuat nama dan nomor rekening pembeli; semuanya tersimpan di perangkat pribadi.
3. *Potensi penyalahgunaan:* HP hilang atau akun diambil alih, data pembeli bocor.
4. *Perbaikan:* kunci layar dan enkripsi HP, 2FA Gmail (S1), arsipkan atau hapus bukti transfer setelah pesanan selesai dicatat, jangan meneruskan data pembeli ke grup.
5. *Verifikasi:* tinjau berkala (mis. tiap bulan) bahwa bukti transfer lama sudah diarsipkan.

**S10. Pemantauan & pemulihan (Low, terverifikasi)**
1. *Lokasi:* proses operasional; tidak ada monitor uptime atau pemeriksaan isi.
2. *Kenapa berisiko:* bila nomor WA di website diubah tanpa izin, tidak ada yang memberi tahu.
3. *Potensi penyalahgunaan:* perubahan diam-diam bertahan lama dan memakan korban.
4. *Perbaikan:* buat monitor gratis (UptimeRobot atau sejenisnya) bertipe *keyword* yang mengecek temanwedding.com setiap 5–15 menit dan memastikan teks `6287869882030` ada; kirim notifikasi ke email/Telegram. Ikuti prosedur pemulihan di 7.6.
5. *Verifikasi:* uji notifikasi monitor sekali (fitur "test notification").

**S11. Masa aktif domain (Low, belum dapat diperiksa)**
1. *Lokasi:* akun DomaiNesia.
2. *Kenapa berisiko:* domain yang lupa diperpanjang bisa dibeli orang lain.
3. *Potensi penyalahgunaan:* domain dipakai untuk situs tiruan yang sudah "dipercaya" pembeli lama.
4. *Perbaikan:* aktifkan auto-renew dan registrar/domain lock; pastikan kartu/saldo dan email penagihan aktif.
5. *Verifikasi:* panel DomaiNesia menampilkan auto-renew aktif dan status domain terkunci.

**S12. Repo publik (Low, terverifikasi)**
1. *Lokasi:* github.com/prakosobay/wp-landing-page (publik, termasuk folder `docs/`).
2. *Kenapa berisiko:* tidak ada rahasia saat ini (dicek di source dan riwayat git), tetapi semua yang ter-commit di masa depan otomatis publik dan tersimpan di riwayat.
3. *Potensi penyalahgunaan:* bila suatu saat password, token API checkout, atau data pembeli ter-commit, siapa pun bisa mengambilnya.
4. *Perbaikan:* jangan commit rahasia; simpan token di GitHub Secrets. GitHub Pages gratis mewajibkan repo publik. Jika ingin private, gunakan Cloudflare Pages (sejalan dengan S6).
5. *Verifikasi:* sebelum commit, cek `git diff --staged` untuk memastikan tidak ada data rahasia.

**S13. Pipeline deploy & pembaruan dependency (Low, terverifikasi)**
1. *Lokasi:* `.github/workflows/deploy.yml`; belum ada `.github/dependabot.yml`.
2. *Kenapa berisiko:* tag action (`@v4`) bisa dipindahkan pemiliknya; tanpa Dependabot, update keamanan bisa terlewat.
3. *Potensi penyalahgunaan:* action pihak ketiga yang dibobol menyisipkan kode ke hasil build.
4. *Perbaikan:* aktifkan Dependabot alerts dan security updates (Settings → Code security), tambah `dependabot.yml` untuk `npm` dan `github-actions`; opsional kunci action ke commit SHA.
5. *Verifikasi:* tab Security di GitHub menampilkan Dependabot aktif.

**S14. DNSSEC & CAA (Low)**
1. *Lokasi:* DNS di DomaiNesia.
2. *Kenapa berisiko:* tanpa DNSSEC, jawaban DNS bisa dipalsukan (jarang terjadi); tanpa CAA, CA lain bisa menerbitkan sertifikat untuk domain ini.
3. *Potensi penyalahgunaan:* pengalihan pengunjung ke server tiruan di jaringan tertentu.
4. *Perbaikan:* aktifkan DNSSEC jika tersedia; tambah record CAA `0 issue "letsencrypt.org"` (GitHub Pages memakai Let's Encrypt). Jika kelak pindah ke Cloudflare, sesuaikan CAA dengan CA yang dipakai Cloudflare.
5. *Verifikasi:* cek di dnsviz.net (DNSSEC) dan di sslmate.com/caa (CAA).

**S15. Branch protection (Low, belum dapat diperiksa)**
1. *Lokasi:* GitHub → repo → Settings → Rules/Branches.
2. *Kenapa berisiko:* push atau force-push tidak sengaja ke `main` langsung tayang dan bisa menghapus riwayat.
3. *Potensi penyalahgunaan:* lebih ke kesalahan sendiri daripada serangan.
4. *Perbaikan:* buat ruleset untuk `main`: blokir force push dan penghapusan branch; opsional wajibkan Pull Request.
5. *Verifikasi:* mencoba `git push --force` ke `main` ditolak GitHub.

**S16. Cookie GA4 sebelum persetujuan (Low, terverifikasi)**
1. *Lokasi:* GTM → GA4; catatan privasi di footer.
2. *Kenapa berisiko:* bukan celah peretasan, melainkan kepatuhan privasi (UU PDP).
3. *Potensi penyalahgunaan:* —
4. *Perbaikan:* untuk analytics dasar, catatan di footer sudah memadai sebagai langkah awal. Jika kelak memakai iklan/remarketing (Meta Pixel, Google Ads), pasang banner persetujuan dan Google Consent Mode.
5. *Verifikasi:* di GTM Preview, tag iklan hanya berjalan setelah pengunjung menyetujui.

### 7.5 Yang sudah baik (terverifikasi)

- HTTPS aktif dan dipaksa, `www` dan `http` dialihkan dengan benar, sertifikat valid, protokol lama (TLS 1.0/1.1) ditolak.
- Tidak ada file sensitif, folder `.git`, source map, atau file konfigurasi yang bisa diakses publik.
- Tidak ada API key, token, atau password di kode maupun riwayat git.
- Tidak ditemukan celah XSS: tidak ada input pengguna, tidak ada HTML mentah yang disisipkan, dan JSON-LD di-escape.
- Semua link ke tab baru memakai `noopener noreferrer`.
- `npm audit`: 0 kerentanan. Library yang dikirim ke browser sedikit (React, ikon, font).
- Workflow deploy memakai izin minimal dan instalasi dari lockfile (`npm ci`).
- `.gitignore` sudah mengecualikan `.env`, file produk (`*.xlsx`, `product/`), dan konfigurasi lokal.

### 7.6 Rekomendasi hardening & prosedur pemulihan

**Hardening (urut dari dampak terbesar)**

1. 2FA + password unik di semua akun pengendali (S1), termasuk GTM (S2).
2. Record DNS anti-spoofing email dan verifikasi domain GitHub (S3, S4).
3. Kalimat "kanal resmi & nama pemilik rekening" di website (S5).
4. Pindah ke hosting yang mendukung header (Cloudflare Pages), lalu aktifkan HSTS, CSP, dan header lain (S6, S7). Sekaligus mempercepat website karena cache aset bisa dibuat panjang.
5. Monitor uptime + kata kunci nomor WA (S10).
6. Dependabot, branch protection, DNSSEC/CAA (S13–S15).
7. Audit ulang **sebelum** menambah checkout otomatis, form, atau login (task 15): saat itu bagian C dan D menjadi relevan.

**Prosedur pemulihan jika website diubah tanpa izin**

1. Ganti password dan cabut semua sesi aktif di akun GitHub, Google, dan DomaiNesia; cek ulang 2FA.
2. GitHub: lihat riwayat commit `main`, kembalikan ke commit terakhir yang benar (`git revert`), lalu jalankan ulang workflow "Deploy ke GitHub Pages".
3. GTM: Versions → pilih versi terakhir yang benar → Publish; hapus pengguna yang tidak dikenal.
4. DNS: pastikan A record masih ke IP GitHub (`185.199.108–111.153`) dan `www` ke `prakosobay.github.io`.
5. Umumkan di Instagram/WhatsApp Status bila ada kemungkinan pembeli terdampak, dan ingatkan rekening resmi.

### 7.7 Kesimpulan & tingkat kesiapan keamanan

**Tingkat kesiapan: cukup untuk tayang publik, dengan catatan (± 6,5 / 10).**

Dari sisi teknis website, permukaan serangannya kecil: tidak ada backend, login, form, atau data pembeli yang disimpan, dan pemeriksaan ini **tidak menemukan kerentanan Critical maupun High yang terverifikasi** di website itu sendiri. Namun ini **bukan jaminan website aman**:

- Beberapa area penting **belum dapat diperiksa** karena butuh akses akun (2FA, verifikasi domain GitHub, branch protection, pengaturan master Google Sheets, status domain).
- Pemeriksaan bersifat pasif dan sekali waktu; risiko bisa berubah saat ada perubahan kode, tag GTM baru, atau fitur baru.
- Risiko terbesar ada di luar kode: **pengambilalihan akun** dan **penipuan atas nama toko**.

**Wajib dilakukan (P1) agar website dianggap siap secara keamanan:**

- [ ] 2FA aktif di GitHub, Google (GTM/GA4/Gmail/Drive), DomaiNesia, Instagram; PIN dua langkah WhatsApp (S1)
- [ ] Pengguna GTM ditinjau, hanya pemilik yang bisa Publish (S2)
- [ ] Record SPF `-all`, DMARC `p=reject`, dan null MX ditambahkan (S3)
- [ ] Domain terverifikasi di GitHub Pages (S4)
- [ ] Kalimat kanal resmi & nama pemilik rekening tampil di website (S5)

**Sebaiknya dilakukan bulan ini (P2):** header keamanan + HSTS lewat hosting baru (S6, S7), pengaturan master Google Sheets (S8), kebiasaan menjaga data pembeli (S9), monitor uptime (S10), auto-renew & lock domain (S11).

**Pemeriksaan ulang:** setelah P1 selesai, dan setiap kali ada fitur baru yang menerima input atau pembayaran.
