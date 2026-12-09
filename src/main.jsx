import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Font self-hosted (ikut di-bundle, tanpa request ke Google Fonts).
// Versi "wght" (tanpa sumbu optical size) dipilih karena ukurannya kurang dari separuh
// versi "opsz" (±122 KB vs ±279 KB untuk latin), sehingga halaman lebih cepat tampil di HP.
import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/jost/wght.css'
import './index.css'
import App from './App.jsx'
import { initClickTracking } from './utils/analytics.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hasil build sudah berisi HTML pre-render: cukup "hidupkan" (hydrate).
// Saat `npm run dev`, #root masih kosong: render biasa.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

// Event klik pesan / WhatsApp untuk Google Tag Manager (lihat src/utils/analytics.js).
initClickTracking()
