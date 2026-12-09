/**
 * SEMUA KONTEN WEBSITE ADA DI FILE INI.
 *
 * Isi fitur diambil dari file template (versi 1.0, November 2026):
 * "Teman Wedding Lite.xlsx", "Teman Wedding Premium.xlsx",
 * "Teman Lamaran.xlsx", dan "Deeptalk Couples.xlsx".
 *
 * File ini juga dibaca oleh vite.config.js untuk membuat meta SEO,
 * Open Graph, dan structured data (JSON-LD) saat build.
 */

/* ------------------------------------------------------------------ */
/* Promo                                                               */
/* ------------------------------------------------------------------ */
export const promo = {
  active: true, // saklar utama: false = semua harga kembali normal
  label: 'Promo launching',
  // Siapa yang berhak atas promo (menggantikan batas tanggal). Ditampilkan di pita promo,
  // hero, kartu harga, pop-up, dan FAQ. `short` dipakai di ruang sempit.
  audience: 'untuk kamu yang mau menikah di tahun 2027',
  audienceShort: 'untuk yang menikah 2027',
  // Hari terakhir promo (WIB), format 'YYYY-MM-DD'. Setelah tanggal ini harga
  // otomatis kembali normal. null = promo aktif tanpa batas tanggal.
  endsAt: null,
  // Pop-up ajakan beli. Muncul sekali saja, dengan salah satu pemicu:
  // - exitIntent: di desktop (mouse), saat kursor bergerak keluar lewat atas jendela
  //   (ke arah tab / tombol tutup / address bar), tanda pengunjung mau pergi.
  // - scrollPastPricing: di HP/tablet (layar sentuh), setelah pengunjung menggulir
  //   melewati section Harga tanpa menekan tombol pesan.
  // Pop-up tidak muncul bila pengunjung sudah menekan tombol pesan / WhatsApp.
  // oncePerSession: true = tidak muncul lagi di tab yang sama setelah pernah tampil.
  popup: { exitIntent: true, scrollPastPricing: true, oncePerSession: true },
}

/** Akhir promo sebagai Date (WIB), atau null bila tanpa batas tanggal. */
export const promoEndDate = () => (promo.endsAt ? new Date(`${promo.endsAt}T23:59:59+07:00`) : null)

export const isPromoActive = (now = new Date()) => {
  if (!promo.active) return false
  if (!promo.endsAt) return true
  return now <= promoEndDate()
}

export const formatRupiah = (n) => `Rp${n.toLocaleString('id-ID')}`

/** Harga yang berlaku saat ini (promo bila aktif). */
export const currentPrice = (plan) =>
  isPromoActive() && plan.promoPrice ? plan.promoPrice : plan.price

/* ------------------------------------------------------------------ */
/* Identitas & kontak                                                  */
/* ------------------------------------------------------------------ */
export const product = {
  name: 'Teman Wedding',
  hashtag: '#TemanDalamSetiapPersiapan',
  category: 'Planner persiapan pernikahan',
  platform: 'Google Sheets',
  version: '1.0',
  intro:
    'Planner pernikahan di Google Sheets, dari lamaran sampai hari H. Anggaran, vendor, seserahan, tamu, dan berkas nikah tercatat di satu tempat yang saling terhubung. Kamu cukup mengisi data, rumus dan dashboard mengurus sisanya.',
}

/* ------------------------------------------------------------------ */
/* Catatan privasi (tampil di footer)                                  */
/* Pemberitahuan cookie Google Analytics (GA4 lewat GTM), sesuai UU PDP */
/* dan kebijakan Google Analytics. Tulis hanya yang benar-benar terjadi. */
/* ------------------------------------------------------------------ */
export const privacy = {
  note: 'Situs ini memakai cookie Google Analytics untuk memahami cara pengunjung memakai halaman ini. Data yang dicatat berupa statistik kunjungan, bukan nama atau nomor kontakmu. Kamu bisa memblokir cookie lewat pengaturan browser.',
  // Halaman resmi Google yang menjelaskan cara Google memakai data dari situs mitra.
  link: {
    label: 'Cara Google memakai data',
    href: 'https://policies.google.com/technologies/partner-sites?hl=id',
  },
}

/* ------------------------------------------------------------------ */
/* Cara pesan & pembayaran                                             */
/* Tampil di bawah kartu harga, di kartu paket, dan di FAQ.            */
/* ------------------------------------------------------------------ */
export const order = {
  payment: 'transfer bank',
  // Lewat mana link file dikirim.
  deliveryChannels: 'WhatsApp dan email',
  // Janji waktu pengiriman yang tampil di situs: pastikan selalu bisa dipenuhi.
  deliveryTime: 'paling lambat 1×24 jam setelah pembayaran dikonfirmasi',
}

export const orderSteps = [
  {
    title: 'Klik "Pesan"',
    description:
      'WhatsApp terbuka dengan pesan berisi paket pilihanmu. Kirim pesannya, lalu kami balas dengan nomor rekening.',
  },
  {
    title: 'Transfer & kirim bukti',
    description:
      'Bayar lewat transfer bank sesuai harga paket, lalu kirim bukti transfer dan alamat emailmu di chat yang sama.',
  },
  {
    title: 'Terima link file',
    description: `Link file dikirim lewat ${order.deliveryChannels}, ${order.deliveryTime}. Buka dengan akun Google untuk membuat salinan.`,
  },
]

const WHATSAPP_NUMBER = '6287869882030' // 0878-6988-2030

/** Link WhatsApp dengan pesan pembuka yang sudah terisi. */
export const whatsapp = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const contact = [
  {
    label: 'Instagram',
    value: '@temanwedding.co',
    href: 'https://instagram.com/temanwedding.co',
  },
  {
    label: 'WhatsApp',
    value: '0878-6988-2030',
    href: whatsapp('Halo Teman Wedding, saya mau bertanya.'),
  },
  {
    label: 'Email',
    value: 'teman.wedding.persiapan@gmail.com',
    href: 'mailto:teman.wedding.persiapan@gmail.com',
  },
]

/* ------------------------------------------------------------------ */
/* Navigasi (href harus cocok dengan id section)                       */
/* ------------------------------------------------------------------ */
export const navLinks = [
  { label: 'Isi file', href: '#isi' },
  { label: 'Berkas nikah', href: '#berkas' },
  { label: 'Bonus file', href: '#bonus' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
]

/* ------------------------------------------------------------------ */
/* Contoh data di hero (diambil dari data contoh di dalam template)     */
/* ------------------------------------------------------------------ */
export const sample = {
  couple: ['Raka', 'Nadia'],
  date: '18 September 2027',
  city: 'Bandung',
  countdown: 303,
  rows: [
    { label: 'Linimasa', value: '1 dari 2 kegiatan selesai' },
    { label: 'Anggaran terpakai', value: '17%' },
    { label: 'Undangan terkirim', value: '1 dari 2' },
  ],
}

/* ------------------------------------------------------------------ */
/* File pendamping (dibundel di dalam paket)                           */
/* ------------------------------------------------------------------ */
export const companions = {
  lamaran: {
    name: 'Teman Lamaran',
    tagline: 'Planner persiapan lamaran',
    description:
      'Sebelum hari H pernikahan, ada hari lamaran. Info acara, anggaran, dan daftar tugasnya tercatat rapi, dan prioritas tiap tugas dihitung otomatis dari tenggatnya.',
    sheets: [
      { name: 'Info Lamaran', note: 'Waktu, tempat, dan rangkaian acara' },
      { name: 'Anggaran Lamaran', note: 'Anggaran dan pengeluaran acara' },
      { name: 'Task List Lamaran', note: 'Tugas, prioritas dihitung dari tenggat' },
    ],
  },
  deeptalk: {
    name: 'Deep Talk Couples',
    tagline: '100 pertanyaan sebelum menikah',
    description:
      'Dijawab sendiri-sendiri, dibahas berdua. Jawaban baru terbuka setelah kalian berdua menjawab pertanyaan yang sama.',
    topics: 17,
    questions: 100,
    samples: [
      {
        category: 'Masa Depan',
        question: 'Seperti apa gambaran rumah tangga ideal menurutmu lima tahun setelah menikah?',
      },
      {
        category: 'Keuangan',
        question: 'Berapa persen penghasilan yang ingin kita tabung atau investasikan setiap bulan?',
      },
      {
        category: 'Komunikasi',
        question: 'Bagaimana aku bisa tahu bahwa kamu sedang tidak baik-baik saja?',
      },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Daftar isi planner pernikahan                                       */
/* esensial / complete: true, false, atau teks pendek.                */
/* ------------------------------------------------------------------ */
export const sheets = [
  {
    name: 'Dashboard',
    description:
      'Ringkasan otomatis: hitung mundur, linimasa, anggaran, dan tamu. Complete menambah grafik dan pengingat.',
    esensial: 'Ringkas',
    complete: 'Lengkap',
  },
  {
    name: 'Master Data',
    description:
      'Isi nama, tanggal, dan kota sekali; semua sheet ikut terisi.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Vendor Comparison',
    description:
      'Bandingkan harga dan paket beberapa vendor sebelum memesan.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Daftar Vendor',
    description:
      'Kontak, estimasi biaya, DP, termin, dan pelunasan vendor.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Rencana Anggaran',
    description:
      'Batas anggaran, realisasi, dan jatuh tempo tiap kategori.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Daftar Seserahan',
    description:
      'Estimasi, harga aktual, dan link toko tiap barang.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Tabungan',
    description:
      'Catat setoran; target nabung per bulan dihitung otomatis.',
    esensial: false,
    complete: true,
  },
  {
    name: 'Linimasa Pernikahan',
    description:
      'Kegiatan, penanggung jawab, dan tenggat dengan prioritas otomatis.',
    esensial: true,
    complete: true,
  },
  {
    name: 'Alur Pendaftaran',
    description: 'Peta berkas nikah, dari RT/RW sampai KUA.',
    esensial: false,
    complete: true,
  },
  {
    name: 'Daftar Tamu',
    description:
      'Tamu per pihak, jenis undangan, dan status pengiriman.',
    esensial: true,
    complete: true,
  },
  {
    name: 'List Lagu',
    description:
      '50 referensi lagu pernikahan per momen acara.',
    esensial: true,
    complete: true,
  },
]

/** Baris file pendamping di tabel daftar isi (keduanya khusus Complete). */
export const companionRows = [
  {
    name: companions.lamaran.name,
    description: companions.lamaran.tagline,
    esensial: false,
    complete: true,
  },
  {
    name: companions.deeptalk.name,
    description: companions.deeptalk.tagline,
    esensial: false,
    complete: true,
  },
]

/* ------------------------------------------------------------------ */
/* Sorotan Complete: Alur Pendaftaran (sengaja hanya teaser)            */
/* ------------------------------------------------------------------ */
export const registration = {
  total: 28,
  stages: ['Dokumen pribadi', 'RT / RW', 'Puskesmas', 'Kelurahan / Desa', 'Kecamatan', 'KUA'],
}

/* ------------------------------------------------------------------ */
/* Cara pakai (dari README template)                                   */
/* ------------------------------------------------------------------ */
export const steps = [
  {
    title: 'Buat salinan pribadi',
    description:
      'Buka link yang kamu terima setelah pembelian, lalu klik File → Make a copy. File asli bersifat view only; semua pengisian dilakukan di salinanmu.',
  },
  {
    title: 'Isi Master Data',
    description:
      'Nama CPP dan CPW, tanggal menikah, dan kota. Judul di setiap sheet ikut berubah, dan kategori di sini menjadi pilihan dropdown di sheet lain.',
  },
  {
    title: 'Isi sel krem, biarkan sel hijau',
    description:
      'Sel krem kamu isi sendiri. Sel hijau berisi rumus dan terkunci. Dashboard menyusun ringkasannya sendiri.',
  },
]

/* ------------------------------------------------------------------ */
/* Paket                                                               */
/* checkoutUrl: isi link toko (Lynk.id, Shopee, dll). Kosong = WhatsApp. */
/* ------------------------------------------------------------------ */
export const plans = [
  {
    id: 'esensial',
    name: 'Esensial Wedding Planner',
    shortName: 'Esensial',
    price: 59000,
    promoPrice: 39000,
    summary: 'Catatan inti persiapan nikah: anggaran, vendor, seserahan, tamu, dan linimasa.',
    popupNote: 'Catatan inti persiapan',
    features: [
      'Dashboard ringkas: hitung mundur, progres linimasa, anggaran, total tamu',
      'Master Data, Vendor Comparison, dan Daftar Vendor',
      'Rencana Anggaran dan Daftar Seserahan',
      'Linimasa Pernikahan, Daftar Tamu, dan List Lagu',
    ],
    bundled: [],
    checkoutUrl: '',
  },
  {
    id: 'complete',
    name: 'Complete Wedding Planner',
    shortName: 'Complete',
    price: 139000,
    promoPrice: 74000,
    badge: 'Paling lengkap',
    summary: 'Seluruh isi Esensial, ditambah tabungan, berkas nikah, Teman Lamaran, dan Deep Talk.',
    popupNote: '+ tabungan, berkas nikah & bonus',
    features: [
      'Dashboard lengkap: 6 angka ringkasan, 8 grafik, pengingat tenggat',
      'Tabungan dengan target nabung per bulan otomatis',
      'Alur Pendaftaran berkas nikah, RT/RW sampai KUA',
      'Semua isi planner Esensial',
    ],
    bundled: [companions.lamaran.name, companions.deeptalk.name],
    checkoutUrl: '',
  },
]

/** Pesan WhatsApp untuk memesan sebuah paket (sesuai paket yang dipilih). */
export const orderMessage = (plan) =>
  `Halo Teman Wedding, saya mau pesan ${plan.name} (${formatRupiah(currentPrice(plan))}).`

/** Link pemesanan sebuah paket (checkout bila ada, selain itu WhatsApp). */
export const orderLink = (plan) => plan.checkoutUrl || whatsapp(orderMessage(plan))

/** Nilai tambah Complete dibanding Esensial (dipakai pop-up upgrade). */
export const upgradePerks = [
  'Dashboard lengkap: 8 grafik dan pengingat tenggat',
  'Tabungan dengan target nabung per bulan otomatis',
  `Alur Pendaftaran: ${registration.total} berkas nikah, RT/RW sampai KUA`,
  'Bonus Teman Lamaran dan Deep Talk Couples',
]

export const included = [
  'Google Sheets',
  'Data contoh di tiap sheet',
  'Dropdown & kalender pop-up',
  'Sel rumus terkunci',
  'Lisensi untuk satu pasangan',
]

/* ------------------------------------------------------------------ */
/* FAQ (jawaban diambil dari README & lisensi template)                 */
/* ------------------------------------------------------------------ */
export const getFaq = () => {
  const [esensial, complete] = plans
  const items = [
    {
      question: 'Apa bedanya Esensial dan Complete?',
      answer: `${esensial.name} berisi planner pernikahan dengan dashboard ringkas dan 8 sheet kerja, tanpa file bonus. ${complete.name} berisi semuanya, ditambah sheet Tabungan, Alur Pendaftaran berkas nikah, dashboard lengkap dengan grafik dan pengingat tenggat, serta Deep Talk Couples.`,
    },
    {
      question: 'Apa itu Teman Lamaran dan Deep Talk Couples?',
      answer:
        'Keduanya bonus khusus paket Complete. Teman Lamaran adalah planner untuk acara lamaran: info acara, anggaran, dan daftar tugas. Deep Talk Couples berisi 100 pertanyaan sebelum menikah dalam 17 topik, dijawab terpisah oleh masing-masing calon, lalu dibahas berdua.',
    },
  ]

  if (isPromoActive()) {
    items.push({
      question: 'Siapa yang bisa memakai harga promo?',
      answer: `Harga promo launching berlaku ${promo.audience}. Harga normalnya: ${esensial.shortName} ${formatRupiah(esensial.price)} dan ${complete.shortName} ${formatRupiah(complete.price)}.`,
    })
  }

  return items.concat([
    {
      question: 'Bagaimana cara membayar?',
      answer: `Saat ini pembayaran lewat ${order.payment}. Klik tombol Pesan, WhatsApp akan terbuka dengan pesan berisi paket pilihanmu. Kami balas dengan nomor rekening; setelah transfer, kirim bukti transfer dan alamat emailmu di chat yang sama.`,
    },
    {
      question: 'Bagaimana cara menerima file-nya?',
      answer: `Link file Google Sheets dikirim lewat ${order.deliveryChannels}, ${order.deliveryTime}. File asli bersifat view only: masuk dengan akun Google, buat salinan pribadi lewat File → Make a copy, lalu isi data di salinan tersebut.`,
    },
    {
      question: 'Apakah bisa refund?',
      answer:
        'Karena berupa file digital yang langsung bisa disalin, pembelian tidak bisa dibatalkan atau di-refund. Kalau link tidak bisa dibuka atau ada kendala saat membuat salinan, hubungi kami lewat WhatsApp dan kami bantu sampai file bisa dipakai.',
    },
    {
      question: 'Apakah bisa dibuka di Microsoft Excel?',
      answer:
        'Template ini dirancang khusus untuk Google Sheets. Di Excel, beberapa fitur tidak berjalan dengan baik, antara lain kalender pop-up pada kolom tanggal, grafik mini di Dashboard, proteksi sel rumus, dan sebagian format tampilan.',
    },
    {
      question: 'Bisa diisi lewat HP?',
      answer:
        'Untuk mengisi data, gunakan laptop, PC, atau tablet agar tabel, dropdown, dan kalender nyaman dipakai. Aplikasi Google Sheets di HP tetap bisa dipakai untuk memantau progres.',
    },
    {
      question: 'Boleh dibagikan ke pasangan, keluarga, atau WO?',
      answer:
        'Boleh. Kamu bisa membagikan akses salinanmu kepada pasangan, keluarga, atau wedding organizer yang membantu persiapan. Lisensi berlaku untuk satu pasangan, jadi template tidak boleh dijual kembali atau dibagikan ulang sebagai template.',
    },
    {
      question: 'Apakah sudah ada contoh pengisian?',
      answer:
        'Ya. Setiap sheet berisi beberapa baris data contoh agar cara pengisiannya mudah dipahami. Timpa dengan datamu, atau hapus bila tidak diperlukan.',
    },
  ])
}

/* ------------------------------------------------------------------ */
/* SEO (dipakai vite.config.js saat build)                             */
/* ------------------------------------------------------------------ */
export const seo = {
  // Judul tab browser & hasil pencarian (maks. ±60 karakter). Kata kunci di depan karena
  // merek masih baru dan belum dicari orang; nama merek tetap di belakang. Nama situs di
  // atas hasil Google diambil dari og:site_name & JSON-LD WebSite (product.name).
  title: 'Template Wedding Planner Google Sheets | Teman Wedding',
  // ±140–160 karakter: apa, untuk siapa, isi utama, harga.
  description: () =>
    `Template wedding planner di Google Sheets: anggaran, vendor, seserahan, tamu, linimasa, berkas nikah KUA, plus bonus planner lamaran dan deep talk. Mulai ${formatRupiah(Math.min(...plans.map(currentPrice)))}.`,
  ogImage: 'og-image.png',
  ogImageAlt: 'Teman Wedding, template wedding planner di Google Sheets',
}
