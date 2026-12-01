/**
 * Membuat ulang tampilan "Dashboard" template Teman Wedding sebagai SVG vektor
 * (tajam di semua ukuran layar, tidak ada tangkapan layar yang diperbesar/buram).
 *
 *   node scripts/make-dashboard-art.mjs
 *
 * Hasil: public/dashboard-monitor.svg (16:10) dan public/dashboard-ipad.svg (4:3).
 * Data di grafik sama dengan data contoh pada tangkapan layar template asli.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

const C = {
  head: '#1F4E43',
  band: '#E6EFE9',
  bandText: '#1F4E43',
  panel: '#FFFFFF',
  border: '#CBD3CE',
  title: '#5B5B5B',
  label: '#444444',
  grid: '#DADDDB',
  budget: '#A9C7B7',
  real: '#14895D',
  blue: '#3F7CC4',
  gray: '#B8C4BC',
  tabBg: '#F3F5F4',
  tabActiveBg: '#E1EAF7',
  tabActive: '#1A56C4',
}
const FONT = "Roboto, 'Helvetica Neue', Arial, sans-serif"

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const n = (v) => +v.toFixed(2)

const text = (x, y, s, { size, fill = C.label, anchor = 'start', weight = 400 } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${n(size)}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`

const panel = (x, y, w, h) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5"/>`

function legend(items, x, y, fs, { vertical = false } = {}) {
  let out = ''
  let cx = x
  items.forEach((it, i) => {
    const cy = vertical ? y + i * fs * 2.1 : y
    const sw = fs * 0.95
    out +=
      it.round
        ? `<circle cx="${n(cx + sw / 2)}" cy="${n(cy - sw / 3)}" r="${n(sw / 2)}" fill="${it.color}"/>`
        : `<rect x="${n(cx)}" y="${n(cy - sw + 1)}" width="${n(sw)}" height="${n(sw)}" fill="${it.color}"/>`
    out += text(cx + sw + fs * 0.5, cy, it.label, { size: fs * 0.95, fill: C.label })
    if (!vertical) cx += sw + fs * 0.5 + it.label.length * fs * 0.55 + fs * 1.6
  })
  return out
}

/** Grafik batang horizontal. series: [{ color, key }], rows: [{ label, ...key: value }] */
function barChart({ x, y, w, h, title, rows, series, max, ticks, tickFmt, fs, legendItems, labelW, barH }) {
  let out = panel(x, y, w, h)
  out += text(x + w / 2 + labelW * 0.35, y + h * 0.13, title, { size: fs * 1.55, fill: C.title, anchor: 'middle', weight: 500 })
  const left = x + labelW
  const right = x + w - w * 0.04
  const top = y + h * 0.22
  const bottom = y + h * 0.8
  const scale = (right - left) / max
  ticks.forEach((t) => {
    const gx = left + t * scale
    out += `<line x1="${n(gx)}" y1="${n(top - 6)}" x2="${n(gx)}" y2="${n(bottom)}" stroke="${C.grid}" stroke-width="1.2"/>`
    out += text(gx, bottom + fs * 1.5, tickFmt(t), { size: fs * 0.8, fill: '#6b6b6b', anchor: 'middle' })
  })
  const band = (bottom - top) / rows.length
  rows.forEach((r, i) => {
    const cy = top + band * (i + 0.5)
    out += text(left - fs * 0.6, cy + fs * 0.3, r.label, { size: fs * 0.88, anchor: 'end' })
    const gap = series.length > 1 ? barH * 0.25 : 0
    const total = series.length * barH + (series.length - 1) * gap
    series.forEach((s, k) => {
      const v = r[s.key] ?? 0
      if (v <= 0) return
      const by = cy - total / 2 + k * (barH + gap)
      out += `<rect x="${n(left)}" y="${n(by)}" width="${n(v * scale)}" height="${n(barH)}" fill="${s.color}"/>`
    })
  })
  out += `<line x1="${n(left)}" y1="${n(top - 6)}" x2="${n(left)}" y2="${n(bottom)}" stroke="#222" stroke-width="1.5"/>`
  out += legend(legendItems, x + w / 2 - legendItems.length * fs * 3.2 + labelW * 0.35, y + h * 0.95, fs)
  return out
}

/** Grafik donat. slices: [{ pct, color, label? }] */
function donut({ x, y, w, h, title, slices, legendItems, fs }) {
  let out = panel(x, y, w, h)
  out += text(x + w / 2, y + h * 0.13, title, { size: fs * 1.55, fill: C.title, anchor: 'middle', weight: 500 })
  const R = Math.min(w * 0.3, h * 0.35)
  const r = R * 0.58
  const cx = x + w * 0.33
  const cy = y + h * 0.58
  const pt = (a, rad) => [cx + rad * Math.sin(a), cy - rad * Math.cos(a)]
  let acc = 0
  slices.forEach((s) => {
    const a0 = acc * 2 * Math.PI
    const a1 = (acc + s.pct) * 2 * Math.PI
    acc += s.pct
    const large = s.pct > 0.5 ? 1 : 0
    const [x0, y0] = pt(a0, R)
    const [x1, y1] = pt(a1, R)
    const [x2, y2] = pt(a1, r)
    const [x3, y3] = pt(a0, r)
    out += `<path d="M${n(x0)} ${n(y0)} A${n(R)} ${n(R)} 0 ${large} 1 ${n(x1)} ${n(y1)} L${n(x2)} ${n(y2)} A${n(r)} ${n(r)} 0 ${large} 0 ${n(x3)} ${n(y3)} Z" fill="${s.color}"/>`
    if (s.label) {
      const [lx, ly] = pt((a0 + a1) / 2, (R + r) / 2)
      out += text(lx, ly + fs * 0.35, s.label, { size: fs * 1.05, fill: '#1c1c1c', anchor: 'middle' })
    }
  })
  out += legend(legendItems, cx + R + fs * 1.2, y + h * 0.3, fs, { vertical: true })
  return out
}

function build({ W, H, fs, tabs, tabFs }) {
  const hdr = H * 0.058
  const band = H * 0.042
  const gap = H * 0.018
  const tab = H * 0.066
  const rowH = (H - tab - 2 * (hdr + band) - 4 * gap) / 2
  const m = W * 0.006 // margin kiri
  const iw = W - m * 2
  const y1 = hdr + band + gap
  const y2 = y1 + rowH + gap + hdr + band + gap

  const section = (y, icon, label, kpis) => {
    let s = `<rect x="0" y="${n(y)}" width="${W}" height="${n(hdr)}" fill="${C.head}"/>`
    s += icon(y)
    s += text(hdr * 1.15, y + hdr * 0.66, label, { size: fs * 1.25, fill: '#fff', weight: 500 })
    s += `<rect x="0" y="${n(y + hdr)}" width="${W}" height="${n(band)}" fill="${C.band}"/>`
    kpis.forEach(([kx, t]) => {
      s += text(W * kx, y + hdr + band * 0.68, t, { size: fs * 1.02, fill: C.bandText, weight: 500 })
    })
    return s
  }
  const moneyIcon = (y) =>
    `<circle cx="${n(hdr * 0.55)}" cy="${n(y + hdr * 0.55)}" r="${n(hdr * 0.24)}" fill="#E3A93A"/>`
  const calIcon = (y) =>
    `<rect x="${n(hdr * 0.3)}" y="${n(y + hdr * 0.3)}" width="${n(hdr * 0.4)}" height="${n(hdr * 0.4)}" rx="2" fill="none" stroke="#fff" stroke-width="2"/>`

  let svg = `<rect width="${W}" height="${H}" fill="#fff"/>`

  // Baris 1: Rencana Anggaran
  svg += section(0, moneyIcon, 'RENCANA ANGGARAN', iw > 1100
    ? [[0.005, 'Batas Rp 115,000,000  •  Tagihan vendor Rp 38,828,000  •  Sisa anggaran Rp 100,520,000'], [0.61, 'Belum lunas Rp 25,628,000']]
    : [[0.008, 'Batas Rp 115,000,000  •  Tagihan vendor Rp 38,828,000'], [0.62, 'Belum lunas Rp 25,628,000']])
  const wl = iw * 0.575
  const budgetRows = [
    { label: 'All In', real: 1.0 },
    { label: 'Mahar', budget: 13.2, real: 13.2 },
    { label: 'Seserahan', budget: 1.0, real: 0.3 },
    { label: 'Cincin', budget: 6.0 },
    { label: 'KUA & Penghulu', budget: 0.8 },
    { label: 'Hotel', budget: 0.5 },
    { label: 'Undangan Fisik' },
    { label: 'Biaya Tak Terduga', budget: 2.0 },
    { label: 'Starter Pack', budget: 10.0 },
    { label: 'Kumpul 2 Keluarga', budget: 0.3 },
    { label: 'Lamaran', budget: 5.0 },
  ]
  svg += barChart({
    x: m, y: y1, w: wl, h: rowH, fs,
    title: 'Anggaran vs Realisasi per Kategori',
    rows: budgetRows,
    series: [{ key: 'budget', color: C.budget }, { key: 'real', color: C.real }],
    max: 15, ticks: [0, 5, 10, 15], tickFmt: (t) => `${t}jt`,
    legendItems: [{ label: 'Anggaran', color: C.budget }, { label: 'Realisasi', color: C.real }],
    labelW: wl * 0.2, barH: rowH * 0.021,
  })
  svg += donut({
    x: m + wl + 4, y: y1, w: iw - wl - 4, h: rowH, fs,
    title: 'Tagihan per Status Pembayaran',
    slices: [
      { pct: 0.34, color: C.real, label: '34.0%' },
      { pct: 0.025, color: C.blue },
      { pct: 0.635, color: C.gray, label: '63.5%' },
    ],
    legendItems: [
      { label: 'Lunas', color: C.real, round: true },
      { label: 'Dibayar Sebagian', color: C.blue, round: true },
      { label: 'Belum Dibayar', color: C.gray, round: true },
    ],
  })

  // Baris 2: Linimasa & Berkas
  const sec2 = y1 + rowH + gap
  svg += section(sec2, calIcon, 'LINIMASA & BERKAS PENDAFTARAN', [
    [0.005, 'Terlambat: 0 kegiatan  •  Total 5 kegiatan'],
    [0.4, 'Sudah 0  •  Belum 33  •  Terlambat 0 berkas'],
  ])
  const w2 = iw * 0.4
  svg += donut({
    x: m, y: y2, w: w2, h: rowH, fs,
    title: 'Status Kegiatan Linimasa',
    slices: [
      { pct: 0.2, color: C.real, label: '20.0%' },
      { pct: 0.8, color: C.gray, label: '80.0%' },
    ],
    legendItems: [
      { label: 'Selesai', color: C.real, round: true },
      { label: 'Belum Dimulai', color: C.gray, round: true },
    ],
  })
  svg += barChart({
    x: m + w2 + 4, y: y2, w: iw - w2 - 4, h: rowH, fs,
    title: 'Progress Berkas per Tahap',
    rows: [
      { label: 'RT / RW', belum: 4 },
      { label: 'Kelurahan / Desa', belum: 8 },
      { label: 'Kecamatan', belum: 2 },
      { label: 'KUA / Catatan Sipil', belum: 7 },
      { label: 'Dokumen Pribadi', belum: 12 },
      { label: 'Pasca Nikah' },
    ],
    series: [{ key: 'belum', color: C.gray }],
    max: 12, ticks: [0, 2, 4, 6, 8, 10, 12], tickFmt: (t) => String(t),
    legendItems: [{ label: 'Sudah', color: C.real }, { label: 'Belum', color: C.gray }],
    labelW: (iw - w2) * 0.2, barH: rowH * 0.075,
  })

  // Tab sheet di bawah
  const ty = H - tab
  svg += `<rect x="0" y="${n(ty)}" width="${W}" height="${n(tab)}" fill="${C.tabBg}"/>`
  svg += `<rect x="0" y="${n(ty)}" width="${W}" height="1.5" fill="${C.border}"/>`
  let tx = W * 0.07
  tabs.forEach((t) => {
    const tw = t.length * tabFs * 0.6 + tabFs * 2.4
    if (t === 'Dashboard') {
      svg += `<rect x="${n(tx)}" y="${n(ty + 2)}" width="${n(tw)}" height="${n(tab - 2)}" fill="${C.tabActiveBg}"/>`
      svg += `<rect x="${n(tx)}" y="${n(H - 3)}" width="${n(tw)}" height="3" fill="${C.tabActive}"/>`
    }
    svg += text(tx + tabFs * 0.9, ty + tab * 0.64, t, {
      size: tabFs,
      fill: t === 'Dashboard' ? C.tabActive : '#333',
      weight: t === 'Dashboard' ? 700 : 500,
    })
    tx += tw
  })
  svg += `<text x="${n(W * 0.012)}" y="${n(ty + tab * 0.66)}" font-size="${n(tabFs * 1.3)}" fill="#333">+</text>`
  svg += `<g stroke="#333" stroke-width="2"><line x1="${n(W * 0.03)}" y1="${n(ty + tab * 0.36)}" x2="${n(W * 0.048)}" y2="${n(ty + tab * 0.36)}"/><line x1="${n(W * 0.03)}" y1="${n(ty + tab * 0.5)}" x2="${n(W * 0.048)}" y2="${n(ty + tab * 0.5)}"/><line x1="${n(W * 0.03)}" y1="${n(ty + tab * 0.64)}" x2="${n(W * 0.048)}" y2="${n(ty + tab * 0.64)}"/></g>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">${svg}</svg>\n`
}

writeFileSync(
  join(outDir, 'dashboard-monitor.svg'),
  build({ W: 1280, H: 800, fs: 14, tabFs: 15, tabs: ['README', 'Dashboard', 'Master Data', 'Daftar Tamu', 'Linimasa Pernikahan', 'Rencana Anggaran', 'Tabungan'] }),
)
writeFileSync(
  join(outDir, 'dashboard-ipad.svg'),
  build({ W: 960, H: 720, fs: 13, tabFs: 14, tabs: ['README', 'Dashboard', 'Master Data', 'Daftar Tamu', 'Linimasa Pernikahan'] }),
)
console.log('dashboard-monitor.svg & dashboard-ipad.svg ditulis ke public/')
