import { ArrowRight } from 'lucide-react'
import Envelope from './Envelope.jsx'
import FeatureCards from './FeatureCards.jsx'
import { PromoAudience } from './Promo.jsx'
import {
  product,
  sample,
  sheets,
  plans,
  promo,
  companions,
  isPromoActive,
  currentPrice,
  formatRupiah,
} from '../data/productData.js'

const lowest = plans.reduce((a, b) => (currentPrice(b) < currentPrice(a) ? b : a))

/** Kartu kecil di samping, seperti kartu "the details" pada set undangan. */
function DetailCard({ className = '' }) {
  return (
    <div className={`bg-paper px-6 py-9 text-center shadow-paper ${className}`}>
      <p className="eyebrow text-muted">Di dalam file</p>
      <p className="mt-3 font-serif text-lg uppercase tracking-[0.22em] text-forest">
        Isi Complete
      </p>
      <ul className="mt-6 space-y-1.5 text-xs uppercase tracking-[0.2em] text-ink/75">
        {sheets.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>
      <p className="mx-auto my-4 h-px w-8 bg-sage/50" aria-hidden="true" />
      <ul className="space-y-1 font-serif text-[15px] italic text-forest">
        {Object.values(companions).map((c) => (
          <li key={c.name}>+ {c.name}</li>
        ))}
      </ul>
      <p className="eyebrow mt-6 text-forest">{product.platform}</p>
    </div>
  )
}

/** Ukuran teks keterangan gambar di hero (dipakai bersama agar seragam). */
const captionClass = 'text-base leading-relaxed text-muted sm:text-lg'

function StationeryScene() {
  return (
    // overflow-x-clip: kartu belakang di tumpukan digeser ke kanan (efek "peek"); di layar
    // 360px bisa melewati tepi layar dan membuat halaman bisa digeser ke samping.
    <figure className="grain overflow-x-clip">
      <div className="wrap py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <div className="relative min-w-0">
            <div className="absolute left-0 top-0 w-[58%] shadow-paper sm:w-[50%]">
              <Envelope />
            </div>
            <FeatureCards className="relative ml-[8%] mt-[16%] sm:ml-[30%] sm:mt-[12%] sm:max-w-[28.5rem]" />
          </div>
          <DetailCard className="ml-auto w-[80%] max-w-[17rem] md:mt-4 md:w-full" />
        </div>

        <figcaption className={`mx-auto mt-10 max-w-5xl ${captionClass}`}>
          Ilustrasi disusun dari data contoh di dalam template: pasangan {sample.couple[0]} &amp;{' '}
          {sample.couple[1]}, {sample.date}, {sample.city}.
        </figcaption>
      </div>
    </figure>
  )
}

/**
 * Gambar dashboard di layar monitor dan iPad: SVG vektor (tajam di semua ukuran),
 * dibuat oleh scripts/make-dashboard-art.mjs.
 */
const monitorSrc = `${import.meta.env.BASE_URL}dashboard-monitor.svg`
const ipadSrc = `${import.meta.env.BASE_URL}dashboard-ipad.svg`
const dashboardAlt =
  'Dashboard Anggaran Teman Wedding di Google Sheets: grafik anggaran vs realisasi per kategori, status pembayaran, linimasa, dan progres berkas'

/** Mockup monitor + iPad dengan layar berisi tangkapan Dashboard. */
function DeviceMockup() {
  const bezel = 'bg-[#1c2b26]'
  return (
    <figure className="w-full max-w-[32rem]">
      <div className="relative pb-14 pr-3 sm:pb-16 sm:pr-8">
        {/* Monitor */}
        <div>
          <div className={`${bezel} rounded-[10px] p-[7px] shadow-paper sm:rounded-[14px] sm:p-[11px]`}>
            <img
              src={monitorSrc}
              alt={dashboardAlt}
              width="1280"
              height="800"
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] w-full rounded-[3px] bg-paper"
            />
          </div>
          <div aria-hidden="true" className={`${bezel} mx-auto h-4 w-[16%] sm:h-6`} />
          <div aria-hidden="true" className={`${bezel} mx-auto h-1.5 w-[30%] rounded-t-[4px] sm:h-2`} />
        </div>

        {/* iPad */}
        <div
          className={`${bezel} absolute bottom-0 right-0 w-[40%] rounded-[12px] p-[5px] shadow-paper sm:rounded-[18px] sm:p-[8px]`}
        >
          <img
            src={ipadSrc}
            alt=""
            aria-hidden="true"
            width="960"
            height="720"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[6px] bg-paper sm:rounded-[9px]"
          />
        </div>
      </div>
      <figcaption className={`mt-6 sm:mt-8 ${captionClass}`}>
        Contoh Dashboard Anggaran di dalam template, terbuka di monitor dan iPad.
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="beranda" aria-labelledby="judul-hero">
      <div className="wrap pt-8 sm:pt-12">
        {/* Hero statis: headline, penjelasan, dan tombol langsung terlihat tanpa menunggu
            animasi atau carousel (lebih cepat dipahami, lebih baik untuk LCP & screen reader). */}
        <div className="grid items-center gap-12 pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {/* Baris kecil di atas ikut menjadi bagian H1 agar kata kunci yang dicari orang
                ("template wedding planner Google Sheets") ada di heading utama, tanpa
                mengganti tagline merek. */}
            <h1 id="judul-hero">
              <span className="eyebrow block text-forest">Template wedding planner · Google Sheets</span>
              <span className="mt-4 block text-[clamp(2.3rem,6vw,4.6rem)] leading-[1.04] tracking-[-0.025em]">
                Teman dalam <em className="font-normal text-sage">setiap</em> persiapan pernikahan,
                sampai hari&nbsp;H.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-ink/80 sm:text-lg">{product.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#harga" className="btn btn-solid">
                Pilih paket
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a href="#isi" className="btn btn-line">
                Lihat isi file
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-line pt-5">
              <div>
                {isPromoActive() && (
                  <p className="eyebrow !text-xs text-forest">
                    {promo.label}
                    <PromoAudience short />
                  </p>
                )}
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 font-serif text-lg text-ink">
                  Mulai
                  {isPromoActive() && (
                    <span className="text-muted">
                      <span className="sr-only">harga normal </span>
                      <s>{formatRupiah(lowest.price)}</s>
                      <span className="sr-only"> harga promo</span>
                    </span>
                  )}
                  <span className="text-2xl text-forest">{formatRupiah(currentPrice(lowest))}</span>
                </p>
              </div>
              <p className="font-serif text-lg italic text-forest">{product.hashtag}</p>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:120ms] lg:col-span-5">
            <DeviceMockup />
          </div>
        </div>
      </div>

      <StationeryScene />
    </section>
  )
}
