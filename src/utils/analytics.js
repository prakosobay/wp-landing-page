/**
 * Event untuk Google Tag Manager (GTM-TVPP9KTB, dipasang di index.html).
 *
 * Situs hanya mengirim event ke `dataLayer`; GTM yang memutuskan event mana
 * diteruskan ke GA4. Daftar event (pakai nama ini saat membuat trigger
 * "Custom Event" di GTM):
 *
 *   klik_pesan        paket, lokasi   tombol pesan menuju WhatsApp / checkout
 *   klik_whatsapp     lokasi          chat WhatsApp untuk bertanya
 *   buka_upgrade      lokasi          memilih Esensial, pop-up upgrade muncul
 *   popup_promo       pemicu          pop-up promo tampil ('exit' / 'scroll')
 */
import { plans } from '../data/productData.js'

export function track(event, params = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
}

/** Bagian halaman tempat elemen berada, mis. 'harga', 'faq', 'popup-promo'. */
function locationOf(el) {
  const dialog = el.closest('[role=dialog]')
  if (dialog) return (dialog.getAttribute('aria-labelledby') || 'popup').replace('judul-', 'popup-')
  const section = el.closest('section')
  if (section) return section.id || (section.getAttribute('aria-labelledby') || 'section').replace('judul-', '')
  if (el.closest('footer')) return 'footer'
  if (el.closest('header')) return 'header'
  return 'lainnya'
}

/** Paket yang dipesan lewat link ini (dari isi pesan WhatsApp / link checkout), atau null. */
function planOf(href) {
  let text = href
  try {
    text = decodeURIComponent(href)
  } catch {
    /* biarkan apa adanya */
  }
  const plan = plans.find((p) => (p.checkoutUrl && href === p.checkoutUrl) || text.includes(p.name))
  return plan ? plan.shortName : null
}

/** Mencatat klik link pemesanan & WhatsApp di seluruh halaman. Panggil sekali di browser. */
export function initClickTracking() {
  // Fase bubble (setelah handler React): klik yang dibatalkan, mis. tombol Esensial
  // yang membuka pop-up upgrade, tidak dihitung sebagai klik menuju WhatsApp.
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a || e.defaultPrevented) return
    const href = a.getAttribute('href') || ''
    const paket = planOf(href)
    const lokasi = locationOf(a)
    if (paket) track('klik_pesan', { paket, lokasi })
    else if (href.includes('wa.me/')) track('klik_whatsapp', { lokasi })
  })
}
