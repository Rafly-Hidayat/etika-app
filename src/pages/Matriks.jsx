import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { INDIKATOR } from '../data/indikator'
import { penilaianTerbaru, peringkat, rataRataIndikator } from '../lib/penilaian'
import KategoriBadge from '../components/KategoriBadge'
import { INPUT, KARTU, LABEL, TOMBOL_UTAMA } from '../components/ui'

// Skor rendah diberi latar supaya pola kelemahan (per orang maupun per prinsip) langsung terlihat.
// Sengaja netral (tinta), bukan kuning/merah: warna itu sudah berarti kategori nilai akhir.
const kelasSkor = (n) => {
  if (n <= 2) return 'bg-tinta text-white'
  if (n === 3) return 'bg-garis text-tinta'
  return ''
}

export default function Matriks() {
  const programmer = useStore((s) => s.programmer)
  const penilaian = useStore((s) => s.penilaian)
  const navigate = useNavigate()
  const [cari, setCari] = useSearchParams()

  const opsiPeriode = [...new Set(penilaian.map((p) => p.periode))].sort().reverse()
  const periode = opsiPeriode.includes(cari.get('periode')) ? cari.get('periode') : opsiPeriode[0]

  if (!periode) {
    return (
      <div className={`${KARTU} p-10 text-center`}>
        <p className="text-redup">Belum ada penilaian.</p>
        <Link to="/penilaian/baru" className={`${TOMBOL_UTAMA} mt-4`}>Nilai programmer</Link>
      </div>
    )
  }

  const dataProgrammer = new Map(programmer.map((p) => [p.id, p]))
  const baris = peringkat(penilaianTerbaru(penilaian, periode))
  const rata = rataRataIndikator(baris)
  const rataTerendah = Math.min(...Object.values(rata))

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Matriks Penilaian</h1>
          <p className="mt-2 max-w-xl text-sm text-redup">
            Skor 8 prinsip etika semua programmer di periode {periode}. Baris bawah menunjukkan rata-rata tim per prinsip.
          </p>
        </div>
        <label className="block w-full sm:w-56">
          <span className={LABEL}>Periode</span>
          <select className={INPUT} value={periode} onChange={(e) => setCari({ periode: e.target.value })}>
            {opsiPeriode.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>

      <section aria-labelledby="judul-matriks" className={`${KARTU} mt-8 overflow-x-auto`}>
        <h2 id="judul-matriks" className="sr-only">Matriks skor periode {periode}</h2>
        <table className="w-full min-w-[920px] text-sm">
          <thead className="border-b border-garis text-xs text-redup">
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-permukaan px-5 py-3 text-left font-semibold uppercase tracking-wider">Programmer</th>
              {INDIKATOR.map((ind) => (
                <th key={ind.kode} scope="col" title={ind.definisi} className="w-20 px-2 py-3 text-center align-bottom font-semibold leading-tight">
                  {ind.nama}
                  <span className={`mt-1 block ${ind.bobot > 10 ? 'font-semibold text-tinta' : 'font-normal'}`}>{ind.bobot}%</span>
                </th>
              ))}
              <th scope="col" className="px-3 py-3 text-right font-semibold uppercase tracking-wider">Nilai</th>
              <th scope="col" className="px-5 py-3 text-left font-semibold uppercase tracking-wider">Kategori</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-garis">
            {baris.map((p) => {
              const orang = dataProgrammer.get(p.programmerId)
              return (
                <tr key={p.id} onClick={() => navigate(`/penilaian/${p.id}`)} className="group cursor-pointer">
                  <th scope="row" className="sticky left-0 z-10 bg-permukaan px-5 py-3 text-left font-normal transition-colors group-hover:bg-kertas">
                    <Link to={`/penilaian/${p.id}`} className="font-semibold hover:underline" onClick={(e) => e.stopPropagation()}>
                      {orang?.nama ?? 'Programmer terhapus'}
                    </Link>
                    <span className="block text-xs text-redup">{orang?.level ?? ''}</span>
                  </th>
                  {INDIKATOR.map((ind) => (
                    <td key={ind.kode} className="px-2 py-2 text-center transition-colors group-hover:bg-kertas">
                      <span className={`inline-flex size-9 items-center justify-center rounded-lg font-display text-lg font-semibold ${kelasSkor(p.skor[ind.kode])}`}>
                        {p.skor[ind.kode]}
                      </span>
                    </td>
                  ))}
                  <td className="px-3 py-3 text-right font-display text-xl font-semibold transition-colors group-hover:bg-kertas">{p.nilai}</td>
                  <td className="px-5 py-3 transition-colors group-hover:bg-kertas"><KategoriBadge kategori={p.kategori} warna={p.warna} /></td>
                </tr>
              )
            })}
          </tbody>
          <tfoot className="border-t-2 border-tinta">
            <tr>
              <th scope="row" className="sticky left-0 z-10 bg-permukaan px-5 py-3 text-left font-semibold">Rata-rata tim</th>
              {INDIKATOR.map((ind) => {
                const terlemah = rata[ind.kode] === rataTerendah
                return (
                  <td key={ind.kode} className="px-2 py-3 text-center font-semibold">
                    <span className={terlemah ? 'underline decoration-2 underline-offset-4' : ''}>{rata[ind.kode]}</span>
                    {terlemah && <span className="mt-0.5 block text-xs font-semibold">terlemah</span>}
                  </td>
                )
              })}
              <td colSpan={2} />
            </tr>
          </tfoot>
        </table>
      </section>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-redup" aria-label="Keterangan warna skor">
        <li className="flex items-center gap-1.5"><span aria-hidden="true" className="size-3 rounded bg-tinta" />Skor 1–2</li>
        <li className="flex items-center gap-1.5"><span aria-hidden="true" className="size-3 rounded bg-garis" />Skor 3</li>
        <li>{baris.length} dari {programmer.length} programmer dinilai di {periode}. Arahkan kursor ke nama prinsip untuk melihat definisinya.</li>
      </ul>
    </>
  )
}
