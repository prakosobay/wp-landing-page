# Panduan: Supaya temanwedding.com Muncul di Google

Panduan ini menjelaskan cara mendaftarkan temanwedding.com ke **Google Search Console** (GSC), alat gratis dari Google untuk:

- memberi tahu Google bahwa website ini ada,
- meminta Google membaca (mengindeks) halaman,
- melihat apakah halaman sudah masuk Google dan dicari dengan kata apa saja.

Waktu yang dibutuhkan: sekitar 20–30 menit, ditambah waktu menunggu.

---

## Kenapa website belum muncul di Google?

Domain temanwedding.com baru didaftarkan pada **30 November 2026**. Google belum tahu website ini ada karena:

1. belum ada website lain yang menautkan ke temanwedding.com, dan
2. website ini belum didaftarkan ke Google Search Console.

Pengaturan teknis website sudah benar: robots.txt mengizinkan Google, sitemap tersedia, dan HTTPS sudah aktif. Jadi yang perlu dilakukan sekarang adalah **memperkenalkan** website ke Google.

---

## Yang perlu disiapkan

- Akun Google (Gmail). Sebaiknya pakai akun bisnis Teman Wedding.
- Akses login ke **DomaiNesia**, tempat DNS domain temanwedding.com dikelola.

---

## Langkah 1: Tambahkan website ke Search Console

1. Buka **https://search.google.com/search-console** dan login dengan akun Google.
2. Klik **Tambahkan properti** (Add property). Jika ini pertama kali, layar pemilihan langsung muncul.
3. Ada dua pilihan. Pilih kotak sebelah kiri, **Domain**.
4. Ketik: `temanwedding.com`
   (tanpa `https://`, tanpa `www`, tanpa garis miring di akhir)
5. Klik **Lanjutkan**.
6. Google menampilkan sebuah kode yang diawali `google-site-verification=...`.
   Klik **Salin**. **Jangan tutup halaman ini.**

> Kenapa pilih "Domain"? Pilihan ini langsung mencakup semua versi alamat
> (http, https, www, tanpa www), jadi tidak perlu didaftarkan satu per satu.

---

## Langkah 2: Pasang kode verifikasi di DomaiNesia

Langkah ini membuktikan ke Google bahwa kamu pemilik domainnya.

1. Buka tab baru, lalu login ke **https://my.domainesia.com**.
2. Masuk ke menu **Domain**, lalu pilih **temanwedding.com**.
3. Cari menu pengelolaan DNS. Namanya kurang lebih **Kelola DNS**, **DNS Management**, atau **Zone Editor**.
4. Tambahkan record baru dengan isi berikut:

   | Kolom | Isi |
   |---|---|
   | Type / Jenis | `TXT` |
   | Name / Host | `@` (atau `temanwedding.com`, atau dikosongkan, sesuai yang diminta formulir) |
   | Value / Isi / Content | tempel kode dari Langkah 1, misalnya `google-site-verification=AbC123...` |
   | TTL | biarkan bawaan |

5. Klik **Simpan**.

**Penting: jangan ubah atau hapus record lain** yang sudah ada, terutama record `A` dan `CNAME`. Record itu yang membuat website tetap tampil.

---

## Langkah 3: Verifikasi

1. Kembali ke tab Search Console, lalu klik **Verifikasi**.
2. Jika berhasil, muncul tulisan "Kepemilikan diverifikasi".
3. Jika gagal, jangan panik. Perubahan DNS bisa butuh waktu beberapa menit sampai beberapa jam untuk terbaca. Tunggu 30–60 menit, lalu klik **Verifikasi** lagi.

---

## Langkah 4: Kirim sitemap

Sitemap adalah "daftar isi" website untuk Google.

1. Di menu kiri Search Console, klik **Sitemap**.
2. Pada kolom "Tambahkan sitemap baru", ketik **alamat lengkap**:
   `https://temanwedding.com/sitemap.xml`
3. Klik **Kirim**.
4. Status akan menjadi **Berhasil** (kadang butuh beberapa jam atau hari).

> Jangan hanya mengetik `sitemap.xml`. Karena properti kita bertipe **Domain**,
> Search Console tidak tahu `sitemap.xml` itu milik alamat yang mana, sehingga
> muncul error "Alamat peta situs tidak valid". Tulis alamat lengkap dengan
> `https://`. Pastikan tidak ada spasi di awal atau akhir.

Jika masih error, buka `https://temanwedding.com/sitemap.xml` di browser. Harus
tampil teks XML, bukan halaman "404". Jika sudah tampil tetapi tetap ditolak,
tunggu beberapa menit lalu coba kirim lagi.

---

## Langkah 5: Minta Google membaca halaman utama

1. Di bagian paling atas Search Console ada kolom pencarian, **"Periksa URL apa pun di temanwedding.com"**.
2. Tempel: `https://temanwedding.com/` lalu tekan Enter.
3. Tunggu hasilnya. Kemungkinan tertulis **"URL tidak ada di Google"**, dan itu normal.
4. Klik **Minta pengindeksan** (Request indexing).
5. Tunggu 1–2 menit sampai muncul "Pengindeksan diminta".

Cukup lakukan sekali. Mengklik berulang kali tidak mempercepat proses.

---

## Langkah 6: Bantu Google menemukan website (di luar Search Console)

Google lebih cepat percaya pada website yang ditautkan dari tempat lain.

- Pasang `https://temanwedding.com` di **bio Instagram** @temanwedding.co.
- Cantumkan link di postingan atau story, serta di Threads, TikTok, atau Lemon8 jika ada akunnya.
- Jika punya teman, vendor, atau WO yang mau menautkan website ini, itu sangat membantu.

---

## Berapa lama sampai muncul di Google?

| Waktu | Yang biasanya terjadi |
|---|---|
| Beberapa jam – 3 hari | Verifikasi dan sitemap selesai diproses |
| 2 hari – 2 minggu | Halaman masuk indeks Google |
| 2 – 6 minggu | Data pencarian mulai terlihat di menu **Kinerja** (Performance) |

Cara mengecek sendiri:

- Ketik `site:temanwedding.com` di Google. Jika halaman muncul, berarti **sudah terindeks**.
- Coba juga cari `temanwedding` (satu kata). Kata ini lebih cepat memunculkan website daripada `teman wedding` (dua kata), karena "teman" dan "wedding" adalah kata umum yang juga dipakai banyak website lain.

> Sudah terindeks belum tentu langsung di posisi atas untuk kata
> "teman wedding". Itu tahap berikutnya, dan butuh waktu serta tautan dari luar.

---

## Yang perlu dikirim jika ingin dicek lebih lanjut

Setelah 1–2 minggu, kirim screenshot berikut:

1. Hasil **Periksa URL** untuk `https://temanwedding.com/`.
2. Menu **Halaman** (Pages / Pengindeksan halaman).
3. Menu **Sitemap** (statusnya).
4. Menu **Kinerja** → tab **Kueri** (kata yang dipakai orang untuk menemukan website).
5. Menu **Tindakan manual** dan **Masalah keamanan** (seharusnya kosong).

---

## Alternatif jika menu DNS DomaiNesia membingungkan

Ada cara lain tanpa mengubah DNS:

1. Pada Langkah 1, pilih kotak sebelah kanan, **Awalan URL** (URL prefix), lalu isi `https://temanwedding.com/`.
2. Pilih metode verifikasi **Tag HTML**.
3. Salin kodenya (berbentuk `<meta name="google-site-verification" content="..." />`) dan kirimkan ke developer, agar dipasang di website lalu di-deploy.
4. Setelah website diperbarui, klik **Verifikasi**.

Cara ini hanya mencakup alamat `https://temanwedding.com/`. Itu sudah cukup karena alamat lain sudah dialihkan ke sana.
