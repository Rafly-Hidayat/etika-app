import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { indikatorTerlemah, lengkapiNilai, rincianNilai } from '../lib/penilaian'
import { INDIKATOR } from '../data/indikator'
import KategoriBadge from '../components/KategoriBadge'
import { KARTU, LABEL, TOMBOL_BAHAYA, TOMBOL_KEDUA, WARNA, formatTanggal } from '../components/ui'

// Lebih dari ini, daftar perilaku membuat kartu jauh lebih tinggi dari panel nilai; cukup tampilkan nama.
const MAKS_RINCI = 3

export default function HasilPenilaian() {
  const { id } = useParams()
  const navigate = useNavigate()
  const penilaian = useStore((s) => s.penilaian)
  const programmer = useStore((s) => s.programmer)
  const hapusPenilaian = useStore((s) => s.hapusPenilaian)

  const data = penilaian.find((p) => p.id === id)
  if (!data) {
    return (
      <p className="text-redup">
        Penilaian tidak ditemukan. <Link to="/" className="font-semibold text-aksen underline">Kembali ke dashboard</Link>
      </p>
    )
  }

  const hasil = lengkapiNilai(data)
  const orang = programmer.find((p) => p.id === data.programmerId)
  const rincian = rincianNilai(data.skor)
  const lemah = indikatorTerlemah(data.skor)
  const kodeLemah = new Set(lemah.map((l) => l.kode))
  const riwayat = penilaian
    .filter((p) => p.programmerId === data.programmerId)
    .sort((a, b) => b.periode.localeCompare(a.periode))
    .map(lengkapiNilai)
  const sebelumnya = riwayat.find((p) => p.periode < data.periode)
  const selisih = sebelumnya ? hasil.nilai - sebelumnya.nilai : null
  const w = WARNA[hasil.warna]

  const handleHapus = () => {
    if (!window.confirm(`Hapus penilaian ${orang?.nama ?? ''} periode ${data.periode}?`)) return
    navigate('/')
    hapusPenilaian(id)
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className={LABEL}>Hasil penilaian · {data.periode}</p>
          <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight">{orang?.nama ?? 'Programmer dihapus'}</h1>
          <p className="mt-2 text-sm text-redup">
            {[orang?.level, orang?.tim].filter(Boolean).join(' · ')}
            {orang && ' · '}Dinilai oleh {data.penilai}, {formatTanggal(data.tanggal)}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to={`/penilaian/${id}/ubah`} className={TOMBOL_KEDUA}>Ubah</Link>
          <button type="button" className={TOMBOL_BAHAYA} onClick={handleHapus}>Hapus</button>
        </div>
      </div>

      <section aria-label="Ringkasan keputusan" className="mt-8 grid gap-4 lg:grid-cols-5">
        <div className={`rounded-2xl border p-6 sm:p-8 lg:col-span-3 ${w.panel}`}>
          <p className={LABEL}>Nilai akhir</p>
          <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-3">
            <p className={`font-display text-8xl font-semibold leading-[0.8] ${w.teks}`}>
              {hasil.nilai}
              <span className="ml-1 font-sans text-lg font-medium text-redup">/ 100</span>
            </p>
            <div className="space-y-1.5 pb-1">
              <KategoriBadge kategori={hasil.kategori} warna={hasil.warna} />
              {selisih !== null && (
                <p className="text-xs text-redup">
                  {selisih === 0 ? 'Sama dengan' : `${selisih > 0 ? 'Naik' : 'Turun'} ${Math.abs(selisih)} poin dari`} {sebelumnya.periode}
                </p>
              )}
            </div>
          </div>
          <p className={`${LABEL} mt-6`}>Rekomendasi keputusan pimpinan</p>
          <p className="mt-1 font-display text-2xl font-semibold">{hasil.rekomendasi}</p>
        </div>

        <div className={`${KARTU} p-6 lg:col-span-2`}>
          <p className={LABEL}>Perlu perhatian</p>
          {lemah.length === 0 ? (
            <p className="mt-3 text-sm">Semua indikator mendapat skor 5. Tidak ada yang perlu perbaikan.</p>
          ) : lemah.length === INDIKATOR.length ? (
            <p className="mt-3 text-sm">
              Semua indikator mendapat skor {lemah[0].skor}. Tidak ada prinsip yang tertinggal dari yang lain.
            </p>
          ) : lemah.length > MAKS_RINCI ? (
            <>
              <p className="mt-3 text-sm text-redup">{lemah.length} indikator sama-sama mendapat skor {lemah[0].skor}:</p>
              <p className="mt-1 font-semibold">{lemah.map((l) => l.nama).join(', ')}</p>
            </>
          ) : (
            <ul className="mt-3 space-y-4">
              {lemah.map((l) => {
                const ind = rincian.find((r) => r.kode === l.kode)
                return (
                  <li key={l.kode}>
                    <p className="font-semibold">
                      {l.nama} <span className="font-normal text-redup">· skor {l.skor}</span>
                    </p>
                    <p className="mt-0.5 text-sm text-redup">{ind.perilaku}</p>
                  </li>
                )
              })}
            </ul>
          )}
          {data.catatan && (
            <>
              <p className={`${LABEL} mt-6`}>Catatan penilai</p>
              <p className="mt-2 text-sm">{data.catatan}</p>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="judul-rincian" className={`${KARTU} mt-6 overflow-x-auto`}>
        <h2 id="judul-rincian" className="px-5 pt-5 font-display text-xl font-semibold sm:px-6">Rincian per indikator</h2>
        <table className="mt-3 w-full min-w-[600px] text-left text-sm">
          <thead className="border-y border-garis text-xs uppercase tracking-wider text-redup">
            <tr>
              <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Prinsip etika</th>
              <th scope="col" className="px-3 py-2.5 text-center font-semibold">Skor</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">Bobot</th>
              <th scope="col" className="px-5 py-2.5 text-right font-semibold sm:px-6">Kontribusi</th>
            </tr>
          </thead>
          {/* Baris terlemah ditandai netral, bukan kuning: kuning sudah berarti kategori "Cukup Etis". */}
          <tbody className="divide-y divide-garis">
            {rincian.map((r) => (
              <tr key={r.kode} className={kodeLemah.has(r.kode) ? 'bg-kertas' : ''}>
                <td className="px-5 py-3 sm:px-6">
                  <span className="font-semibold">{r.nama}</span>
                  {kodeLemah.has(r.kode) && <span className="ml-2 text-xs font-semibold underline decoration-2 underline-offset-4">terlemah</span>}
                  <span className="block text-xs italic text-redup">“{r.definisi}”</span>
                </td>
                <td className="px-3 py-3">
                  <SkorTitik skor={r.skor} />
                </td>
                <td className="px-3 py-3 text-right text-redup">{r.bobot}%</td>
                <td className="px-5 py-3 text-right font-semibold sm:px-6">{r.kontribusi}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-tinta">
            <tr>
              <th scope="row" colSpan={3} className="px-5 py-3 text-left font-semibold sm:px-6">Nilai akhir = Σ (skor / 5 × bobot)</th>
              <td className="px-5 py-3 text-right font-display text-xl font-semibold sm:px-6">{hasil.nilai}</td>
            </tr>
          </tfoot>
        </table>
      </section>

      <section aria-labelledby="judul-riwayat" className={`${KARTU} mt-6 overflow-x-auto`}>
        <h2 id="judul-riwayat" className="px-5 pt-5 font-display text-xl font-semibold sm:px-6">Riwayat penilaian</h2>
        <table className="mt-3 w-full min-w-[520px] text-left text-sm">
          <thead className="border-y border-garis text-xs uppercase tracking-wider text-redup">
            <tr>
              <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Periode</th>
              <th scope="col" className="px-3 py-2.5 font-semibold">Tanggal</th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">Nilai</th>
              <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Kategori</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-garis">
            {riwayat.map((p) => (
              <tr
                key={p.id}
                // Seluruh baris jadi area sentuh; link periode tetap ada untuk keyboard dan pembaca layar.
                onClick={p.id === id ? undefined : () => navigate(`/penilaian/${p.id}`)}
                className={p.id === id ? 'bg-kertas font-semibold' : 'cursor-pointer transition-colors hover:bg-kertas'}
              >
                <td className="px-5 py-3 sm:px-6">
                  {p.id === id ? (
                    <span>{p.periode} <span className="text-xs font-normal text-redup">(sedang dilihat)</span></span>
                  ) : (
                    <Link to={`/penilaian/${p.id}`} className="text-aksen underline-offset-2 hover:underline" onClick={(e) => e.stopPropagation()}>{p.periode}</Link>
                  )}
                </td>
                <td className="px-3 py-3 font-normal text-redup">{formatTanggal(p.tanggal)}</td>
                <td className="px-3 py-3 text-right">{p.nilai}</td>
                <td className="px-5 py-3 sm:px-6"><KategoriBadge kategori={p.kategori} warna={p.warna} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}

function SkorTitik({ skor }) {
  return (
    <span className="flex items-center justify-center gap-2" aria-label={`${skor} dari 5`}>
      <span aria-hidden="true" className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`size-2 rounded-full ${n <= skor ? 'bg-tinta' : 'bg-garis'}`} />
        ))}
      </span>
      <span aria-hidden="true" className="w-3 font-semibold">{skor}</span>
    </span>
  )
}
