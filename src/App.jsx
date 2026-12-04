import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import BatasError from './components/BatasError'
import Dashboard from './pages/Dashboard'
import Programmer from './pages/Programmer'
import FormPenilaian from './pages/FormPenilaian'
import HasilPenilaian from './pages/HasilPenilaian'
import Matriks from './pages/Matriks'

const MENU = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/matriks', label: 'Matriks' },
  { to: '/programmer', label: 'Programmer' },
  { to: '/penilaian/baru', label: 'Nilai Programmer' },
]

const kelasMenu = ({ isActive }) =>
  `inline-flex min-h-11 items-end border-b-2 pb-1 text-sm font-semibold transition-colors ${
    isActive ? 'border-tinta text-tinta' : 'border-transparent text-redup hover:text-tinta'
  }`

export default function App() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-garis bg-permukaan">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6">
          <Link to="/" className="group">
            <span className="block font-display text-2xl font-semibold leading-none tracking-tight">
              Rapor Etika<span className="text-aksen">.</span>
            </span>
            <span className="mt-1 block text-xs text-redup">Penilaian etika profesi programmer · software house</span>
          </Link>
          <nav aria-label="Menu utama" className="flex flex-wrap gap-x-6">
            {MENU.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={kelasMenu}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {/* key = pathname: pindah halaman lewat menu memulihkan aplikasi dari error di halaman sebelumnya. */}
        <BatasError key={pathname} fallback={<HalamanError />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/matriks" element={<Matriks />} />
            <Route path="/programmer" element={<Programmer />} />
            <Route path="/penilaian/baru" element={<FormPenilaian />} />
            <Route path="/penilaian/:id/ubah" element={<FormPenilaian />} />
            <Route path="/penilaian/:id" element={<HasilPenilaian />} />
            <Route
              path="*"
              element={
                <p className="text-redup">
                  Halaman tidak ditemukan. <Link to="/" className="font-semibold text-aksen underline">Kembali ke dashboard</Link>
                </p>
              }
            />
          </Routes>
        </BatasError>
      </main>

      <footer className="border-t border-garis">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-redup sm:px-6">
          Penilaian memakai 8 prinsip etika profesi (materi Bab 1, slide 15). Data demo, kembali ke data awal saat halaman dimuat ulang.
        </p>
      </footer>
    </div>
  )
}

function HalamanError() {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50/60 p-8">
      <p className="font-display text-2xl font-semibold">Halaman ini gagal ditampilkan.</p>
      <p className="mt-2 text-sm text-redup">
        Data yang sudah diisi masih ada. Buka menu lain untuk melanjutkan. Memuat ulang halaman akan mengembalikan data ke
        data awal.
      </p>
      <Link to="/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-aksen underline underline-offset-4">
        Kembali ke Dashboard
      </Link>
    </div>
  )
}
