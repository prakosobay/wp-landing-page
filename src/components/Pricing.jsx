import { ArrowRight, Plus } from 'lucide-react'
import CtaButton from './CtaButton.jsx'
import { Price, PromoStamp, PromoAudience } from './Promo.jsx'
import { useOrder } from './OrderModals.jsx'
import {
  plans,
  included,
  orderLink,
  isPromoActive,
  order,
  orderSteps,
} from '../data/productData.js'

/** Esensial membuka pop-up penawaran upgrade; Complete langsung ke pemesanan. */
function PlanCta({ plan, dark }) {
  const { openUpsell } = useOrder()
  const className = `btn w-full ${dark ? 'btn-paper' : 'btn-solid'}`
  const arrow = <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />

  if (plan.id === 'esensial') {
    return (
      <a
        href={orderLink(plan)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={(e) => {
          e.preventDefault()
          openUpsell('harga')
        }}
      >
        Pesan {plan.shortName}
        {arrow}
      </a>
    )
  }

  return (
    <CtaButton href={orderLink(plan)} dark={dark} className={className}>
      Pesan {plan.shortName}
      {arrow}
    </CtaButton>
  )
}

/** Cara pesan & bayar: menjawab "setelah klik Pesan, lalu apa?" sebelum pengunjung ragu. */
function OrderSteps() {
  return (
    <div className="mt-14 grid gap-8 border-t border-ink/80 pt-8 lg:mt-20 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="eyebrow text-forest">Cara pesan</p>
        <h3 className="mt-3 text-[1.7rem] leading-tight sm:text-[2rem]">Tiga langkah, lewat WhatsApp.</h3>
        <p className="mt-3 max-w-xs text-[15px] leading-[1.7] text-muted">
          Pembayaran saat ini lewat {order.payment}. Link file dikirim lewat {order.deliveryChannels}.
        </p>
      </div>
      <ol className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
        {orderSteps.map((step, i) => (
          <li key={step.title} className="border-t border-line pt-4">
            <p aria-hidden="true" className="font-serif text-2xl italic text-sage">
              {i + 1}
            </p>
            <h4 className="mt-1 font-serif text-xl font-medium text-ink">
              <span className="sr-only">Langkah {i + 1}: </span>
              {step.title}
            </h4>
            <p className="mt-2 text-[15px] leading-[1.65] text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Plan({ plan, dark }) {
  const line = dark ? 'border-paper/20' : 'border-line'

  return (
    <article
      aria-labelledby={`paket-${plan.id}`}
      className={`relative flex flex-col px-6 py-10 sm:px-10 sm:py-12 ${
        dark ? 'on-dark bg-forest text-paper' : 'bg-paper text-ink'
      }`}
    >
      <PromoStamp dark={dark} className="absolute right-5 top-5 sm:right-8 sm:top-8" />

      <div className="pr-24">
        {/* baris label selalu ada agar harga kedua paket sejajar */}
        <p className={`eyebrow min-h-[1.1rem] !text-xs ${dark ? 'text-sage-soft' : 'text-forest'}`}>
          {plan.badge}
        </p>
        <h3
          id={`paket-${plan.id}`}
          className={`mt-2 text-[1.7rem] leading-[1.15] sm:text-[2rem] ${dark ? '!text-paper' : ''}`}
        >
          {plan.name}
        </h3>
      </div>

      <div className="mt-8">
        <Price plan={plan} dark={dark} />
      </div>
      <p className={`mt-4 max-w-xs leading-[1.6] ${dark ? 'text-paper/80' : 'text-muted'}`}>{plan.summary}</p>

      <ul className={`mt-8 border-t ${line}`}>
        {plan.features.map((feature) => (
          <li key={feature} className={`flex gap-3 border-b py-3 text-[15px] leading-[1.55] ${line}`}>
            <span aria-hidden="true" className={dark ? 'text-sage-soft' : 'text-sage'}>
              —
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {plan.bundled.length > 0 ? (
        <>
          <p className={`eyebrow mt-7 !text-xs ${dark ? 'text-paper/60' : 'text-muted'}`}>Bonus file</p>
          <ul className="mt-2 flex-1 space-y-1">
            {plan.bundled.map((name) => (
              <li key={name} className="flex items-center gap-2 font-serif text-lg italic">
                <Plus className={`h-4 w-4 ${dark ? 'text-sage-soft' : 'text-sage'}`} strokeWidth={1.5} aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex-1" />
      )}

      <div className="mt-10">
        <PlanCta plan={plan} dark={dark} />
        <p className={`mt-3 text-center text-[13px] ${dark ? 'text-paper/70' : 'text-muted'}`}>
          Lewat WhatsApp · bayar via {order.payment}
        </p>
      </div>
    </article>
  )
}

export default function Pricing() {
  return (
    <section id="harga" aria-labelledby="judul-harga" className="grain py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow text-forest">
              {isPromoActive() ? 'Promo launching' : 'Harga'}
              {isPromoActive() && <PromoAudience />}
            </p>
            <h2 id="judul-harga" className="h-section mt-5">
              Dua paket. Pilih sesuai <em className="font-normal text-sage">kebutuhan</em> persiapanmu.
            </h2>
          </div>
          <p className="max-w-md text-[17px] leading-[1.7] text-ink/75 lg:col-span-5 lg:col-start-8 lg:self-end">
            Esensial untuk mencatat inti persiapan. Complete bila kamu juga ingin mengelola tabungan,
            mengurus berkas nikah, dan menyiapkan obrolan penting sebelum menikah.
          </p>
        </div>

        <div className="mt-12 grid shadow-paper md:grid-cols-2 lg:mt-16">
          {plans.map((plan, i) => (
            <Plan key={plan.id} plan={plan} dark={i === plans.length - 1} />
          ))}
        </div>

        <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-ink/70">
          <span className="text-ink">Di kedua paket:</span>
          {included.map((item, i) => (
            <span key={item}>
              {item}
              {i < included.length - 1 && <span aria-hidden="true" className="ml-3 text-ink/30">·</span>}
            </span>
          ))}
        </p>

        <OrderSteps />
      </div>
    </section>
  )
}
