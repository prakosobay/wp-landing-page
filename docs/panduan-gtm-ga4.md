# Panduan: Menyambungkan Google Tag Manager ke Google Analytics 4

Website temanwedding.com sudah memasang **Google Tag Manager** (GTM) dengan ID `GTM-TVPP9KTB`.

GTM ibarat "kotak sambungan": website hanya memasang GTM sekali, lalu semua pengaturan analytics dilakukan dari dashboard GTM, **tanpa mengubah kode website lagi**.

Website mengirim dua jenis data ke GTM:

1. **Kunjungan halaman.** Otomatis, setiap kali halaman dibuka.
2. **Event klik.** Dikirim website saat pengunjung melakukan sesuatu:

| Nama event | Kapan terjadi | Data tambahan |
|---|---|---|
| `klik_pesan` | Klik tombol pesan yang membuka WhatsApp | `paket` (Esensial / Complete), `lokasi` |
| `klik_whatsapp` | Klik WhatsApp untuk bertanya | `lokasi` |
| `buka_upgrade` | Memilih Esensial, lalu pop-up tawaran upgrade muncul | `lokasi` |
| `popup_promo` | Pop-up promo tampil | `pemicu` (`exit` = mau keluar di desktop, `scroll` = sudah melewati Harga di HP) |

`lokasi` berisi bagian halaman tempat tombol diklik, misalnya `harga`, `faq`, `popup-promo`, atau `popup-upsell`.

Supaya data ini bisa dilihat, GTM perlu disambungkan ke **Google Analytics 4** (GA4). Ikuti langkah di bawah. Waktu yang dibutuhkan sekitar 20 menit.

---

## Langkah 1: Buat properti GA4 (jika belum ada)

1. Buka **https://analytics.google.com**, lalu klik **Mulai mengukur**.
2. Nama akun: `Teman Wedding`, lalu klik **Berikutnya**.
3. Nama properti: `temanwedding.com`, zona waktu **Indonesia**, mata uang **Rupiah (IDR)**.
4. Pilih platform **Web**, isi URL `https://temanwedding.com`, nama stream `Website`.
5. Salin **Measurement ID** (diawali `G-`, misalnya `G-AB12CD34EF`).

---

## Langkah 2: Pasang tag GA4 di GTM (menghitung kunjungan)

1. Buka **https://tagmanager.google.com**, lalu pilih container `GTM-TVPP9KTB`.
2. Klik **Tags** → **New**.
3. Klik **Tag Configuration** → pilih **Google Tag**.
4. Isi **Tag ID** dengan Measurement ID dari Langkah 1 (`G-...`).
5. Klik **Triggering** → pilih **Initialization - All Pages**.
6. Beri nama tag: `GA4 - Google Tag`, lalu klik **Save**.

---

## Langkah 3: Buat variabel untuk data tambahan

Supaya GA4 menerima `paket`, `lokasi`, dan `pemicu`:

1. Klik **Variables** → di bagian **User-Defined Variables** klik **New**.
2. Pilih **Data Layer Variable**.
3. Data Layer Variable Name: `paket`. Simpan dengan nama `DL - paket`.
4. Ulangi untuk `lokasi` (nama `DL - lokasi`) dan `pemicu` (nama `DL - pemicu`).

---

## Langkah 4: Kirim event klik ke GA4

Lakukan untuk **tiap** event: `klik_pesan`, `klik_whatsapp`, `buka_upgrade`, `popup_promo`.

**a. Buat trigger**

1. **Triggers** → **New** → **Trigger Configuration** → **Custom Event**.
2. Event name: `klik_pesan` (sama persis, huruf kecil).
3. Simpan dengan nama `Event - klik_pesan`.

**b. Buat tag**

1. **Tags** → **New** → **Tag Configuration** → **Google Analytics: GA4 Event**.
2. Measurement ID: isi `G-...` yang sama.
3. Event Name: `klik_pesan`.
4. Buka **Event Parameters**, lalu tambahkan:
   - Parameter `paket`, value `{{DL - paket}}`
   - Parameter `lokasi`, value `{{DL - lokasi}}`
   - Untuk event `popup_promo`, tambahkan parameter `pemicu` dengan value `{{DL - pemicu}}`
5. **Triggering**: pilih `Event - klik_pesan`.
6. Simpan dengan nama `GA4 Event - klik_pesan`.

Ulangi a dan b untuk tiga event lainnya.

> **Paling penting:** `klik_pesan`. Event ini menunjukkan berapa orang yang benar-benar
> menekan tombol pesan. Jika waktunya terbatas, buat event ini dulu.

---

## Langkah 5: Uji, lalu publikasikan

1. Di GTM klik **Preview**, isi `https://temanwedding.com`, lalu klik **Connect**.
2. Website akan terbuka di tab baru. Coba klik tombol **Pesan Complete**.
3. Di jendela Tag Assistant, pastikan muncul event `klik_pesan` dan tag `GA4 Event - klik_pesan` berstatus **Fired**.
4. Jika sudah benar, kembali ke GTM lalu klik **Submit** → **Publish**.

**Tanpa langkah Publish, semua pengaturan di atas belum aktif.**

---

## Langkah 6: Lihat hasilnya di GA4

- **Realtime** (Laporan → Waktu nyata): kunjungan dan event langsung terlihat dalam hitungan detik.
- **Laporan lengkap** (Laporan → Engagement → Events) baru terisi setelah ±24–48 jam.
- Agar `paket` dan `lokasi` bisa dipilih di laporan: GA4 → **Admin** → **Custom definitions** → **Create custom dimension**, scope **Event**, lalu isi parameter `paket`. Ulangi untuk `lokasi` dan `pemicu`.
- Tandai `klik_pesan` sebagai **Key event** (Admin → Events → aktifkan bintang/toggle "Mark as key event"). Dengan begitu, jumlah orang yang menekan tombol pesan dihitung sebagai konversi.

---

## Catatan privasi

GA4 menyimpan cookie di browser pengunjung. Sebaiknya nanti ditambahkan catatan privasi singkat di footer, misalnya: "Situs ini memakai Google Analytics untuk memahami cara pengunjung menggunakan halaman."
