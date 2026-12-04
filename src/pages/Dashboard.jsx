import { lazy, Suspense } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { DAFTAR_KATEGORI, penilaianTerbaru, peringkat, ringkasan, tentukanKategori } from '../lib/penilaian'
import KategoriBadge from '../components/KategoriBadge'
import BatasError from '../components/BatasError'
import { KARTU, LABEL, TINGGI_MAKS, TOMBOL_UTAMA, WARNA, SELECT } from '../components/ui'

// ApexCharts cukup besar; dimuat terpisah supaya halaman lain tidak ikut menanggungnya.
const GrafikNilai = lazy(() => import('../components/GrafikNilai'))

export default function Dashboard() {
  const programmer = useStore((s) => s.programmer)
  const penilaian = useStore((s) => s.penilaian)
  const navigate = useNavigate()
  const [cari, setCari] = useSearchParams()
  const periode = cari.get('periode') ?? ''

  const dataProgrammer = new Map(programmer.map((p) => [p.id, p]))
  const opsiPeriode = [...new Set(penilaian.map((p) => p.periode))].sort().reverse()
  const baris = peringkat(penilaianTerbaru(penilaian, periode || undefined)).map((p) => ({
    ...p,
    programmer: dataProgrammer.get(p.programmerId),
  }))
  const { rataRata, perKategori } = ringkasan(baris)
  const kategoriRata = rataRata === null ? null : tentukanKategori(rataRata)

  const handlePeriode = (e) => setCari(e.target.value ? { periode: e.target.value } : {})

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Dashboard Etika</h1>
          <p className="mt-2 max-w-xl text-sm text-redup">
            {periode ? `Penilaian periode ${periode}.` : 'Penilaian terbaru tiap programmer.'} Klik baris untuk melihat rincian dan rekomendasi.
          </p>
        </div>
        <label className="block w-full sm:w-56">
          <span className={LABEL}>Periode</span>
          <select className={SELECT} value={periode} onChange={handlePeriode}>
            {opsiPeriode.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>

      <section aria-label="Ringkasan" className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-6">
        <div className={`${KARTU} col-span-2 p-6 lg:row-span-2 ${kategoriRata ? WARNA[kategoriRata.warna].panel : ''}`}>
          <p className={LABEL}>Rata-rata nilai</p>
          {kategoriRata ? (
            <>
              <p className={`mt-3 font-display text-7xl font-semibold leading-none ${WARNA[kategoriRata.warna].teks}`}>{rataRata}</p>
              <div className="mt-4">
                <KategoriBadge kategori={kategoriRata.kategori} warna={kategoriRata.warna} />
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-redup">Belum ada penilaian{periode && ` di ${periode}`}.</p>
          )}
        </div>

        <div className={`${KARTU} col-span-2 p-6 lg:col-span-4`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={LABEL}>Programmer dinilai</p>
            <p className="text-sm text-redup">
              <span className="font-display text-3xl font-semibold text-tinta">{baris.length}</span> dari {programmer.length}
            </p>
          </div>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-garis" aria-hidden="true">
            {DAFTAR_KATEGORI.map((k) => (
              <div key={k.kategori} className={WARNA[k.warna].titik} style={{ flexGrow: perKategori[k.kategori] }} />
            ))}
          </div>
          {programmer.length > baris.length && (
            <p className="mt-3 text-xs text-redup">{programmer.length - baris.length} programmer belum punya penilaian{periode && ` di ${periode}`}.</p>
          )}
        </div>

        {DAFTAR_KATEGORI.map((k) => (
          <div key={k.kategori} className={`${KARTU} border-t-4 p-4 ${WARNA[k.warna].panel}`}>
            <p className="text-xs font-semibold">{k.kategori}</p>
            <p className={`mt-1 font-display text-4xl font-semibold ${WARNA[k.warna].teks}`}>{perKategori[k.kategori]}</p>
            <p className="mt-1 text-xs leading-snug text-redup">{k.rekomendasi}</p>
          </div>
        ))}
      </section>

      {baris.length === 0 ? (
        <div className={`${KARTU} mt-6 p-10 text-center`}>
          <p className="text-redup">Belum ada penilaian{periode && ` untuk periode ${periode}`}.</p>
          <Link to="/penilaian/baru" className={`${TOMBOL_UTAMA} mt-4`}>Nilai programmer</Link>
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-5">
          <section aria-labelledby="judul-ranking" className={`${KARTU} overflow-hidden lg:col-span-3`}>
            <h2 id="judul-ranking" className="px-5 pt-5 font-display text-xl font-semibold">Peringkat</h2>
            {/* Kepala tabel sticky supaya judul kolom tetap terlihat saat digulir. */}
            <div className={`mt-3 overflow-auto ${TINGGI_MAKS}`} tabIndex={0} aria-label="Tabel peringkat, dapat digulir">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="sticky top-0 z-10 bg-permukaan text-xs uppercase tracking-wider text-redup shadow-[inset_0_-1px_0_var(--color-garis),inset_0_1px_0_var(--color-garis)]">
                <tr>
                  <th scope="col" className="w-12 px-5 py-2.5 font-semibold">#</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Programmer</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Periode</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Nilai</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Kategori</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis">
                {baris.map((p, i) => (
                  <tr key={p.id} onClick={() => navigate(`/penilaian/${p.id}`)} className="cursor-pointer transition-colors hover:bg-kertas">
                    <td className="px-5 py-3 font-display text-lg text-redup">{i + 1}</td>
                    <td className="px-3 py-3">
                      <Link to={`/penilaian/${p.id}`} className="font-semibold hover:underline" onClick={(e) => e.stopPropagation()}>
                        {p.programmer?.nama ?? 'Programmer terhapus'}
                      </Link>
                      <span className="block text-xs text-redup">{[p.programmer?.level, p.programmer?.tim].filter(Boolean).join(' · ')}</span>
                    </td>
                    <td className="px-3 py-3 text-redup">{p.periode}</td>
                    <td className="px-3 py-3 text-right font-display text-lg font-semibold">{p.nilai}</td>
                    <td className="px-5 py-3"><KategoriBadge kategori={p.kategori} warna={p.warna} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </section>

          <figure className={`${KARTU} p-5 lg:col-span-2`}>
            <figcaption>
              <span className="block font-display text-xl font-semibold">Siapa yang perlu pembinaan atau SP?</span>
              <span className="mt-1 block text-sm text-redup">Garis putus-putus adalah batas kategori. Di kiri garis 70 perlu pembinaan, di kiri garis 55 perlu SP.</span>
            </figcaption>
            {/* File grafik dimuat terpisah; kalau gagal (mis. jaringan putus saat presentasi), tabel tetap tampil. */}
            <BatasError
              fallback={
                <p role="alert" className="py-16 text-center text-sm text-redup">
                  Grafik gagal dimuat. Tabel peringkat tetap berisi data lengkap. Muat ulang halaman untuk mencoba lagi
                  (penilaian yang baru ditambahkan akan hilang).
                </p>
              }
            >
              <Suspense fallback={<p className="py-16 text-center text-sm text-redup">Memuat grafik…</p>}>
                <GrafikNilai data={baris.map((p) => ({ nama: p.programmer?.nama ?? 'Programmer terhapus', nilai: p.nilai, warna: p.warna }))} />
              </Suspense>
            </BatasError>
          </figure>
        </div>
      )}
    </>
  )
}
